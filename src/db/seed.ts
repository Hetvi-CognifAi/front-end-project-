import { db } from './index';
import { products } from './schema';

const seedData = [
  {
    name: 'Vintage Band T-Shirt',
    description: 'Classic rock band vintage-style t-shirt with distressed print',
    sourceCountry: 'United States',
    category: 'Apparel',
    stockAmount: 25,
    sellingPrice: 29.99,
  },
  {
    name: 'Coffee Mug - Logo Design',
    description: 'Ceramic coffee mug featuring company logo and motivational quote',
    sourceCountry: 'Germany',
    category: 'Drinkware',
    stockAmount: 50,
    sellingPrice: 14.99,
  },
  {
    name: 'Premium Hoodie',
    description: 'High-quality cotton blend hoodie with embroidered logo',
    sourceCountry: 'Canada',
    category: 'Apparel',
    stockAmount: 15,
    sellingPrice: 59.99,
  },
  {
    name: 'Laptop Sticker Pack',
    description: 'Set of 10 waterproof vinyl stickers with various designs',
    sourceCountry: 'Japan',
    category: 'Accessories',
    stockAmount: 100,
    sellingPrice: 9.99,
  },
  {
    name: 'Canvas Tote Bag',
    description: 'Eco-friendly canvas tote bag with screen-printed design',
    sourceCountry: 'India',
    category: 'Bags',
    stockAmount: 30,
    sellingPrice: 19.99,
  },
  {
    name: 'Branded Cap',
    description: 'Adjustable baseball cap with embroidered logo and premium fabric',
    sourceCountry: 'China',
    category: 'Accessories',
    stockAmount: 40,
    sellingPrice: 24.99,
  },
];

async function seed() {
  console.log('🌱 Seeding database...');
  
  try {
    // Insert seed data
    await db.insert(products).values(seedData);
    console.log('✅ Successfully seeded database with', seedData.length, 'products');
    
    // Verify the data was inserted
    const allProducts = await db.select().from(products);
    console.log('📊 Total products in database:', allProducts.length);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seed();
