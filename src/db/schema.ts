import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const products = sqliteTable('products', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  description: text('description').notNull(),
  sourceCountry: text('source_country').notNull(),
  category: text('category').notNull(),
  stockAmount: integer('stock_amount').notNull(),
  sellingPrice: real('selling_price').notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
