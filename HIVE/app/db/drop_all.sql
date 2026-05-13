-- Drop all tables in dependency order
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `mpesa_callback_logs`;
DROP TABLE IF EXISTS `mpesa_idempotency_keys`;
DROP TABLE IF EXISTS `customer_carts`;
DROP TABLE IF EXISTS `order_item_modifiers`;
DROP TABLE IF EXISTS `order_items`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `customers`;
DROP TABLE IF EXISTS `item_modifiers`;
DROP TABLE IF EXISTS `item_size_options`;
DROP TABLE IF EXISTS `menu_items`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `tables`;
DROP TABLE IF EXISTS `kds_settings`;
DROP TABLE IF EXISTS `kitchen_metrics`;
DROP TABLE IF EXISTS `order_item_logs`;
DROP TABLE IF EXISTS `kitchen_stations`;
DROP TABLE IF EXISTS `task_assignments`;
DROP TABLE IF EXISTS `tasks`;
DROP TABLE IF EXISTS `notifications`;
DROP TABLE IF EXISTS `staff_sessions`;
DROP TABLE IF EXISTS `staff_shifts`;
DROP TABLE IF EXISTS `attendance`;
DROP TABLE IF EXISTS `staff`;
DROP TABLE IF EXISTS `inventory_items`;
DROP TABLE IF EXISTS `daily_sales_metrics`;
DROP TABLE IF EXISTS `system_settings`;
DROP TABLE IF EXISTS `locations`;

SET FOREIGN_KEY_CHECKS = 1;
