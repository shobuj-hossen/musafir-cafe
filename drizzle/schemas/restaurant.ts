import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  text,
  integer,
  boolean,
  timestamp,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core"
import { organizations, users } from "./auth"

// ----------------------------------
// ENUMS
// ----------------------------------

export const orderStatusEnum = pgEnum("order_status", [
  "open",
  "completed",
  "cancelled",
])

export const orderSourceEnum = pgEnum("order_source", ["waiter", "customer_qr"])

export const orderItemStatusEnum = pgEnum("order_item_status", [
  "pending",
  "preparing",
  "ready",
  "served",
  "cancelled",
])

export const paymentMethodEnum = pgEnum("payment_method", [
  "cash",
  "card",
  "mobile_banking",
])

export const paymentStatusEnum = pgEnum("payment_status", [
  "completed",
  "failed",
  "refunded",
])

// ----------------------------------
// MENU CATEGORIES
// ----------------------------------

export const menuCategories = pgTable(
  "menu_categories",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    organizationId: text("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),

    name: varchar("name", { length: 100 }).notNull(),
    description: text("description"),

    sortOrder: integer("sort_order").notNull().default(0),

    isActive: boolean("is_active").notNull().default(true),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("menu_categories_org_idx").on(table.organizationId),
    uniqueIndex("menu_categories_org_name_idx").on(
      table.organizationId,
      table.name
    ),
  ]
)

// ----------------------------------
// MENU ITEMS
// ----------------------------------

export const menuItems = pgTable(
  "menu_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),

    categoryId: uuid("category_id")
      .notNull()
      .references(() => menuCategories.id, { onDelete: "restrict" }),

    name: varchar("name", { length: 150 }).notNull(),
    description: text("description"),

    price: integer("price").notNull(),

    image: text("image"),

    isAvailable: boolean("is_available").notNull().default(true),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("menu_items_org_idx").on(table.organizationId),
    index("menu_items_category_idx").on(table.categoryId),
  ]
)

// ----------------------------------
// RESTAURANT TABLES
// ----------------------------------

export const restaurantTables = pgTable(
  "restaurant_tables",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),

    name: varchar("name", { length: 50 }).notNull(),

    capacity: integer("capacity").notNull().default(4),

    // Unique token embedded in the table QR code
    qrToken: varchar("qr_token", { length: 100 }).notNull().unique(),

    isActive: boolean("is_active").notNull().default(true),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("restaurant_tables_org_idx").on(table.organizationId)]
)

// ----------------------------------
// ORDERS
// ----------------------------------

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),

    tableId: uuid("table_id")
      .notNull()
      .references(() => restaurantTables.id, { onDelete: "restrict" }),

    // Null for guest QR orders
    createdById: uuid("created_by_id").references(() => users.id, {
      onDelete: "set null",
    }),

    orderNumber: varchar("order_number", { length: 50 }).notNull(),

    source: orderSourceEnum("source").notNull(),

    status: orderStatusEnum("status").notNull().default("open"),

    subtotal: integer("subtotal").notNull().default(0),

    discount: integer("discount").notNull().default(0),

    tax: integer("tax").notNull().default(0),

    total: integer("total").notNull().default(0),

    notes: text("notes"),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    completedAt: timestamp("completed_at", { withTimezone: true }),
  },
  (table) => [
    index("orders_org_idx").on(table.organizationId),
    index("orders_table_idx").on(table.tableId),
    index("orders_status_idx").on(table.organizationId, table.status),
    uniqueIndex("orders_org_number_idx").on(
      table.organizationId,
      table.orderNumber
    ),
  ]
)

// ----------------------------------
// ORDER ITEMS
// ----------------------------------

export const orderItems = pgTable(
  "order_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),

    // Nullable to preserve order history if an item is deleted.
    menuItemId: uuid("menu_item_id").references(() => menuItems.id, {
      onDelete: "set null",
    }),

    // Historical snapshots
    itemName: varchar("item_name", { length: 150 }).notNull(),

    unitPrice: integer("unit_price").notNull(),

    quantity: integer("quantity").notNull(),

    status: orderItemStatusEnum("status").notNull().default("pending"),

    notes: text("notes"),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("order_items_order_idx").on(table.orderId),
    index("order_items_status_idx").on(table.orderId, table.status),
  ]
)

// ----------------------------------
// PAYMENTS
// ----------------------------------

export const payments = pgTable(
  "payments",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "restrict" }),

    receivedById: uuid("received_by_id").references(() => users.id, {
      onDelete: "set null",
    }),

    amount: integer("amount").notNull(),

    method: paymentMethodEnum("method").notNull(),

    status: paymentStatusEnum("status").notNull().default("completed"),

    reference: varchar("reference", { length: 150 }),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("payments_order_idx").on(table.orderId)]
)
