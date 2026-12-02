import express from "express";
import {
  getFrequentlyBoughtTogether,
  getProductRecommendations,
} from "../controllers/aprioriController.js";

const router = express.Router();

// ✅ Get frequently bought together products
router.get("/frequently-bought-together", getFrequentlyBoughtTogether);

// ✅ Get recommendations for a specific product
router.get("/product/:productId", getProductRecommendations);

export default router;
