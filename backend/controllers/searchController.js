import Product from "../models/Product.js";
import Order from "../models/Order.js";

// ✅ Search Ranking Algorithm
export const searchProducts = async (req, res) => {
  try {
    const {
      q,
      category,
      minPrice,
      maxPrice,
      sort = "relevance",
      page = 1,
      limit = 20,
    } = req.query;

    if (!q || q.trim().length === 0) {
      return res.json({
        success: true,
        data: [],
        total: 0,
        message: "No search query provided",
      });
    }

    const searchTerm = q.trim();
    console.log(`🔍 Search: "${searchTerm}"`);

    // Step 1: Get all products that match the search (broad search)
    const filter = {
      $or: [
        { name: { $regex: searchTerm, $options: "i" } },
        { brand: { $regex: searchTerm, $options: "i" } },
        { category: { $regex: searchTerm, $options: "i" } },
        { description: { $regex: searchTerm, $options: "i" } },
        { tags: { $in: [new RegExp(searchTerm, "i")] } },
      ],
    };

    // Add category filter if provided
    if (category && category !== "all") {
      filter.category = category;
    }

    // Add price filter if provided
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    // Get all matching products
    let products = await Product.find(filter).lean();

    if (products.length === 0) {
      return res.json({
        success: true,
        data: [],
        total: 0,
        message: "No products found matching your search",
      });
    }

    // Step 2: Get popularity data from orders
    const popularProducts = await Order.aggregate([
      { $match: { status: { $nin: ["cancelled", "pending"] } } },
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
    ]);

    // Create popularity map
    const popularityMap = {};
    popularProducts.forEach((p) => {
      popularityMap[String(p._id)] = {
        totalSold: p.totalSold || 0,
        totalRevenue: p.totalRevenue || 0,
      };
    });

    // Step 3: Calculate ranking score for each product
    const scoredProducts = products.map((product) => {
      const popularity = popularityMap[String(product._id)] || {
        totalSold: 0,
        totalRevenue: 0,
      };

      // ✅ 1. Text Relevance Score (0-1)
      const searchTerms = searchTerm.toLowerCase().split(" ");
      let textScore = 0;

      // Check name match
      const nameLower = (product.name || "").toLowerCase();
      const brandLower = (product.brand || "").toLowerCase();
      const categoryLower = (product.category || "").toLowerCase();
      const descLower = (product.description || "").toLowerCase();

      for (const term of searchTerms) {
        if (nameLower.includes(term)) textScore += 0.5;
        if (brandLower.includes(term)) textScore += 0.2;
        if (categoryLower.includes(term)) textScore += 0.2;
        if (descLower.includes(term)) textScore += 0.1;
      }

      // Normalize text score to 0-1
      textScore = Math.min(textScore / Math.max(searchTerms.length, 1), 1);

      // ✅ 2. Popularity Score (0-1)
      const maxSold = Math.max(
        ...Object.values(popularityMap).map((p) => p.totalSold),
        1,
      );
      const popularityScore = Math.min(popularity.totalSold / maxSold, 1);

      // ✅ 3. Rating Score (0-1)
      const ratingScore = Math.min((product.averageRating || 0) / 5, 1);

      // ✅ 4. Stock Score (0-1)
      const stockScore = (product.stockQty || 0) > 0 ? 1 : 0;

      // ✅ 5. Calculate final ranking score
      const rankingScore =
        textScore * 0.4 + // 40% weight
        popularityScore * 0.3 + // 30% weight
        ratingScore * 0.2 + // 20% weight
        stockScore * 0.1; // 10% weight

      return {
        ...product,
        _ranking: {
          score: rankingScore,
          textScore,
          popularityScore,
          ratingScore,
          stockScore,
          totalSold: popularity.totalSold,
        },
        matchScore: rankingScore,
      };
    });

    // Step 4: Sort by ranking score
    scoredProducts.sort((a, b) => b.matchScore - a.matchScore);

    // Step 5: Apply additional sorting if specified
    if (sort === "price-asc") {
      scoredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      scoredProducts.sort((a, b) => b.price - a.price);
    } else if (sort === "popular") {
      scoredProducts.sort(
        (a, b) => (b._ranking?.totalSold || 0) - (a._ranking?.totalSold || 0),
      );
    } else if (sort === "rating") {
      scoredProducts.sort(
        (a, b) => (b.averageRating || 0) - (a.averageRating || 0),
      );
    }

    // Step 6: Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const paginatedProducts = scoredProducts.slice(
      skip,
      skip + parseInt(limit),
    );
    const total = scoredProducts.length;

    res.json({
      success: true,
      data: paginatedProducts,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
      searchTerm,
      rankingFactors: {
        textWeight: 0.4,
        popularityWeight: 0.3,
        ratingWeight: 0.2,
        stockWeight: 0.1,
      },
    });
  } catch (err) {
    console.error("❌ Search error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Search suggestions (autocomplete)
export const getSearchSuggestions = async (req, res) => {
  try {
    const { q, limit = 10 } = req.query;

    if (!q || q.trim().length < 2) {
      return res.json({ success: true, data: [] });
    }

    const searchTerm = q.trim();

    // Get matching products for suggestions
    const products = await Product.find({
      $or: [
        { name: { $regex: searchTerm, $options: "i" } },
        { brand: { $regex: searchTerm, $options: "i" } },
        { category: { $regex: searchTerm, $options: "i" } },
      ],
    })
      .select("name brand category price images")
      .limit(parseInt(limit))
      .lean();

    res.json({
      success: true,
      data: products,
    });
  } catch (err) {
    console.error("❌ Search suggestions error:", err);
    res.status(500).json({ message: err.message });
  }
};
