import {
  mysqlTable,
  mysqlEnum,
  varchar,
  text,
  timestamp,
  decimal,
  int,
  boolean,
  json,
  uniqueIndex,
  index,
} from "drizzle-orm/mysql-core";

// ============================================================
// 1. LOCATIONS (Multi-branch support)
// ============================================================
export const locations = mysqlTable("locations", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  address: text("address"),
  phone: varchar("phone", { length: 50 }),
  email: varchar("email", { length: 255 }),
  taxRate: decimal("tax_rate", { precision: 5, scale: 2 }).default("16.00"),
  currency: varchar("currency", { length: 10 }).default("KES"),
  timezone: varchar("timezone", { length: 100 }).default("Africa/Nairobi"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ============================================================
// 2. TABLES (Physical tables in the restaurant)
// ============================================================
export const tables = mysqlTable("tables", {
  id: varchar("id", { length: 36 }).primaryKey(),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  tableNumber: varchar("table_number", { length: 50 }).notNull(),
  tableName: varchar("table_name", { length: 255 }),
  qrCodeUrl: text("qr_code_url"),
  wifiSsid: varchar("wifi_ssid", { length: 255 }),
  wifiPassword: varchar("wifi_password", { length: 255 }),
  capacity: int("capacity").default(4),
  status: mysqlEnum("status", ["available", "occupied", "reserved", "cleaning"]).default("available"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  uniqueIndex("idx_location_table_number").on(t.locationId, t.tableNumber),
  index("idx_tables_location_id").on(t.locationId),
]);

// ============================================================
// 3. CUSTOMERS (Anonymous sessions)
// ============================================================
export const customers = mysqlTable("customers", {
  id: varchar("id", { length: 36 }).primaryKey(),
  sessionId: varchar("session_id", { length: 255 }).notNull().unique(),
  tableId: varchar("table_id", { length: 36 }).notNull().references(() => tables.id),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  deviceFingerprint: text("device_fingerprint"),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
  lastActivityAt: timestamp("last_activity_at").defaultNow(),
}, (t) => [
  index("idx_customers_session_id").on(t.sessionId),
  index("idx_customers_table_id").on(t.tableId),
]);

// ============================================================
// 4. CATEGORIES (Menu categories)
// ============================================================
export const categories = mysqlTable("categories", {
  id: varchar("id", { length: 36 }).primaryKey(),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  name: varchar("name", { length: 255 }).notNull(),
  swahiliName: varchar("swahili_name", { length: 255 }),
  description: text("description"),
  icon: varchar("icon", { length: 50 }).notNull(),
  badgeText: varchar("badge_text", { length: 255 }),
  filterTags: json("filter_tags"),
  displayOrder: int("display_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  index("idx_categories_location_id").on(t.locationId),
]);

// ============================================================
// 5. MENU ITEMS
// ============================================================
export const menuItems = mysqlTable("menu_items", {
  id: varchar("id", { length: 36 }).primaryKey(),
  categoryId: varchar("category_id", { length: 36 }).notNull().references(() => categories.id),
  name: varchar("name", { length: 255 }).notNull(),
  swahiliName: varchar("swahili_name", { length: 255 }),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  emoji: varchar("emoji", { length: 50 }).notNull(),
  imageUrl: text("image_url"),
  model3dUrl: text("model_3d_url"),
  badge: mysqlEnum("badge", ["Chef's Special", "Fresh Batch"]),
  dietaryTags: json("dietary_tags"),
  station: mysqlEnum("station", ["Pastry", "Ice Cream", "Bakery", "Drinks", "All"]).default("All"),
  prepTimeMins: int("prep_time_mins").default(5),
  displayOrder: int("display_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  index("idx_menu_items_category_id").on(t.categoryId),
  index("idx_menu_items_is_active").on(t.isActive),
  index("idx_menu_items_station").on(t.station),
]);

// ============================================================
// 6. ITEM SIZE OPTIONS
// ============================================================
export const itemSizeOptions = mysqlTable("item_size_options", {
  id: varchar("id", { length: 36 }).primaryKey(),
  menuItemId: varchar("menu_item_id", { length: 36 }).notNull().references(() => menuItems.id),
  name: varchar("name", { length: 255 }).notNull(),
  swahiliName: varchar("swahili_name", { length: 255 }),
  priceMultiplier: decimal("price_multiplier", { precision: 3, scale: 2 }).default("1.00"),
  isDefault: boolean("is_default").default(false),
  displayOrder: int("display_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_size_options_menu_item_id").on(t.menuItemId),
]);

// ============================================================
// 7. ITEM MODIFIERS (Customizations)
// ============================================================
export const itemModifiers = mysqlTable("item_modifiers", {
  id: varchar("id", { length: 36 }).primaryKey(),
  menuItemId: varchar("menu_item_id", { length: 36 }).notNull().references(() => menuItems.id),
  name: varchar("name", { length: 255 }).notNull(),
  swahiliName: varchar("swahili_name", { length: 255 }),
  priceAdjustment: decimal("price_adjustment", { precision: 10, scale: 2 }).default("0"),
  isDefault: boolean("is_default").default(false),
  displayOrder: int("display_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_modifiers_menu_item_id").on(t.menuItemId),
]);

// ============================================================
// 8. ORDERS
// ============================================================
export const orders = mysqlTable("orders", {
  id: varchar("id", { length: 36 }).primaryKey(),
  orderNumber: varchar("order_number", { length: 50 }).notNull().unique(),
  tableId: varchar("table_id", { length: 36 }).notNull().references(() => tables.id),
  customerId: varchar("customer_id", { length: 36 }).references(() => customers.id),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  status: mysqlEnum("status", [
    "pending", "confirmed", "preparing", "ready", "served", "completed", "cancelled"
  ]).default("pending"),
  paymentStatus: mysqlEnum("payment_status", [
    "pending", "paid", "failed", "refunded"
  ]).default("pending"),
  paymentMethod: mysqlEnum("payment_method", ["mpesa", "card", "cash"]),
  mpesaCheckoutRequestId: varchar("mpesa_checkout_request_id", { length: 255 }).unique(),
  mpesaMerchantRequestId: varchar("mpesa_merchant_request_id", { length: 255 }),
  mpesaReceiptNumber: varchar("mpesa_receipt_number", { length: 255 }),
  mpesaPhoneNumber: varchar("mpesa_phone_number", { length: 50 }),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  tax: decimal("tax", { precision: 10, scale: 2 }).default("0"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  customerNote: text("customer_note"),
  priority: int("priority").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  confirmedAt: timestamp("confirmed_at"),
  acceptedAt: timestamp("accepted_at"),
  readyAt: timestamp("ready_at"),
  servedAt: timestamp("served_at"),
  completedAt: timestamp("completed_at"),
  cancelledAt: timestamp("cancelled_at"),
  servedBy: varchar("served_by", { length: 36 }),
  cancelledBy: varchar("cancelled_by", { length: 36 }),
  acceptedBy: varchar("accepted_by", { length: 36 }),
  estimatedReadyAt: timestamp("estimated_ready_at"),
}, (t) => [
  index("idx_orders_table_id").on(t.tableId),
  index("idx_orders_status").on(t.status),
  index("idx_orders_payment_status").on(t.paymentStatus),
  index("idx_orders_created_at").on(t.createdAt),
  index("idx_orders_location_id").on(t.locationId),
]);

// ============================================================
// 9. ORDER ITEMS
// ============================================================
export const orderItems = mysqlTable("order_items", {
  id: varchar("id", { length: 36 }).primaryKey(),
  orderId: varchar("order_id", { length: 36 }).notNull().references(() => orders.id),
  menuItemId: varchar("menu_item_id", { length: 36 }).notNull().references(() => menuItems.id),
  quantity: int("quantity").notNull().default(1),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
  sizeOptionId: varchar("size_option_id", { length: 36 }).references(() => itemSizeOptions.id),
  sizeName: varchar("size_name", { length: 255 }),
  specialInstructions: text("special_instructions"),
  isWarmed: boolean("is_warmed").default(false),
  station: mysqlEnum("station", ["Pastry", "Ice Cream", "Bakery", "Drinks", "All"]),
  prepTimeMins: int("prep_time_mins").default(5),
  prepStatus: mysqlEnum("prep_status", [
    "pending", "in_progress", "completed", "skipped"
  ]).default("pending"),
  preparedAt: timestamp("prepared_at"),
  preparedBy: varchar("prepared_by", { length: 36 }),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_order_items_order_id").on(t.orderId),
  index("idx_order_items_station").on(t.station),
  index("idx_order_items_prep_status").on(t.prepStatus),
]);

// ============================================================
// 10. ORDER ITEM MODIFIERS
// ============================================================
export const orderItemModifiers = mysqlTable("order_item_modifiers", {
  id: varchar("id", { length: 36 }).primaryKey(),
  orderItemId: varchar("order_item_id", { length: 36 }).notNull().references(() => orderItems.id),
  modifierId: varchar("modifier_id", { length: 36 }).notNull().references(() => itemModifiers.id),
  modifierName: varchar("modifier_name", { length: 255 }),
  appliedPrice: decimal("applied_price", { precision: 10, scale: 2 }).default("0"),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_order_item_modifiers_order_item_id").on(t.orderItemId),
]);

// ============================================================
// 11. STAFF
// ============================================================
export const staff = mysqlTable("staff", {
  id: varchar("id", { length: 36 }).primaryKey(),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  phoneNumber: varchar("phone_number", { length: 50 }),
  email: varchar("email", { length: 255 }),
  avatarInitial: varchar("avatar_initial", { length: 10 }),
  avatarColor: varchar("avatar_color", { length: 50 }),
  pinHash: text("pin_hash").notNull(),
  pinSalt: text("pin_salt"),
  role: mysqlEnum("role", ["waiter", "kitchen", "cleaning", "manager", "supervisor"]).notNull(),
  secondaryRoles: json("secondary_roles"),
  isActive: boolean("is_active").default(true),
  failedAttempts: int("failed_attempts").default(0),
  lockedUntil: timestamp("locked_until"),
  deviceHash: text("device_hash"),
  defaultShiftStart: varchar("default_shift_start", { length: 10 }).default("10:00:00"),
  defaultShiftEnd: varchar("default_shift_end", { length: 10 }).default("18:00:00"),
  workingDays: json("working_days"),
  hourlyRate: decimal("hourly_rate", { precision: 10, scale: 2 }).default("0"),
  lastActiveAt: timestamp("last_active_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  index("idx_staff_location_id").on(t.locationId),
  index("idx_staff_role").on(t.role),
  index("idx_staff_is_active").on(t.isActive),
]);

// ============================================================
// 12. STAFF SHIFTS
// ============================================================
export const staffShifts = mysqlTable("staff_shifts", {
  id: varchar("id", { length: 36 }).primaryKey(),
  staffId: varchar("staff_id", { length: 36 }).notNull().references(() => staff.id),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  shiftDate: varchar("shift_date", { length: 10 }).notNull(),
  scheduledStart: timestamp("scheduled_start").notNull(),
  scheduledEnd: timestamp("scheduled_end").notNull(),
  actualStart: timestamp("actual_start"),
  actualEnd: timestamp("actual_end"),
  status: mysqlEnum("status", [
    "scheduled", "active", "completed", "absent", "late", "early_departure"
  ]).default("scheduled"),
  totalHours: decimal("total_hours", { precision: 5, scale: 2 }),
  totalPay: decimal("total_pay", { precision: 10, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  index("idx_shifts_staff_id").on(t.staffId),
  index("idx_shifts_date").on(t.shiftDate),
  index("idx_shifts_status").on(t.status),
]);

// ============================================================
// 13. STAFF SESSIONS (Login Tracking)
// ============================================================
export const staffSessions = mysqlTable("staff_sessions", {
  id: varchar("id", { length: 36 }).primaryKey(),
  staffId: varchar("staff_id", { length: 36 }).notNull().references(() => staff.id),
  shiftId: varchar("shift_id", { length: 36 }).references(() => staffShifts.id),
  loginAt: timestamp("login_at").defaultNow(),
  logoutAt: timestamp("logout_at"),
  deviceFingerprint: text("device_fingerprint"),
  deviceInfo: json("device_info"),
  ipAddress: varchar("ip_address", { length: 100 }),
  jwtToken: text("jwt_token"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_sessions_staff_id").on(t.staffId),
  index("idx_sessions_is_active").on(t.isActive),
]);

// ============================================================
// 14. NOTIFICATIONS
// ============================================================
export const notifications = mysqlTable("notifications", {
  id: varchar("id", { length: 36 }).primaryKey(),
  staffId: varchar("staff_id", { length: 36 }).notNull().references(() => staff.id),
  orderId: varchar("order_id", { length: 36 }).references(() => orders.id),
  type: mysqlEnum("type", [
    "order_ready", "order_stale", "task_assigned", "shift_reminder", "system"
  ]),
  title: varchar("title", { length: 255 }).notNull(),
  body: text("body").notNull(),
  data: json("data"),
  isRead: boolean("is_read").default(false),
  readAt: timestamp("read_at"),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_notifications_staff_id").on(t.staffId),
  index("idx_notifications_is_read").on(t.isRead),
]);

// ============================================================
// 15. TASKS
// ============================================================
export const tasks = mysqlTable("tasks", {
  id: varchar("id", { length: 36 }).primaryKey(),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  area: mysqlEnum("area", [
    "dining", "toilet_mens", "toilet_ladies", "kitchen", "storage", "exterior", "other"
  ]),
  frequency: mysqlEnum("frequency", [
    "daily", "twice_daily", "weekly", "biweekly", "monthly", "as_needed"
  ]),
  estimatedMins: int("estimated_mins"),
  priority: int("priority").default(1),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_tasks_location_id").on(t.locationId),
]);

// ============================================================
// 16. TASK ASSIGNMENTS
// ============================================================
export const taskAssignments = mysqlTable("task_assignments", {
  id: varchar("id", { length: 36 }).primaryKey(),
  taskId: varchar("task_id", { length: 36 }).notNull().references(() => tasks.id),
  staffId: varchar("staff_id", { length: 36 }).notNull().references(() => staff.id),
  shiftId: varchar("shift_id", { length: 36 }).references(() => staffShifts.id),
  assignedDate: varchar("assigned_date", { length: 10 }).notNull(),
  dueTime: timestamp("due_time"),
  status: mysqlEnum("status", [
    "pending", "in_progress", "completed", "skipped", "overdue"
  ]).default("pending"),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  verifiedBy: varchar("verified_by", { length: 36 }),
  verifiedAt: timestamp("verified_at"),
  notes: text("notes"),
  completionPhoto: text("completion_photo"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  index("idx_task_assignments_staff_id").on(t.staffId),
  index("idx_task_assignments_date").on(t.assignedDate),
  index("idx_task_assignments_status").on(t.status),
]);

// ============================================================
// 17. KITCHEN STATIONS
// ============================================================
export const kitchenStations = mysqlTable("kitchen_stations", {
  id: varchar("id", { length: 36 }).primaryKey(),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  name: varchar("name", { length: 255 }).notNull(),
  displayName: varchar("display_name", { length: 255 }).notNull(),
  icon: varchar("icon", { length: 50 }),
  color: varchar("color", { length: 50 }),
  displayOrder: int("display_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_kitchen_stations_location_id").on(t.locationId),
]);

// ============================================================
// 18. ORDER ITEM LOGS (Audit Trail)
// ============================================================
export const orderItemLogs = mysqlTable("order_item_logs", {
  id: varchar("id", { length: 36 }).primaryKey(),
  orderItemId: varchar("order_item_id", { length: 36 }).notNull().references(() => orderItems.id),
  staffId: varchar("staff_id", { length: 36 }).references(() => staff.id),
  action: mysqlEnum("action", ["started", "completed", "skipped", "reopened"]),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_item_logs_order_item_id").on(t.orderItemId),
  index("idx_item_logs_created_at").on(t.createdAt),
]);

// ============================================================
// 19. KITCHEN METRICS
// ============================================================
export const kitchenMetrics = mysqlTable("kitchen_metrics", {
  id: varchar("id", { length: 36 }).primaryKey(),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  date: varchar("date", { length: 10 }).notNull(),
  station: varchar("station", { length: 100 }),
  totalOrders: int("total_orders").default(0),
  completedOrders: int("completed_orders").default(0),
  staleOrders: int("stale_orders").default(0),
  avgPrepTimeSecs: int("avg_prep_time_secs"),
  avgWaitTimeSecs: int("avg_wait_time_secs"),
  onTimeRate: decimal("on_time_rate", { precision: 5, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  uniqueIndex("idx_kitchen_metrics_unique").on(t.locationId, t.date, t.station),
]);

// ============================================================
// 20. DAILY SALES METRICS
// ============================================================
export const dailySalesMetrics = mysqlTable("daily_sales_metrics", {
  id: varchar("id", { length: 36 }).primaryKey(),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  date: varchar("date", { length: 10 }).notNull(),
  totalSales: decimal("total_sales", { precision: 12, scale: 2 }).default("0"),
  totalOrders: int("total_orders").default(0),
  avgOrderValue: decimal("avg_order_value", { precision: 10, scale: 2 }).default("0"),
  cashSales: decimal("cash_sales", { precision: 12, scale: 2 }).default("0"),
  mpesaSales: decimal("mpesa_sales", { precision: 12, scale: 2 }).default("0"),
  cardSales: decimal("card_sales", { precision: 12, scale: 2 }).default("0"),
  taxCollected: decimal("tax_collected", { precision: 12, scale: 2 }).default("0"),
  discountsGiven: decimal("discounts_given", { precision: 12, scale: 2 }).default("0"),
  refundsProcessed: decimal("refunds_processed", { precision: 12, scale: 2 }).default("0"),
  peakHour: int("peak_hour"),
  peakHourSales: decimal("peak_hour_sales", { precision: 10, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  uniqueIndex("idx_daily_sales_unique").on(t.locationId, t.date),
]);

// ============================================================
// 21. SYSTEM SETTINGS
// ============================================================
export const systemSettings = mysqlTable("system_settings", {
  id: varchar("id", { length: 36 }).primaryKey(),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  category: mysqlEnum("category", [
    "general", "mpesa", "tax", "notifications", "kds", "reports"
  ]).notNull(),
  key: varchar("key", { length: 255 }).notNull(),
  value: json("value").notNull(),
  description: text("description"),
  isPublic: boolean("is_public").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  uniqueIndex("idx_settings_unique").on(t.locationId, t.category, t.key),
]);

// ============================================================
// 22. M-PESA CALLBACK LOGS
// ============================================================
export const mpesaCallbackLogs = mysqlTable("mpesa_callback_logs", {
  id: varchar("id", { length: 36 }).primaryKey(),
  merchantRequestId: varchar("merchant_request_id", { length: 255 }),
  checkoutRequestId: varchar("checkout_request_id", { length: 255 }),
  resultCode: int("result_code"),
  resultDesc: text("result_desc"),
  rawPayload: json("raw_payload"),
  ipAddress: varchar("ip_address", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// ============================================================
// 23. M-PESA IDEMPOTENCY KEYS
// ============================================================
export const mpesaIdempotencyKeys = mysqlTable("mpesa_idempotency_keys", {
  id: varchar("id", { length: 36 }).primaryKey(),
  merchantRequestId: varchar("merchant_request_id", { length: 255 }).notNull().unique(),
  checkoutRequestId: varchar("checkout_request_id", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// ============================================================
// 24. CUSTOMER CARTS
// ============================================================
export const customerCarts = mysqlTable("customer_carts", {
  id: varchar("id", { length: 36 }).primaryKey(),
  customerId: varchar("customer_id", { length: 36 }).notNull().references(() => customers.id),
  tableId: varchar("table_id", { length: 36 }).notNull().references(() => tables.id),
  items: json("items").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  uniqueIndex("idx_customer_carts_unique").on(t.customerId),
]);

// ============================================================
// 25. KDS SETTINGS
// ============================================================
export const kdsSettings = mysqlTable("kds_settings", {
  id: varchar("id", { length: 36 }).primaryKey(),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id).unique(),
  soundEnabled: boolean("sound_enabled").default(true),
  staleAlertThresholdMins: int("stale_alert_threshold_mins").default(10),
  urgentAlertThresholdMins: int("urgent_alert_threshold_mins").default(15),
  autoAcceptOrders: boolean("auto_accept_orders").default(false),
  queuePenaltyMultiplier: decimal("queue_penalty_multiplier", { precision: 3, scale: 2 }).default("0.80"),
  basePrepBufferMins: int("base_prep_buffer_mins").default(2),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ============================================================
// 26. ATTENDANCE
// ============================================================
export const attendance = mysqlTable("attendance", {
  id: varchar("id", { length: 36 }).primaryKey(),
  staffId: varchar("staff_id", { length: 36 }).notNull().references(() => staff.id),
  shiftId: varchar("shift_id", { length: 36 }).references(() => staffShifts.id),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  attendanceDate: varchar("attendance_date", { length: 10 }).notNull(),
  clockIn: timestamp("clock_in"),
  clockOut: timestamp("clock_out"),
  totalHours: decimal("total_hours", { precision: 5, scale: 2 }),
  overtimeHours: decimal("overtime_hours", { precision: 5, scale: 2 }).default("0"),
  lateMinutes: int("late_minutes").default(0),
  earlyDepartureMinutes: int("early_departure_minutes").default(0),
  status: mysqlEnum("status", [
    "present", "absent", "late", "half_day", "holiday", "sick", "leave"
  ]).default("absent"),
  clockInMethod: mysqlEnum("clock_in_method", ["pin", "qr", "manual", "biometric"]),
  clockOutMethod: mysqlEnum("clock_out_method", ["pin", "qr", "manual", "biometric"]),
  notes: text("notes"),
  verifiedBy: varchar("verified_by", { length: 36 }),
  verifiedAt: timestamp("verified_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  index("idx_attendance_staff_id").on(t.staffId),
  index("idx_attendance_date").on(t.attendanceDate),
  index("idx_attendance_status").on(t.status),
]);

// ============================================================
// 27. INVENTORY ITEMS
// ============================================================
export const inventoryItems = mysqlTable("inventory_items", {
  id: varchar("id", { length: 36 }).primaryKey(),
  locationId: varchar("location_id", { length: 36 }).notNull().references(() => locations.id),
  name: varchar("name", { length: 255 }).notNull(),
  category: mysqlEnum("category", [
    "ingredient", "packaging", "cleaning", "beverage", "other"
  ]),
  unit: varchar("unit", { length: 100 }).notNull(),
  currentQuantity: decimal("current_quantity", { precision: 10, scale: 3 }).default("0"),
  minThreshold: decimal("min_threshold", { precision: 10, scale: 3 }),
  maxThreshold: decimal("max_threshold", { precision: 10, scale: 3 }),
  costPerUnit: decimal("cost_per_unit", { precision: 10, scale: 2 }),
  supplier: varchar("supplier", { length: 255 }),
  supplierCode: varchar("supplier_code", { length: 255 }),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  index("idx_inventory_location_id").on(t.locationId),
]);
