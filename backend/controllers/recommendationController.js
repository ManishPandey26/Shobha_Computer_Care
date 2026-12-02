import Product from "../models/Product.js";
import Order from "../models/Order.js";

// ✅ 1. Popularity-Based Recommendations
export const getPopularProducts = async (req, res) => {
  try {
    const { limit = 10, timeFrame = "30" } = req.query;

    // Calculate date for time frame (default: last 30 days)
    const sinceDate = new Date();
    sinceDate.setDate(sinceDate.getDate() - parseInt(timeFrame));

    // Aggregate popular products from orders
    const popularProducts = await Order.aggregate([
      // Match orders within time frame
      {
        $match: {
          createdAt: { $gte: sinceDate },
          status: { $ne: "cancelled" },
        },
      },
      // Unwind items array
      { $unwind: "$items" },
      // Group by product and calculate metrics
      {
        $group: {
          _id: "$items.product",
          totalSold: { $sum: "$items.quantity" },
          totalRevenue: {
            $sum: { $multiply: ["$items.price", "$items.quantity"] },
          },
          orderCount: { $sum: 1 },
        },
      },
      // Lookup product details
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      // Sort by total sold
      { $sort: { totalSold: -1 } },
      // Limit results
      { $limit: parseInt(limit) },
    ]);

    res.json({
      success: true,
      data: popularProducts,
      message: `Top ${popularProducts.length} popular products`,
    });
  } catch (err) {
    console.error("Popular products error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ 2. Trending Products (Last 7 days)
export const getTrendingProducts = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const trending = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
          status: { $ne: "cancelled" },
        },
      },
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.product",
          views: { $sum: 1 },
          sales: { $sum: "$items.quantity" },
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      { $sort: { views: -1 } },
      { $limit: parseInt(limit) },
    ]);

    res.json({
      success: true,
      data: trending,
    });
  } catch (err) {
    console.error("Trending products error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ 3. Best Sellers (All time)
export const getBestSellers = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const bestSellers = await Order.aggregate([
      { $match: { status: { $ne: "cancelled" } } },
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.product",
          totalSold: { $sum: "$items.quantity" },
          totalRevenue: {
            $sum: { $multiply: ["$items.price", "$items.quantity"] },
          },
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      { $sort: { totalSold: -1 } },
      { $limit: parseInt(limit) },
    ]);

    res.json({
      success: true,
      data: bestSellers,
    });
  } catch (err) {
    console.error("Best sellers error:", err);
    res.status(500).json({ message: err.message });
  }
};
