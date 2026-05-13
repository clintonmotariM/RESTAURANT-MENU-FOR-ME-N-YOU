import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { orders, orderItems, orderItemModifiers, customers } from "@db/schema";
import { eq } from "drizzle-orm";
import crypto from "crypto";

export const orderRouter = createRouter({
  create: publicQuery
    .input(
      z.object({
        sessionId: z.string(),
        items: z.array(
          z.object({
            menuItemId: z.string(),
            name: z.string(),
            emoji: z.string(),
            quantity: z.number().min(1),
            unitPrice: z.number(),
            sizeOptionId: z.string().optional(),
            sizeName: z.string().optional(),
            modifiers: z
              .array(
                z.object({
                  modifierId: z.string(),
                  name: z.string(),
                  price: z.number(),
                })
              )
              .optional(),
            specialInstructions: z.string().optional(),
          })
        ),
        subtotal: z.number(),
        tax: z.number(),
        total: z.number(),
        paymentMethod: z.enum(["mpesa", "card", "cash"]),
        customerNote: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();

      // Find customer by session
      const [customer] = await db
        .select()
        .from(customers)
        .where(eq(customers.sessionId, input.sessionId));

      if (!customer) throw new Error("Invalid session");

      const orderId = crypto.randomUUID();
      const orderNum =
        "HV-" + Math.floor(100 + Math.random() * 900).toString();

      await db.insert(orders).values({
        id: orderId,
        orderNumber: orderNum,
        tableId: customer.tableId,
        customerId: customer.id,
        locationId: customer.locationId,
        status: "pending",
        paymentStatus: "pending",
        paymentMethod: input.paymentMethod,
        subtotal: input.subtotal.toFixed(2),
        tax: input.tax.toFixed(2),
        total: input.total.toFixed(2),
        customerNote: input.customerNote || null,
      });

      for (const item of input.items) {
        const orderItemId = crypto.randomUUID();
        await db.insert(orderItems).values({
          id: orderItemId,
          orderId,
          menuItemId: item.menuItemId,
          quantity: item.quantity,
          unitPrice: item.unitPrice.toFixed(2),
          sizeOptionId: item.sizeOptionId || null,
          sizeName: item.sizeName || null,
          specialInstructions: item.specialInstructions || null,
          prepStatus: "pending",
        });

        if (item.modifiers?.length) {
          for (const mod of item.modifiers) {
            await db.insert(orderItemModifiers).values({
              id: crypto.randomUUID(),
              orderItemId,
              modifierId: mod.modifierId,
              modifierName: mod.name,
              appliedPrice: mod.price.toFixed(2),
            });
          }
        }
      }

      return { orderId, orderNumber: orderNum };
    }),

  get: publicQuery
    .input(z.object({ orderId: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const [order] = await db
        .select()
        .from(orders)
        .where(eq(orders.id, input.orderId));
      if (!order) return null;

      const items = await db
        .select()
        .from(orderItems)
        .where(eq(orderItems.orderId, input.orderId));

      return {
        ...order,
        subtotal: Number(order.subtotal),
        tax: Number(order.tax),
        total: Number(order.total),
        items: items.map((i) => ({
          ...i,
          unitPrice: Number(i.unitPrice),
        })),
      };
    }),

  bySession: publicQuery
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const [customer] = await db
        .select()
        .from(customers)
        .where(eq(customers.sessionId, input.sessionId));

      if (!customer) return [];

      const customerOrders = await db
        .select()
        .from(orders)
        .where(eq(orders.customerId, customer.id))
        .orderBy(orders.createdAt);

      return customerOrders.map((o) => ({
        ...o,
        subtotal: Number(o.subtotal),
        tax: Number(o.tax),
        total: Number(o.total),
      }));
    }),
});
