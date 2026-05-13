import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import {
  orders,
  orderItems,
  orderItemLogs,
  kitchenStations,
  kdsSettings,
} from "@db/schema";
import { eq, inArray, asc } from "drizzle-orm";
import crypto from "crypto";

export const kdsRouter = createRouter({
  stations: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(kitchenStations)
      .where(eq(kitchenStations.isActive, true))
      .orderBy(asc(kitchenStations.displayOrder));
  }),

  activeOrders: publicQuery.query(async () => {
    const db = getDb();
    const data = await db
      .select()
      .from(orders)
      .where(
        inArray(orders.status, ["pending", "confirmed", "preparing", "ready"])
      )
      .orderBy(orders.createdAt);

    const result = [];
    for (const order of data) {
      const items = await db
        .select()
        .from(orderItems)
        .where(eq(orderItems.orderId, order.id));

      result.push({
        ...order,
        subtotal: Number(order.subtotal),
        total: Number(order.total),
        items: items.map((i) => ({ ...i, unitPrice: Number(i.unitPrice) })),
      });
    }
    return result;
  }),

  acceptOrder: publicQuery
    .input(
      z.object({
        orderId: z.string(),
        staffId: z.string(),
        estimatedReadyAt: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(orders)
        .set({
          status: "preparing",
          acceptedAt: new Date(),
          acceptedBy: input.staffId,
          estimatedReadyAt: input.estimatedReadyAt
            ? new Date(input.estimatedReadyAt)
            : null,
        })
        .where(eq(orders.id, input.orderId));
      return { success: true };
    }),

  startItem: publicQuery
    .input(
      z.object({
        orderItemId: z.string(),
        staffId: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(orderItems)
        .set({
          prepStatus: "in_progress",
          preparedBy: input.staffId,
        })
        .where(eq(orderItems.id, input.orderItemId));

      await db.insert(orderItemLogs).values({
        id: crypto.randomUUID(),
        orderItemId: input.orderItemId,
        staffId: input.staffId,
        action: "started",
      });

      return { success: true };
    }),

  completeItem: publicQuery
    .input(
      z.object({
        orderItemId: z.string(),
        staffId: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(orderItems)
        .set({ prepStatus: "completed", preparedAt: new Date() })
        .where(eq(orderItems.id, input.orderItemId));

      await db.insert(orderItemLogs).values({
        id: crypto.randomUUID(),
        orderItemId: input.orderItemId,
        staffId: input.staffId,
        action: "completed",
      });

      // Check if all items in order are completed
      const [item] = await db
        .select()
        .from(orderItems)
        .where(eq(orderItems.id, input.orderItemId));

      if (item) {
        const allItems = await db
          .select()
          .from(orderItems)
          .where(eq(orderItems.orderId, item.orderId));

        const allCompleted = allItems.every(
          (i) => i.prepStatus === "completed" || i.prepStatus === "skipped"
        );

        if (allCompleted && allItems.length > 0) {
          await db
            .update(orders)
            .set({ status: "ready", readyAt: new Date() })
            .where(eq(orders.id, item.orderId));
        }
      }

      return { success: true };
    }),

  settings: publicQuery
    .input(z.object({ locationId: z.string() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const locId = input?.locationId || "loc-001";
      const [settings] = await db
        .select()
        .from(kdsSettings)
        .where(eq(kdsSettings.locationId, locId));
      return settings;
    }),
});
