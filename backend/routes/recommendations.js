import express from "express";
import {
  getPopularProducts,
  getTrendingProducts,
  getBestSellers,
} from "../controllers/recommendationController.js";

const router = express.Router();

// Public routes (no auth required for recommendations)
router.get("/popular", getPopularProducts);
router.get("/trending", getTrendingProducts);
router.get("/best-sellers", getBestSellers);

export default router;
