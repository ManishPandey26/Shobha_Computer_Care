import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// load .env from backend folder when running this script directly
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "..", ".env") });

import connectDB from "../config/db.js";
import products from "./productsData.js";
import Product from "../models/Product.js";

async function run() {
  await connectDB();
  try {
    console.log("Clearing products...");
    await Product.deleteMany({});
    console.log(`Inserting ${products.length} products...`);
    await Product.insertMany(products);
    console.log("Seeding complete");
    process.exit(0);
  } catch (err) {
    console.error("Seeding error", err);
    process.exit(1);
  }
}

run();
