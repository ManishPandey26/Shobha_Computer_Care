// import express from "express";
// import {
//   getOrders,
//   updateOrderStatus,
//   getOrderById,
// } from "../controllers/orderController.js";
// import authMiddleware from "../middlewares/authMiddleware.js";
// import adminMiddleware from "../middlewares/adminMiddleware.js";

// const router = express.Router();

// // All routes require authentication and admin role
// router.use(authMiddleware);
// router.use(adminMiddleware);

// // Get all orders with pagination
// router.get("/", getOrders);

// // Get single order by ID
// router.get("/:id", getOrderById);

// // Update order status
// router.patch("/:id", updateOrderStatus);

// export default router;

import express from "express";
import {
  createOrder,
  getUserOrders,
  getOrders,
  getOrderById,
  updateOrderStatus,
} from "../controllers/orderController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

// User routes
router.post("/", authMiddleware, createOrder);
router.get("/my-orders", authMiddleware, getUserOrders);
router.get("/:id", authMiddleware, getOrderById);

// Admin routes
router.get("/", authMiddleware, adminMiddleware, getOrders);
router.patch("/:id", authMiddleware, adminMiddleware, updateOrderStatus);

export default router;
