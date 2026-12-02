import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

// ─── Products (catalogue mirror, static data is source of truth for display) ───
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameLatin: text("name_latin").notNull(),
  nameAr: text("name_ar").notNull(),
  categories: jsonb("categories").$type<string[]>().notNull().default([]),
  notesAr: text("notes_ar").notNull(),
  descriptionAr: text("description_ar").notNull(),
  image: text("image").notNull(),
  badgeAr: text("badge_ar"),
  rating: text("rating").notNull().default("4.8"),
  reviewsCount: integer("reviews_count").notNull().default(120),
  isBestSeller: boolean("is_best_seller").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Orders (COD — الدفع عند الاستلام) ───
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  wilaya: text("wilaya").notNull(),
  commune: text("commune").notNull(),
  address: text("address"),
  notes: text("notes"),
  status: text("status").notNull().default("pending"),
  total: integer("total").notNull(),
  itemsCount: integer("items_count").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Order items ───
export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productSlug: text("product_slug").notNull(),
  productName: text("product_name").notNull(),
  sizeLabel: text("size_label").notNull(),
  unitPrice: integer("unit_price").notNull(),
  quantity: integer("quantity").notNull().default(1),
  subtotal: integer("subtotal").notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type NewOrderItem = typeof orderItems.$inferInsert;
