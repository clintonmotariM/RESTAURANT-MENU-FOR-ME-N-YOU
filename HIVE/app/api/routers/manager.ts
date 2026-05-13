import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { staff, orders } from "@db/schema";
import { eq, and, sql, desc } from "drizzle-orm";

export const managerRouter = createRouter({
  dashboard: publicQuery
    .input(
      z.object({
        locationId: z.string().optional(),
        date: z.string().optional(),
      }).optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const locId = input?.locationId || "loc-001";
      const today = input?.date || new Date().toISOString().split("T")[0];

      const [activeCount] = await db
        .select({ count: sql<number>`count(*)` })
        .from(orders)
        .where(
          and(
            eq(orders.locationId, locId),
            sql`${orders.status} IN ('pending', 'confirmed', 'preparing', 'ready')`
          )
        );

      const [completedCount] = await db
        .select({ count: sql<number>`count(*)` })
        .from(orders)
        .where(
          and(
            eq(orders.locationId, locId),
            sql`date(${orders.createdAt}) = ${today}`,
            eq(orders.status, "completed")
          )
        );

      const [revenue] = await db
        .select({ total: sql<number>`coalesce(sum(${orders.total}), 0)` })
        .from(orders)
        .where(
          and(
            eq(orders.locationId, locId),
            sql`date(${orders.createdAt}) = ${today}`,
            eq(orders.paymentStatus, "paid")
          )
        );

      const [staffCount] = await db
        .select({ count: sql<number>`count(*)` })
        .from(staff)
        .where(and(eq(staff.locationId, locId), eq(staff.isActive, true)));

      return {
        activeOrders: activeCount?.count || 0,
        completedToday: completedCount?.count || 0,
        todayRevenue: Number(revenue?.total || 0),
        staffCount: staffCount?.count || 0,
      };
    }),

  recentOrders: publicQuery
    .input(
      z.object({
        locationId: z.string().optional(),
        limit: z.number().default(20),
      }).optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const locId = input?.locationId || "loc-001";
      const limit = input?.limit || 20;

      const data = await db
        .select()
        .from(orders)
        .where(eq(orders.locationId, locId))
        .orderBy(desc(orders.createdAt))
        .limit(limit);

      return data.map((o) => ({
        ...o,
        subtotal: Number(o.subtotal),
        tax: Number(o.tax),
        total: Number(o.total),
      }));
    }),

  allStaff: publicQuery
    .input(z.object({ locationId: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select({
          id: staff.id,
          fullName: staff.fullName,
          role: staff.role,
          phoneNumber: staff.phoneNumber,
          email: staff.email,
          avatarInitial: staff.avatarInitial,
          avatarColor: staff.avatarColor,
          isActive: staff.isActive,
          lastActiveAt: staff.lastActiveAt,
          hourlyRate: staff.hourlyRate,
        })
        .from(staff)
        .where(eq(staff.locationId, input?.locationId || "loc-001"));
    }),

  updateStaff: publicQuery
    .input(
      z.object({
        id: z.string(),
        fullName: z.string().optional(),
        isActive: z.boolean().optional(),
        hourlyRate: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...updates } = input;
      await db.update(staff).set(updates).where(eq(staff.id, id));
      return { success: true };
    }),

  createStaff: publicQuery
    .input(
      z.object({
        fullName: z.string(),
        role: z.enum(["waiter", "kitchen", "cleaning", "manager", "supervisor"]),
        pin: z.string().min(4),
        phoneNumber: z.string().optional(),
        hourlyRate: z.string().default("250"),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const id = crypto.randomUUID();
      await db.insert(staff).values({
        id,
        locationId: "loc-001",
        fullName: input.fullName,
        role: input.role,
        pinHash: input.pin,
        phoneNumber: input.phoneNumber || null,
        isActive: true,
        hourlyRate: input.hourlyRate,
      });
      return { id };
    }),
});
