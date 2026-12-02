import express from "express";
import {
  searchProducts,
  getSearchSuggestions,
} from "../controllers/searchController.js";

const router = express.Router();

// ✅ Search products with ranking
router.get("/", searchProducts);

// ✅ Search suggestions (autocomplete)
router.get("/suggestions", getSearchSuggestions);

export default router;
