import express from "express";
import {
  getUsers,
  getUserById,
  toggleUserStatus,
  deleteUser,
} from "../controllers/userController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

// All routes require authentication and admin role
router.use(authMiddleware);
router.use(adminMiddleware);

// Get all users with pagination
router.get("/", getUsers);

// Get single user by ID
router.get("/:id", getUserById);

// Toggle user active status (block/unblock)
router.patch("/:id", toggleUserStatus);

// Delete user
router.delete("/:id", deleteUser);

export default router;
