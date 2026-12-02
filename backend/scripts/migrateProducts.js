import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "..", ".env") });

const MONGODB_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/infratech";

async function migrate() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    const db = mongoose.connection.db;
    const products = db.collection("products");

    // Get all products
    const allProducts = await products.find({}).toArray();
    console.log(`Found ${allProducts.length} products`);

    for (const product of allProducts) {
      let newCategory = product.category;
      let defaultSubcategory = "";

      // If category is ObjectId or missing, set default
      if (!newCategory || typeof newCategory === "object") {
        if (product.name && product.name.toLowerCase().includes("laptop")) {
          newCategory = "Laptops";
          defaultSubcategory = "Traditional Light Weight";
        } else if (
          product.name &&
          product.name.toLowerCase().includes("computer")
        ) {
          newCategory = "Computers";
          defaultSubcategory = "Desktop";
        } else {
          newCategory = "Laptops";
          defaultSubcategory = "Traditional Light Weight";
        }
      } else {
        // Set subcategory based on category
        if (newCategory === "Laptops")
          defaultSubcategory = "Traditional Light Weight";
        else if (newCategory === "Computers") defaultSubcategory = "Desktop";
        else if (newCategory === "Accessories") defaultSubcategory = "Mouse";
        else defaultSubcategory = "Standard";
      }

      // Update product
      await products.updateOne(
        { _id: product._id },
        {
          $set: {
            category: newCategory,
            subcategory: product.subcategory || defaultSubcategory,
            brand: product.brand || "Generic",
            inStock: product.stockQty > 0,
          },
        },
      );

      console.log(
        `Updated: ${product.name} -> ${newCategory} / ${defaultSubcategory}`,
      );
    }

    console.log("Migration completed!");
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
}

migrate();
