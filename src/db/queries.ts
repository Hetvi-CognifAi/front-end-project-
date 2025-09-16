import { db } from './index';
import { products, type NewProduct } from './schema';
import { eq, like, gte, lte, and } from 'drizzle-orm';

// Get all products
export async function getAllProducts() {
  return await db.select().from(products);
}

// Get product by ID
export async function getProductById(id: number) {
  const result = await db.select().from(products).where(eq(products.id, id));
  return result[0] || null;
}

// Get products by category
export async function getProductsByCategory(category: string) {
  return await db.select().from(products).where(eq(products.category, category));
}

// Search products by name
export async function searchProductsByName(searchTerm: string) {
  return await db.select().from(products).where(like(products.name, `%${searchTerm}%`));
}

// Get products in stock
export async function getProductsInStock() {
  return await db.select().from(products).where(gte(products.stockAmount, 1));
}

// Get products by price range
export async function getProductsByPriceRange(minPrice: number, maxPrice: number) {
  return await db.select().from(products)
    .where(and(
      gte(products.sellingPrice, minPrice),
      lte(products.sellingPrice, maxPrice)
    ));
}

// Update product by ID
export async function updateProduct(id: number, updates: Partial<Omit<NewProduct, 'id'>>) {
  const result = await db.update(products)
    .set(updates)
    .where(eq(products.id, id))
    .returning();
  
  return result[0] || null;
}

// Create new product
export async function createProduct(productData: Omit<NewProduct, 'id'>) {
  const result = await db.insert(products)
    .values(productData)
    .returning();
  
  return result[0] || null;
}
