import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  FaSearch,
  FaStar,
  FaFilter,
  FaTimes,
  FaSort,
  FaSpinner,
} from "react-icons/fa";
import { searchProducts } from "../services/searchService";

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [sort, setSort] = useState("relevance");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: "all",
    minPrice: "",
    maxPrice: "",
  });

  useEffect(() => {
    if (query) {
      performSearch();
    }
  }, [query, sort, currentPage, filters]);

  async function performSearch() {
    try {
      setLoading(true);
      const result = await searchProducts(query, {
        ...filters,
        sort,
        page: currentPage,
        limit: 20,
      });

      setProducts(result.data || []);
      setTotal(result.total || 0);
      setTotalPages(result.totalPages || 0);
    } catch (err) {
      console.error("Search error:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({
      category: "all",
      minPrice: "",
      maxPrice: "",
    });
    setSort("relevance");
    setCurrentPage(1);
  };

  // Get ranking badge
  const getRankingBadge = (product) => {
    const score = product.matchScore || 0;
    if (score >= 0.8) return { label: "Best Match", color: "bg-emerald-500" };
    if (score >= 0.5) return { label: "Good Match", color: "bg-blue-500" };
    return { label: "Related", color: "bg-gray-500" };
  };

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <FaSpinner className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Searching for "{query}"...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Search Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-green-600">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">Search Results</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mt-2">
            Results for "<span className="text-green-600">{query}</span>"
          </h1>
          <p className="text-gray-500 text-sm mt-1">{total} products found</p>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            <FaFilter className="text-gray-500" /> Filters
            {(filters.category !== "all" ||
              filters.minPrice ||
              filters.maxPrice) && (
              <span className="w-2 h-2 bg-green-600 rounded-full"></span>
            )}
          </button>

          <div className="flex items-center gap-3">
            <FaSort className="text-gray-400" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-green-500"
            >
              <option value="relevance">Relevance</option>
              <option value="popular">Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Filter Products</h3>
              <button
                onClick={clearFilters}
                className="text-sm text-red-500 hover:text-red-600 font-medium"
              >
                Clear All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                  className="w-full p-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:border-green-500 bg-white"
                >
                  <option value="all">All Categories</option>
                  <option value="Computers">Computers</option>
                  <option value="Laptops">Laptops</option>
                  <option value="Components">Components</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Apple Devices">Apple Devices</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Min Price
                </label>
                <input
                  type="number"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  placeholder="0"
                  className="w-full p-2 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Max Price
                </label>
                <input
                  type="number"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  placeholder="100000"
                  className="w-full p-2 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* Results Grid */}
        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
            <p className="text-6xl mb-4">🔍</p>
            <p className="text-xl text-gray-500 font-medium">
              No products found
            </p>
            <p className="text-gray-400 mt-2">
              Try adjusting your search or filters
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 text-green-600 hover:text-green-700 font-semibold underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => {
                const ranking = getRankingBadge(product);
                return (
                  <Link to={`/product/${product._id}`} key={product._id}>
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 group">
                      {/* Image */}
                      <div className="relative h-48 bg-gray-100 flex items-center justify-center p-4">
                        {product.images?.[0]?.url ? (
                          <img
                            src={product.images[0].url}
                            alt={product.name}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                          />
                        ) : (
                          <span className="text-5xl text-gray-300">📦</span>
                        )}
                        <div
                          className={`absolute top-2 right-2 px-2 py-1 rounded-full text-white text-[10px] font-bold ${ranking.color}`}
                        >
                          {ranking.label}
                        </div>
                      </div>

                      {/* Info - ✅ FIXED TEXT COLORS */}
                      <div className="p-4">
                        <p className="text-xs text-gray-500">
                          {product.category || "Category"}
                        </p>
                        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 mt-1">
                          {product.name || "Product Name"}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-0.5">
                            <FaStar className="text-yellow-400 text-xs" />
                            <span className="text-sm text-gray-600">
                              {product.averageRating?.toFixed(1) || "New"}
                            </span>
                          </div>
                          {product._ranking?.totalSold > 0 && (
                            <span className="text-xs text-gray-400">
                              • {product._ranking.totalSold} sold
                            </span>
                          )}
                        </div>
                        <div className="flex items-baseline gap-2 mt-2">
                          <span className="text-lg font-bold text-green-600">
                            Rs. {product.price?.toLocaleString() || 0}
                          </span>
                          {product.oldPrice && (
                            <span className="text-xs text-gray-400 line-through">
                              Rs. {product.oldPrice?.toLocaleString()}
                            </span>
                          )}
                        </div>
                        {product.stockQty === 0 && (
                          <span className="text-xs text-red-500 font-medium">
                            Out of Stock
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Previous
                </button>
                {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                        currentPage === page
                          ? "bg-green-600 text-white"
                          : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
                {totalPages > 5 && (
                  <span className="px-4 py-2 text-gray-400">...</span>
                )}
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
