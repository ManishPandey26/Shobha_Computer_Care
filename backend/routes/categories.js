// import express from "express";
// import {
//   getCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
// } from "../controllers/categoryController.js";
// import authMiddleware from "../middlewares/authMiddleware.js";
// import adminMiddleware from "../middlewares/adminMiddleware.js";

// const router = express.Router();

// // public
// router.get("/", getCategories);

// // admin-only
// router.post("/", authMiddleware, adminMiddleware, createCategory);
// router.put("/:id", authMiddleware, adminMiddleware, updateCategory);
// router.delete("/:id", authMiddleware, adminMiddleware, deleteCategory);

// export default router;

//new

import express from "express";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

const router = express.Router();

router.get("/", getCategories);
router.post("/", createCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;
