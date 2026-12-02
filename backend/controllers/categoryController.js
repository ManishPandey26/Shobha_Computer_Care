// import Category from "../models/Category.js";

// function slugify(text) {
//   return text
//     .toString()
//     .toLowerCase()
//     .trim()
//     .replace(/\s+/g, "-")
//     .replace(/[^a-z0-9\-]/g, "")
//     .replace(/-+/g, "-");
// }

// export async function getCategories(req, res) {
//   try {
//     const cats = await Category.find({}).sort({ name: 1 }).lean();
//     res.json(cats);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to fetch categories" });
//   }
// }

// export async function createCategory(req, res) {
//   try {
//     const { name } = req.body;
//     if (!name) return res.status(400).json({ message: "Name is required" });
//     const slug = slugify(name);
//     const exists = await Category.findOne({ $or: [{ name }, { slug }] });
//     if (exists) return res.status(409).json({ message: "Category exists" });
//     const c = await Category.create({ name, slug });
//     res.status(201).json(c);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to create category" });
//   }
// }

// export async function updateCategory(req, res) {
//   try {
//     const id = req.params.id;
//     const { name } = req.body;
//     if (!name) return res.status(400).json({ message: "Name is required" });
//     const slug = slugify(name);
//     const c = await Category.findByIdAndUpdate(
//       id,
//       { name, slug },
//       { new: true },
//     );
//     if (!c) return res.status(404).json({ message: "Category not found" });
//     res.json(c);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to update category" });
//   }
// }

// export async function deleteCategory(req, res) {
//   try {
//     const id = req.params.id;
//     const c = await Category.findByIdAndDelete(id);
//     if (!c) return res.status(404).json({ message: "Category not found" });
//     res.json({ message: "Deleted" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to delete category" });
//   }
// }

import Category from "../models/Category.js";

export async function getCategories(req, res) {
  try {
    const categories = await Category.find({}).sort({ name: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function createCategory(req, res) {
  try {
    const { name } = req.body;
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    const category = await Category.create({ name, slug });
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function updateCategory(req, res) {
  try {
    const { name } = req.body;
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, slug },
      { new: true },
    );
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function deleteCategory(req, res) {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
