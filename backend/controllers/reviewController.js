import Review from "../models/Review.js";
import Product from "../models/Product.js";

// ✅ Get reviews for a product (only show approved and not hidden)
export const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;
    const { sort = "recent", page = 1, limit = 10 } = req.query;

    // ✅ Only show approved and not hidden reviews
    const filter = {
      product: productId,
      isApproved: true,
      isHidden: false,
    };
    const skip = (Number(page) - 1) * Number(limit);

    let sortOption = {};
    if (sort === "recent") sortOption = { createdAt: -1 };
    else if (sort === "oldest") sortOption = { createdAt: 1 };
    else if (sort === "highest") sortOption = { rating: -1 };
    else if (sort === "lowest") sortOption = { rating: 1 };
    else if (sort === "helpful") sortOption = { helpfulCount: -1 };

    const total = await Review.countDocuments(filter);
    const reviews = await Review.find(filter)
      .populate("user", "name email")
      .populate("replies.user", "name email")
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    // Calculate rating stats (only from visible reviews)
    const stats = await Review.aggregate([
      { $match: { product: productId, isApproved: true, isHidden: false } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 },
          ratingCounts: {
            $push: "$rating",
          },
        },
      },
    ]);

    let ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    if (stats.length > 0) {
      stats[0].ratingCounts.forEach((r) => {
        ratingCounts[r] = (ratingCounts[r] || 0) + 1;
      });
    }

    res.json({
      reviews,
      total,
      page: Number(page),
      limit: Number(limit),
      stats: {
        averageRating: stats.length > 0 ? stats[0].averageRating : 0,
        totalReviews: total,
        ratingCounts,
      },
    });
  } catch (err) {
    console.error("Error fetching reviews:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Create a review (INSTANT, no approval needed)
export const createReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, title, comment } = req.body;
    const userId = req.userId;

    console.log("📝 Creating review for product:", productId);
    console.log("👤 User ID:", userId);

    if (!rating || !comment) {
      return res
        .status(400)
        .json({ message: "Rating and comment are required" });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Check if user already reviewed this product
    const existingReview = await Review.findOne({
      product: productId,
      user: userId,
    });
    if (existingReview) {
      return res
        .status(400)
        .json({ message: "You have already reviewed this product" });
    }

    // ✅ Get user info - FIXED: Use User model directly
    const User = req.userModel || (await import("../models/User.js")).default;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log("👤 User found:", user.name, user.email);

    // Create review with isApproved = true (instantly visible)
    const review = await Review.create({
      product: productId,
      user: userId,
      userName: user.name || "Anonymous",
      rating: Number(rating),
      title: title || "",
      comment,
      isApproved: true,
      isHidden: false,
    });

    // Update product rating
    await updateProductRating(productId);

    res.status(201).json({
      message: "Review submitted successfully!",
      review,
    });
  } catch (err) {
    console.error("Error creating review:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Add reply to a review - FIXED
export const addReply = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { text } = req.body;
    const userId = req.userId;

    console.log("💬 Adding reply to review:", reviewId);
    console.log("👤 User ID:", userId);

    if (!text) {
      return res.status(400).json({ message: "Reply text is required" });
    }

    // ✅ Get user info - FIXED
    const User = req.userModel || (await import("../models/User.js")).default;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    review.replies.push({
      user: userId,
      userName: user.name || "Anonymous",
      text,
    });

    await review.save();

    res.status(201).json({
      message: "Reply added successfully",
      review,
    });
  } catch (err) {
    console.error("Error adding reply:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Like a review - FIXED
export const likeReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.userId;

    console.log("❤️ Liking review:", reviewId);
    console.log("👤 User ID:", userId);

    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    if (!review.helpfulBy) {
      review.helpfulBy = [];
    }

    const alreadyLiked = review.helpfulBy.some(
      (id) => id.toString() === userId,
    );

    if (alreadyLiked) {
      review.helpfulBy = review.helpfulBy.filter(
        (id) => id.toString() !== userId,
      );
      review.helpfulCount = Math.max(0, review.helpfulCount - 1);
    } else {
      review.helpfulBy.push(userId);
      review.helpfulCount += 1;
    }

    await review.save();

    res.json({
      message: alreadyLiked ? "Unliked review" : "Liked review",
      helpfulCount: review.helpfulCount,
    });
  } catch (err) {
    console.error("Error liking review:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Get all reviews (including hidden)
export const adminGetReviews = async (req, res) => {
  try {
    const { status = "all", sort = "recent", page = 1, limit = 20 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const filter = {};
    if (status === "pending") filter.isApproved = false;
    else if (status === "approved") filter.isApproved = true;
    else if (status === "hidden") filter.isHidden = true;

    let sortOption = {};
    if (sort === "recent") sortOption = { createdAt: -1 };
    else if (sort === "oldest") sortOption = { createdAt: 1 };
    else if (sort === "highest") sortOption = { rating: -1 };
    else if (sort === "lowest") sortOption = { rating: 1 };

    const total = await Review.countDocuments(filter);
    const reviews = await Review.find(filter)
      .populate("product", "name images")
      .populate("user", "name email")
      .populate("replies.user", "name email")
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    res.json({
      reviews,
      total,
      page: Number(page),
      limit: Number(limit),
    });
  } catch (err) {
    console.error("Error fetching admin reviews:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Update review (approve, hide, feature)
export const adminUpdateReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { isApproved, isFeatured, isHidden } = req.body;

    const review = await Review.findByIdAndUpdate(
      reviewId,
      {
        ...(isApproved !== undefined && { isApproved }),
        ...(isFeatured !== undefined && { isFeatured }),
        ...(isHidden !== undefined && { isHidden }),
      },
      { new: true },
    );

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    if (isApproved === true || isHidden === false) {
      await updateProductRating(review.product);
    }

    res.json({
      message: "Review updated successfully",
      review,
    });
  } catch (err) {
    console.error("Error updating review:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Delete review
export const adminDeleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findByIdAndDelete(reviewId);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    await updateProductRating(review.product);

    res.json({ message: "Review deleted successfully" });
  } catch (err) {
    console.error("Error deleting review:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Helper: Update product average rating and total reviews
// async function updateProductRating(productId) {
//   try {
//     const stats = await Review.aggregate([
//       { $match: { product: productId, isApproved: true, isHidden: false } },
//       {
//         $group: {
//           _id: "$product",
//           averageRating: { $avg: "$rating" },
//           totalReviews: { $sum: 1 },
//         },
//       },
//     ]);

//     if (stats.length > 0) {
//       await Product.findByIdAndUpdate(productId, {
//         averageRating: Math.round(stats[0].averageRating * 10) / 10,
//         totalReviews: stats[0].totalReviews,
//       });
//       console.log(
//         `✅ Updated product ${productId}: avg=${stats[0].averageRating}, count=${stats[0].totalReviews}`,
//       );
//     } else {
//       await Product.findByIdAndUpdate(productId, {
//         averageRating: 0,
//         totalReviews: 0,
//       });
//       console.log(`✅ Reset product ${productId}: avg=0, count=0`);
//     }
//   } catch (err) {
//     console.error("Error updating product rating:", err);
//   }
// }

// ✅ Helper: Update product average rating and total reviews
async function updateProductRating(productId) {
  try {
    console.log(`📊 Updating product rating for: ${productId}`);

    const stats = await Review.aggregate([
      { $match: { product: productId, isApproved: true, isHidden: false } },
      {
        $group: {
          _id: "$product",
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 },
        },
      },
    ]);

    console.log(`📊 Stats result:`, JSON.stringify(stats));

    if (stats.length > 0) {
      const updateResult = await Product.findByIdAndUpdate(
        productId,
        {
          $set: {
            averageRating: Math.round(stats[0].averageRating * 10) / 10,
            totalReviews: stats[0].totalReviews,
          },
        },
        { new: true },
      );
      console.log(
        `✅ Updated product ${productId}: avg=${stats[0].averageRating}, count=${stats[0].totalReviews}`,
      );
      console.log(`✅ Product after update:`, updateResult);
    } else {
      await Product.findByIdAndUpdate(productId, {
        $set: {
          averageRating: 0,
          totalReviews: 0,
        },
      });
      console.log(`✅ Reset product ${productId}: avg=0, count=0`);
    }
  } catch (err) {
    console.error("❌ Error updating product rating:", err);
  }
}

// ✅ Get review stats for a product
export const getReviewStats = async (req, res) => {
  try {
    const { productId } = req.params;

    const stats = await Review.aggregate([
      { $match: { product: productId, isApproved: true } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 },
          ratingCounts: {
            $push: "$rating",
          },
        },
      },
    ]);

    let ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    if (stats.length > 0) {
      stats[0].ratingCounts.forEach((r) => {
        ratingCounts[r] = (ratingCounts[r] || 0) + 1;
      });
    }

    res.json({
      averageRating: stats.length > 0 ? stats[0].averageRating : 0,
      totalReviews: stats.length > 0 ? stats[0].totalReviews : 0,
      ratingCounts,
    });
  } catch (err) {
    console.error("Error fetching review stats:", err);
    res.status(500).json({ message: err.message });
  }
};
