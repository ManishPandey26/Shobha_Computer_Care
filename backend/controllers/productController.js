import Product from "../models/Product.js";
import cloudinary from "../config/cloudinaryConfig.js";
import fs from "fs";

// ✅ GET all products with filters
export async function getProducts(req, res) {
  try {
    const {
      category,
      subcategory,
      inStock,
      q,
      min,
      max,
      sort,
      page = 1,
      limit = 100,
    } = req.query;

    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (subcategory) {
      filter.subcategory = subcategory;
    }

    if (inStock === "true") {
      filter.inStock = true;
      filter.stockQty = { $gt: 0 };
    }

    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { brand: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ];
    }

    if (min || max) {
      filter.price = {};
      if (min) filter.price.$gte = Number(min);
      if (max && Number(max) !== Infinity) filter.price.$lte = Number(max);
    }

    console.log("📊 Filter:", JSON.stringify(filter));

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Product.countDocuments(filter);
    const items = await Product.find(filter)
      .sort(
        sort === "price-asc"
          ? { price: 1 }
          : sort === "price-desc"
            ? { price: -1 }
            : { createdAt: -1 },
      )
      .skip(skip)
      .limit(Number(limit))
      .lean();

    console.log(`✅ Found ${items.length} products`);

    res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      items,
    });
  } catch (err) {
    console.error("❌ Error in getProducts:", err);
    res.status(500).json({ message: err.message });
  }
}

// ✅ GET products by category
export async function getProductsByCategory(req, res) {
  try {
    const { categoryId } = req.params;
    const { page = 1, limit = 24, sort, subcategory } = req.query;

    const filter = { category: categoryId };

    if (subcategory) {
      filter.subcategory = subcategory;
    }

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Product.countDocuments(filter);
    const items = await Product.find(filter)
      .sort(
        sort === "price-asc"
          ? { price: 1 }
          : sort === "price-desc"
            ? { price: -1 }
            : { createdAt: -1 },
      )
      .skip(skip)
      .limit(Number(limit))
      .lean();

    res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      items,
    });
  } catch (err) {
    console.error("❌ Error in getProductsByCategory:", err);
    res.status(500).json({ message: err.message });
  }
}

// ✅ CREATE product
export async function createProduct(req, res) {
  try {
    const data = req.body;

    if (data.stockQty) {
      data.stockQty = Number(data.stockQty);
      data.inStock = data.stockQty > 0;
    }

    const product = await Product.create(data);
    console.log(`✅ Created product: ${product.name}`);
    res.status(201).json(product);
  } catch (err) {
    console.error("❌ Error in createProduct:", err);
    res.status(500).json({ message: err.message });
  }
}

// ✅ UPDATE product
export async function updateProduct(req, res) {
  try {
    const id = req.params.id;
    const update = req.body;

    if (update.stockQty) {
      update.stockQty = Number(update.stockQty);
      update.inStock = update.stockQty > 0;
    }

    const product = await Product.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });

    if (!product) return res.status(404).json({ message: "Product not found" });
    console.log(`✅ Updated product: ${product.name}`);
    res.json(product);
  } catch (err) {
    console.error("❌ Error in updateProduct:", err);
    res.status(500).json({ message: err.message });
  }
}

// ✅ DELETE product
export async function deleteProduct(req, res) {
  try {
    const id = req.params.id;
    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    console.log(`✅ Deleted product: ${product.name}`);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error("❌ Error in deleteProduct:", err);
    res.status(500).json({ message: "Failed to delete product" });
  }
}

// ✅ UPLOAD image
export async function uploadImage(req, res) {
  try {
    console.log("📸 Upload request received");

    if (!req.file) {
      console.log("❌ No file in request");
      return res.status(400).json({ message: "No file uploaded" });
    }

    console.log("📁 File received:", req.file.originalname);
    console.log("📏 File size:", req.file.size);

    const filePath = req.file.path;

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(filePath, {
      folder: "products",
      resource_type: "auto",
    });

    console.log("✅ Uploaded to Cloudinary:", result.secure_url);

    // Delete temp file
    fs.unlink(filePath, (err) => {
      if (err) console.error("Error deleting temp file:", err);
    });

    res.json({
      url: result.secure_url,
      width: result.width,
      height: result.height,
      public_id: result.public_id,
    });
  } catch (err) {
    console.error("❌ Upload error:", err);
    // Clean up temp file if exists
    if (req.file && req.file.path) {
      fs.unlink(req.file.path, () => {});
    }
    res.status(500).json({
      message: "Upload failed",
      error: err.message,
    });
  }
}

// ✅ GET single product by ID
export async function getProductById(req, res) {
  try {
    const { id } = req.params;

    const product = await Product.findById(id).lean();

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).json({ message: err.message });
  }
}
