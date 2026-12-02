// seeds/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

// Get current directory (for ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, "../.env") });

const categories = [
  { name: "Computers", slug: "computers" },
  { name: "Laptops", slug: "laptops" },
  { name: "Components", slug: "components" },
  { name: "Accessories", slug: "accessories" },
  { name: "Gaming", slug: "gaming" },
  { name: "Apple Devices", slug: "apple-devices" },
  { name: "New Arrivals", slug: "new-arrivals" },
];

const products = [
  {
    name: "Gaming Laptop Pro",
    price: 85000,
    oldPrice: 95000,
    brand: "ASUS",
    category: "Laptops",
    subcategory: "Gaming Laptop",
    stockQty: 10,
    inStock: true,
    description: "High performance gaming laptop with RGB keyboard",
    featured: true,
    images: [],
  },
  {
    name: "Ultrabook Slim",
    price: 65000,
    brand: "Dell",
    category: "Laptops",
    subcategory: "Traditional Light Weight",
    stockQty: 5,
    inStock: true,
    description: "Lightweight ultrabook for professionals",
    featured: false,
    images: [],
  },
  {
    name: "Desktop Workstation",
    price: 120000,
    brand: "HP",
    category: "Computers",
    subcategory: "Workstation",
    stockQty: 3,
    inStock: true,
    description: "Powerful workstation for creative professionals",
    featured: false,
    images: [],
  },
  {
    name: "Mechanical Gaming Keyboard",
    price: 5500,
    oldPrice: 7500,
    brand: "Logitech",
    category: "Accessories",
    subcategory: "Keyboard",
    stockQty: 15,
    inStock: true,
    description: "RGB mechanical keyboard with blue switches",
    featured: true,
    images: [],
  },
  {
    name: "Gaming Mouse",
    price: 3500,
    brand: "Razer",
    category: "Accessories",
    subcategory: "Mouse",
    stockQty: 20,
    inStock: true,
    description: "High DPI gaming mouse",
    featured: false,
    images: [],
  },
  {
    name: "32GB RAM Kit",
    price: 12000,
    brand: "Corsair",
    category: "Components",
    subcategory: "RAM",
    stockQty: 8,
    inStock: true,
    description: "DDR4 3200MHz RAM kit",
    featured: false,
    images: [],
  },
  {
    name: "iPhone 15 Pro",
    price: 165000,
    brand: "Apple",
    category: "Apple Devices",
    subcategory: "iPhone",
    stockQty: 4,
    inStock: true,
    description: "Latest iPhone with A17 Pro chip",
    featured: true,
    images: [],
  },
  {
    name: "MacBook Air M2",
    price: 125000,
    oldPrice: 135000,
    brand: "Apple",
    category: "Apple Devices",
    subcategory: "MacBook",
    stockQty: 6,
    inStock: true,
    description: "Lightweight laptop with M2 chip",
    featured: false,
    images: [],
  },
];

async function seed() {
  try {
    // Connect to MongoDB
    const mongoURI =
      process.env.MONGO_URI || "mongodb://localhost:27017/Shobha Computer Care";
    console.log(`Connecting to MongoDB: ${mongoURI}`);

    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await Category.deleteMany();
    await Product.deleteMany();
    console.log("✅ Cleared existing categories and products");

    // Insert categories
    const insertedCategories = await Category.insertMany(categories);
    console.log(`✅ Inserted ${insertedCategories.length} categories`);

    // Map category names to their ObjectIds for products
    const categoryMap = {};
    insertedCategories.forEach((cat) => {
      categoryMap[cat.name] = cat._id;
    });

    // Update products with proper category ObjectIds
    const productsWithIds = products.map((product) => ({
      ...product,
      category: categoryMap[product.category] || product.category,
    }));

    // Insert products
    const insertedProducts = await Product.insertMany(productsWithIds);
    console.log(`✅ Inserted ${insertedProducts.length} products`);

    // Log summary
    console.log("\n📊 Database Seeding Summary:");
    console.log(`   - Categories: ${insertedCategories.length}`);
    console.log(`   - Products: ${insertedProducts.length}`);

    // List all categories
    console.log("\n📁 Categories added:");
    insertedCategories.forEach((cat) => {
      console.log(`   - ${cat.name} (slug: ${cat.slug})`);
    });

    // List all products
    console.log("\n🛍️ Products added:");
    insertedProducts.forEach((prod) => {
      console.log(`   - ${prod.name} (${prod.brand}) - Rs. ${prod.price}`);
    });

    console.log("\n🎉 Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

// Run the seed function
seed();
