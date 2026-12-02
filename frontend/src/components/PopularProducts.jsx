import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaFire, FaStar, FaShoppingCart, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import {
  getPopularProducts,
  getTrendingProducts,
  getBestSellers,
} from "../services/recommendationService";

export default function PopularProducts({
  limit = 6,
  timeFrame = 30,
  title = "🔥 Popular Products",
  type = "popular", // popular, trending, best-sellers
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, [limit, timeFrame, type]);

  async function fetchProducts() {
    try {
      setLoading(true);
      let data;

      if (type === "trending") {
        data = await getTrendingProducts(limit);
      } else if (type === "best-sellers") {
        data = await getBestSellers(limit);
      } else {
        data = await getPopularProducts(limit, timeFrame);
      }

      setProducts(data.data || []);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  }

  // Get product from response (handles both populated and unpopulated)
  const getProduct = (item) => {
    return item.product || item;
  };

  const getSoldCount = (item) => {
    return item.totalSold || item.sales || 0;
  };

  if (loading) {
    return (
      <div className="py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          <div className="w-24 h-6 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-pulse"
            >
              <div className="h-36 bg-gray-200"></div>
              <div className="p-3">
                <div className="h-3 bg-gray-200 rounded w-16 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || products.length === 0) {
    return null;
  }

  // Get icon for title
  const getTitleIcon = () => {
    if (type === "trending") return "🔥";
    if (type === "best-sellers") return "🏆";
    return "⭐";
  };

  // Get badge color
  const getBadgeColor = (item) => {
    const sold = getSoldCount(item);
    if (sold > 50) return "bg-emerald-500";
    if (sold > 20) return "bg-blue-500";
    if (sold > 10) return "bg-amber-500";
    return "bg-gray-400";
  };

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <span>{getTitleIcon()}</span> {title}
        </h2>
        <Link
          to="/products"
          className="text-sm text-green-600 hover:text-green-700 font-medium flex items-center gap-1"
        >
          View All <FaArrowRight size={12} />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {products.map((item, index) => {
          const product = getProduct(item);
          const soldCount = getSoldCount(item);

          return (
            <motion.div
              key={product._id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link to={`/product/${product._id}`}>
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 group h-full">
                  {/* Image */}
                  <div className="relative h-36 bg-gray-100 flex items-center justify-center p-3 overflow-hidden">
                    {product.images?.[0]?.url ? (
                      <img
                        src={product.images[0].url}
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <span className="text-5xl text-gray-300">📦</span>
                    )}

                    {/* Sold Badge */}
                    {soldCount > 0 && (
                      <div className="absolute top-2 right-2">
                        <span
                          className={`text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md ${getBadgeColor(item)}`}
                        >
                          {soldCount} sold
                        </span>
                      </div>
                    )}

                    {/* Best Seller Badge */}
                    {soldCount > 20 && (
                      <div className="absolute top-2 left-2">
                        <span className="bg-yellow-400 text-gray-800 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md flex items-center gap-0.5">
                          <FaStar size={10} /> Best Seller
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-3">
                    <p className="text-xs text-gray-500 truncate">
                      {product.category}
                    </p>
                    <p className="text-sm font-semibold text-gray-800 truncate mt-0.5">
                      {product.name}
                    </p>

                    {/* Price */}
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-sm font-bold text-green-600">
                        Rs. {product.price?.toLocaleString()}
                      </span>
                      {product.oldPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          Rs. {product.oldPrice?.toLocaleString()}
                        </span>
                      )}
                    </div>

                    {/* Quick View Button */}
                    <button className="w-full mt-2 py-1.5 text-xs font-medium text-green-600 border border-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all duration-200 opacity-0 group-hover:opacity-100">
                      Quick View
                    </button>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
