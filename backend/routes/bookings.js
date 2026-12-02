import express from "express";
import {
  createBooking,
  getUserBookings,
  getBookingById,
  cancelBooking,
  adminGetBookings,
  adminUpdateBooking,
} from "../controllers/bookingController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Protected routes (require login)
router.post("/", authMiddleware, createBooking);
router.get("/my-bookings", authMiddleware, getUserBookings);
router.get("/:id", authMiddleware, getBookingById);
router.put("/:id/cancel", authMiddleware, cancelBooking);

// Admin routes
router.get("/admin/all", authMiddleware, adminMiddleware, adminGetBookings);
router.put("/admin/:id", authMiddleware, adminMiddleware, adminUpdateBooking);

export default router;
