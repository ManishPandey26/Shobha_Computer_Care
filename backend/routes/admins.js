import express from "express";
import {
  getAllAdmins,
  createAdmin,
  deleteAdmin,
  updateAdmin,
  isAdmin,
} from "../controllers/adminController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

import adminMiddleware from "../middlewares/adminMiddleware.js"; // ✅ ADD THIS

const router = express.Router();

// ✅ Require authentication and admin role for all routes
router.use(authMiddleware);
// router.use(isAdmin);

router.use(adminMiddleware); // ✅ Use adminMiddleware instead of isAdmin

// ✅ Get all admins
router.get("/", getAllAdmins);

// ✅ Create new admin
router.post("/", createAdmin);

// ✅ Update admin
router.put("/:adminId", updateAdmin);

// ✅ Delete admin
router.delete("/:adminId", deleteAdmin);

export default router;
