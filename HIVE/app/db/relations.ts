import { relations } from "drizzle-orm";
import {
  locations,
  tables,
  customers,
  categories,
  menuItems,
  itemSizeOptions,
  itemModifiers,
  orders,
  orderItems,
  orderItemModifiers,
  staff,
  staffShifts,
  staffSessions,
} from "./schema";

export const locationsRelations = relations(locations, ({ many }) => ({
  tables: many(tables),
  categories: many(categories),
  staff: many(staff),
  orders: many(orders),
}));

export const tablesRelations = relations(tables, ({ one, many }) => ({
  location: one(locations, { fields: [tables.locationId], references: [locations.id] }),
  customers: many(customers),
  orders: many(orders),
}));

export const customersRelations = relations(customers, ({ one, many }) => ({
  table: one(tables, { fields: [customers.tableId], references: [tables.id] }),
  location: one(locations, { fields: [customers.locationId], references: [locations.id] }),
  orders: many(orders),
}));

export const categoriesRelations = relations(categories, ({ one, many }) => ({
  location: one(locations, { fields: [categories.locationId], references: [locations.id] }),
  menuItems: many(menuItems),
}));

export const menuItemsRelations = relations(menuItems, ({ one, many }) => ({
  category: one(categories, { fields: [menuItems.categoryId], references: [categories.id] }),
  sizeOptions: many(itemSizeOptions),
  modifiers: many(itemModifiers),
  orderItems: many(orderItems),
}));

export const itemSizeOptionsRelations = relations(itemSizeOptions, ({ one }) => ({
  menuItem: one(menuItems, { fields: [itemSizeOptions.menuItemId], references: [menuItems.id] }),
}));

export const itemModifiersRelations = relations(itemModifiers, ({ one }) => ({
  menuItem: one(menuItems, { fields: [itemModifiers.menuItemId], references: [menuItems.id] }),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  table: one(tables, { fields: [orders.tableId], references: [tables.id] }),
  customer: one(customers, { fields: [orders.customerId], references: [customers.id] }),
  location: one(locations, { fields: [orders.locationId], references: [locations.id] }),
  items: many(orderItems),
}));

export const orderItemsRelations = relations(orderItems, ({ one, many }) => ({
  order: one(orders, { fields: [orderItems.orderId], references: [orders.id] }),
  menuItem: one(menuItems, { fields: [orderItems.menuItemId], references: [menuItems.id] }),
  sizeOption: one(itemSizeOptions, { fields: [orderItems.sizeOptionId], references: [itemSizeOptions.id] }),
  modifiers: many(orderItemModifiers),
}));

export const orderItemModifiersRelations = relations(orderItemModifiers, ({ one }) => ({
  orderItem: one(orderItems, { fields: [orderItemModifiers.orderItemId], references: [orderItems.id] }),
  modifier: one(itemModifiers, { fields: [orderItemModifiers.modifierId], references: [itemModifiers.id] }),
}));

export const staffRelations = relations(staff, ({ one, many }) => ({
  location: one(locations, { fields: [staff.locationId], references: [locations.id] }),
  shifts: many(staffShifts),
  sessions: many(staffSessions),
}));

export const staffShiftsRelations = relations(staffShifts, ({ one, many }) => ({
  staff: one(staff, { fields: [staffShifts.staffId], references: [staff.id] }),
  sessions: many(staffSessions),
}));

export const staffSessionsRelations = relations(staffSessions, ({ one }) => ({
  staff: one(staff, { fields: [staffSessions.staffId], references: [staff.id] }),
  shift: one(staffShifts, { fields: [staffSessions.shiftId], references: [staffShifts.id] }),
}));
