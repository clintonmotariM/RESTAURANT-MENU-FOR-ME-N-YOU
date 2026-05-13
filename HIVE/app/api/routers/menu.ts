import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { categories, menuItems, itemSizeOptions, itemModifiers } from "@db/schema";
import { eq, and, asc } from "drizzle-orm";

export const menuRouter = createRouter({
  categories: publicQuery.query(async () => {
    const db = getDb();
    const data = await db
      .select()
      .from(categories)
      .where(eq(categories.isActive, true))
      .orderBy(asc(categories.displayOrder));
    return data.map((c) => ({
      ...c,
      filterTags: c.filterTags ? JSON.parse(c.filterTags as string) : [],
    }));
  }),

  itemsByCategory: publicQuery
    .input(z.object({ categoryId: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const items = await db
        .select()
        .from(menuItems)
        .where(
          and(
            eq(menuItems.categoryId, input.categoryId),
            eq(menuItems.isActive, true)
          )
        )
        .orderBy(asc(menuItems.displayOrder));

      const enriched = [];
      for (const item of items) {
        const sizes = await db
          .select()
          .from(itemSizeOptions)
          .where(eq(itemSizeOptions.menuItemId, item.id))
          .orderBy(asc(itemSizeOptions.displayOrder));

        const mods = await db
          .select()
          .from(itemModifiers)
          .where(eq(itemModifiers.menuItemId, item.id))
          .orderBy(asc(itemModifiers.displayOrder));

        enriched.push({
          ...item,
          price: Number(item.price),
          dietaryTags: item.dietaryTags
            ? JSON.parse(item.dietaryTags as string)
            : [],
          sizes: sizes.map((s) => ({
            ...s,
            priceMultiplier: Number(s.priceMultiplier),
          })),
          modifiers: mods.map((m) => ({
            ...m,
            priceAdjustment: Number(m.priceAdjustment),
          })),
        });
      }
      return enriched;
    }),

  item: publicQuery
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const [item] = await db
        .select()
        .from(menuItems)
        .where(eq(menuItems.id, input.id));
      if (!item) return null;

      const sizes = await db
        .select()
        .from(itemSizeOptions)
        .where(eq(itemSizeOptions.menuItemId, item.id));

      const mods = await db
        .select()
        .from(itemModifiers)
        .where(eq(itemModifiers.menuItemId, item.id));

      return {
        ...item,
        price: Number(item.price),
        dietaryTags: item.dietaryTags
          ? JSON.parse(item.dietaryTags as string)
          : [],
        sizes: sizes.map((s) => ({
          ...s,
          priceMultiplier: Number(s.priceMultiplier),
        })),
        modifiers: mods.map((m) => ({
          ...m,
          priceAdjustment: Number(m.priceAdjustment),
        })),
      };
    }),
});
