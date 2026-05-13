import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { staff, orders, orderItems, staffSessions } from "@db/schema";
import { eq, and, inArray } from "drizzle-orm";
import crypto from "crypto";

export const waiterRouter = createRouter({
  login: publicQuery
    .input(
      z.object({
        staffId: z.string(),
        pin: z.string(),
        deviceFingerprint: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const [user] = await db
        .select()
        .from(staff)
        .where(and(eq(staff.id, input.staffId), eq(staff.isActive, true)));

      if (!user) throw new Error("Invalid staff ID");

      // Simple pin comparison (in production, use bcrypt)
      if (user.pinHash !== input.pin) {
        await db
          .update(staff)
          .set({ failedAttempts: (user.failedAttempts || 0) + 1 })
          .where(eq(staff.id, input.staffId));
        throw new Error("Invalid PIN");
      }

      // Reset failed attempts
      await db
        .update(staff)
        .set({ failedAttempts: 0, lastActiveAt: new Date() })
        .where(eq(staff.id, input.staffId));

      // Create session
      const sessionId = crypto.randomUUID();
      await db.insert(staffSessions).values({
        id: crypto.randomUUID(),
        staffId: user.id,
        jwtToken: sessionId,
        isActive: true,
        deviceFingerprint: input.deviceFingerprint || null,
      });

      return {
        token: sessionId,
        staff: {
          id: user.id,
          name: user.fullName,
          role: user.role,
          avatarInitial: user.avatarInitial,
          avatarColor: user.avatarColor,
        },
      };
    }),

  me: publicQuery
    .input(z.object({ token: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const [session] = await db
        .select()
        .from(staffSessions)
        .where(
          and(
            eq(staffSessions.jwtToken, input.token),
            eq(staffSessions.isActive, true)
          )
        );

      if (!session) return null;

      const [user] = await db
        .select()
        .from(staff)
        .where(eq(staff.id, session.staffId));

      return user
        ? {
            id: user.id,
            name: user.fullName,
            role: user.role,
            avatarInitial: user.avatarInitial,
            avatarColor: user.avatarColor,
          }
        : null;
    }),

  activeOrders: publicQuery.query(async () => {
    const db = getDb();
    const data = await db
      .select()
      .from(orders)
      .where(
        inArray(orders.status, [
          "pending",
          "confirmed",
          "preparing",
          "ready",
        ])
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

  serveOrder: publicQuery
    .input(
      z.object({
        orderId: z.string(),
        staffId: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(orders)
        .set({
          status: "served",
          servedAt: new Date(),
          servedBy: input.staffId,
        })
        .where(eq(orders.id, input.orderId));
      return { success: true };
    }),

  logout: publicQuery
    .input(z.object({ token: z.string() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(staffSessions)
        .set({ isActive: false, logoutAt: new Date() })
        .where(eq(staffSessions.jwtToken, input.token));
      return { success: true };
    }),

  list: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select({
        id: staff.id,
        fullName: staff.fullName,
        role: staff.role,
        avatarInitial: staff.avatarInitial,
        avatarColor: staff.avatarColor,
        isActive: staff.isActive,
      })
      .from(staff)
      .where(eq(staff.isActive, true));
  }),
});
