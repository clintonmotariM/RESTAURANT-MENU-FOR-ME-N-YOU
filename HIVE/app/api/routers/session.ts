import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { tables, customers } from "@db/schema";
import { eq, and, gt } from "drizzle-orm";
import crypto from "crypto";

export const sessionRouter = createRouter({
  create: publicQuery
    .input(
      z.object({
        tableId: z.string(),
        deviceFingerprint: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();

      const [table] = await db
        .select()
        .from(tables)
        .where(and(eq(tables.id, input.tableId), eq(tables.isActive, true)));

      if (!table) {
        throw new Error("Invalid or inactive table");
      }

      const sessionId = crypto.randomUUID();
      const now = new Date();
      const expiresAt = new Date(now.getTime() + 4 * 60 * 60 * 1000);

      await db.insert(customers).values({
        id: crypto.randomUUID(),
        sessionId,
        tableId: input.tableId,
        locationId: table.locationId,
        deviceFingerprint: input.deviceFingerprint || null,
        expiresAt,
        lastActivityAt: now,
      });

      return {
        sessionId,
        table: {
          id: table.id,
          number: table.tableNumber,
          name: table.tableName,
          wifiSsid: table.wifiSsid,
          wifiPassword: table.wifiPassword,
        },
        expiresIn: 4 * 60 * 60,
      };
    }),

  validate: publicQuery
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const [customer] = await db
        .select()
        .from(customers)
        .where(
          and(
            eq(customers.sessionId, input.sessionId),
            gt(customers.expiresAt, new Date())
          )
        );

      if (!customer) return null;

      const [table] = await db
        .select()
        .from(tables)
        .where(eq(tables.id, customer.tableId));

      return {
        sessionId: customer.sessionId,
        table: table
          ? {
              id: table.id,
              number: table.tableNumber,
              name: table.tableName,
            }
          : null,
      };
    }),

  tables: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select({
        id: tables.id,
        tableNumber: tables.tableNumber,
        tableName: tables.tableName,
        capacity: tables.capacity,
        status: tables.status,
      })
      .from(tables)
      .where(eq(tables.isActive, true));
  }),
});
