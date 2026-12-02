// import express from "express";
// import {
//   getProductReviews,
//   createReview,
//   addReply,
//   likeReview,
//   adminGetReviews,
//   adminUpdateReview,
//   adminDeleteReview,
//   getReviewStats,
// } from "../controllers/reviewController.js";
// import authMiddleware from "../middlewares/authMiddleware.js";
// import adminMiddleware from "../middlewares/adminMiddleware.js";

// const router = express.Router();

// // Public routes
// router.get("/product/:productId", getProductReviews);
// router.get("/product/:productId/stats", getReviewStats);

// // Protected routes (require login)
// router.post("/product/:productId", authMiddleware, createReview);
// router.post("/:reviewId/reply", authMiddleware, addReply);
// router.post("/:reviewId/like", authMiddleware, likeReview);

// // Admin routes
// router.get("/admin", authMiddleware, adminMiddleware, adminGetReviews);
// router.put(
//   "/admin/:reviewId",
//   authMiddleware,
//   adminMiddleware,
//   adminUpdateReview,
// );
// router.delete(
//   "/admin/:reviewId",
//   authMiddleware,
//   adminMiddleware,
//   adminDeleteReview,
// );

// export default router;

import express from "express";
import {
  getProductReviews,
  createReview,
  addReply,
  likeReview,
  adminGetReviews,
  adminUpdateReview,
  adminDeleteReview,
  getReviewStats,
} from "../controllers/reviewController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Public routes
router.get("/product/:productId", getProductReviews);
router.get("/product/:productId/stats", getReviewStats);

// Protected routes (require login)
router.post("/product/:productId", authMiddleware, createReview);
router.post("/:reviewId/reply", authMiddleware, addReply);
router.post("/:reviewId/like", authMiddleware, likeReview);

// Admin routes
router.get("/admin", authMiddleware, adminMiddleware, adminGetReviews);
router.put(
  "/admin/:reviewId",
  authMiddleware,
  adminMiddleware,
  adminUpdateReview,
);
router.delete(
  "/admin/:reviewId",
  authMiddleware,
  adminMiddleware,
  adminDeleteReview,
);

export default router;
