import express from "express";
import {
  submitContactForm,
  adminGetMessages,
  adminGetMessage,
  adminReplyMessage,
  adminUpdateStatus,
  adminDeleteMessage,
  adminBulkDelete,
} from "../controllers/contactController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Public route - submit contact form
router.post("/", submitContactForm);

// Admin routes (require auth)
router.get("/admin", authMiddleware, adminMiddleware, adminGetMessages);
router.get("/admin/:id", authMiddleware, adminMiddleware, adminGetMessage);
router.post(
  "/admin/:id/reply",
  authMiddleware,
  adminMiddleware,
  adminReplyMessage,
);
router.put(
  "/admin/:id/status",
  authMiddleware,
  adminMiddleware,
  adminUpdateStatus,
);
router.delete(
  "/admin/:id",
  authMiddleware,
  adminMiddleware,
  adminDeleteMessage,
);
router.post(
  "/admin/bulk-delete",
  authMiddleware,
  adminMiddleware,
  adminBulkDelete,
);

export default router;
