import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { FaChevronDown, FaChevronRight, FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

// ✅ Subcategory mappings (same as backend)
const SUBCATEGORIES_BY_CATEGORY = {
  Computers: [
    "Desktop",
    "All-in-One",
    "Workstation",
    "Mini PC",
    "Gaming Desktop",
  ],
  Laptops: [
    "Gaming Laptop",
    "2-in-1 Convertible Laptop",
    "Traditional Light Weight",
    "Business Laptop",
    "Ultrabook",
  ],
  Components: [
    "CPU",
    "GPU",
    "RAM",
    "Motherboard",
    "Storage/SSD",
    "PSU",
    "Cooling Fan",
    "Cabinet",
  ],
  Accessories: [
    "Mouse",
    "Keyboard",
    "Laptop Cooler",
    "Webcam",
    "Gaming Controller",
    "Speaker",
    "Cooling Pad",
    "Microphone",
    "Monitor",
    "Light",
    "Hard Drive Enclosure",
    "Headphone",
    "USB Hub",
  ],
  Gaming: [
    "Gaming Mouse",
    "Gaming Keyboard",
    "Gaming Chair",
    "Gaming Monitor",
    "Gaming Headset",
    "Gaming Controller",
  ],
  "Apple Devices": [
    "iPhone",
    "iPad",
    "MacBook",
    "Apple Watch",
    "AirPods",
    "Mac Accessories",
  ],
  "New Arrivals": [
    "New Laptops",
    "New Components",
    "New Accessories",
    "New Gaming Gear",
    "New Apple Products",
  ],
};

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "";
  const selectedSubcategory = searchParams.get("subcategory") || "";
  const searchQuery = searchParams.get("q") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  // Filter states
  const [selectedSubcategories, setSelectedSubcategories] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 300000 });
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showAllBrands, setShowAllBrands] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  // ✅ Fetch categories only once on mount
  useEffect(() => {
    async function fetchCategories() {
      try {
        console.log("🔍 Fetching categories...");
        const res = await fetch("/api/categories");
        console.log("📡 Categories response status:", res.status);

        if (!res.ok) {
          const errorText = await res.text();
          console.error("❌ Categories error response:", errorText);
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        console.log("📦 Categories received:", data.length);
        setCategories(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    }
    fetchCategories();
  }, []);

  // ✅ Fetch products based on URL params only (not all filter states)
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        let url = `/api/products?limit=100`;

        if (selectedCategory) {
          url += `&category=${encodeURIComponent(selectedCategory)}`;
        }

        if (selectedSubcategory) {
          url += `&subcategory=${encodeURIComponent(selectedSubcategory)}`;
        }

        if (searchQuery) {
          url += `&q=${encodeURIComponent(searchQuery)}`;
        }

        console.log("🔍 Fetching from:", url);

        const res = await fetch(url);
        console.log("📡 Response status:", res.status);

        if (!res.ok) {
          const errorText = await res.text();
          console.error("❌ Error response:", errorText);
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        console.log("📦 Products received:", data.items?.length);
        console.log("📦 Full response:", data);

        const allProducts = data.items || [];

        // Extract unique brands from products
        const uniqueBrands = [
          ...new Set(allProducts.map((p) => p.brand).filter(Boolean)),
        ];
        setBrands(uniqueBrands);
        console.log("🏷️ Brands found:", uniqueBrands);

        setProducts(allProducts);
      } catch (err) {
        console.error("❌ Error fetching products:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [selectedCategory, selectedSubcategory, searchQuery]);

  // ✅ Apply filters to products (client-side)
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    console.log("🔍 Filtering products. Total:", products.length);

    // Apply subcategory filter
    if (selectedSubcategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedSubcategories.includes(p.subcategory),
      );
      console.log("📂 After subcategory filter:", filtered.length);
    }

    // Apply price filter
    filtered = filtered.filter(
      (p) => p.price >= priceRange.min && p.price <= priceRange.max,
    );
    console.log("💰 After price filter:", filtered.length);

    // Apply brand filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((p) => selectedBrands.includes(p.brand));
      console.log("🏷️ After brand filter:", filtered.length);
    }

    // Apply stock filter
    if (inStockOnly) {
      filtered = filtered.filter((p) => p.stockQty > 0);
      console.log("📦 After stock filter:", filtered.length);
    }

    return filtered;
  }, [
    products,
    selectedSubcategories,
    priceRange,
    selectedBrands,
    inStockOnly,
  ]);

  // Paginated products
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * productsPerPage;
    return filteredProducts.slice(start, start + productsPerPage);
  }, [filteredProducts, currentPage, productsPerPage]);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // Get available subcategories for current category
  const availableSubcategories = useMemo(() => {
    if (!selectedCategory) return [];
    return SUBCATEGORIES_BY_CATEGORY[selectedCategory] || [];
  }, [selectedCategory]);

  // Handle price range change
  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    setPriceRange({ ...priceRange, max: value });
    setCurrentPage(1);
  };

  // Handle subcategory toggle
  const toggleSubcategory = (subcat) => {
    setSelectedSubcategories((prev) =>
      prev.includes(subcat)
        ? prev.filter((s) => s !== subcat)
        : [...prev, subcat],
    );
    setCurrentPage(1);
  };

  // Handle brand toggle
  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
    setCurrentPage(1);
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedSubcategories([]);
    setPriceRange({ min: 0, max: 300000 });
    setSelectedBrands([]);
    setInStockOnly(false);
    setCurrentPage(1);
  };

  const pageTitle = searchQuery
    ? `Search: "${searchQuery}"`
    : selectedCategory || "All Products";

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      {/* <div className="bg-gradient-to-r from-green-700 to-green-600 text-white text-xs md:text-sm py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
          <span className="font-semibold mx-auto md:mx-0">
            🔥 Shobha Computer Care-Butwal MEGA DASHAIN SALE! Huge Laptop Discounts |
            Cash Discount + Free Accessories
          </span>
          <span className="hidden md:inline-flex items-center gap-1">
            📍 Visit us at Finance Chowk, Butwal | Call: 9864400400
          </span>
        </div>
      </div> */}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* LEFT SIDEBAR - FILTERS */}
          <aside className="w-72 shrink-0 hidden md:block">
            <div className="bg-white rounded-lg border border-gray-200 p-5 sticky top-24">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Filters</h2>

              {/* Subcategories Section */}
              {availableSubcategories.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-1">
                    {selectedCategory}{" "}
                    <FaChevronDown size={12} className="text-gray-400" />
                  </h3>
                  <div className="space-y-2 ml-2">
                    {availableSubcategories.map((subcat) => (
                      <label
                        key={subcat}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedSubcategories.includes(subcat)}
                          onChange={() => toggleSubcategory(subcat)}
                          className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-600">{subcat}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Range Section */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">
                  Price Range
                </h3>
                <div className="px-1">
                  <input
                    type="range"
                    min="0"
                    max="300000"
                    step="10000"
                    value={priceRange.max}
                    onChange={handlePriceChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                  />
                  <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span>Rs. 0</span>
                    <span>Rs. {priceRange.max.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Brands Section */}
              {brands.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-2">Brands</h3>
                  <div className="space-y-2">
                    {(showAllBrands ? brands : brands.slice(0, 5)).map(
                      (brand) => (
                        <label
                          key={brand}
                          className="flex items-center justify-between cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={selectedBrands.includes(brand)}
                              onChange={() => toggleBrand(brand)}
                              className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                            />
                            <span className="text-sm text-gray-600">
                              {brand}
                            </span>
                          </div>
                          <span className="text-xs text-gray-400">
                            ({products.filter((p) => p.brand === brand).length})
                          </span>
                        </label>
                      ),
                    )}
                  </div>
                  {brands.length > 5 && (
                    <button
                      onClick={() => setShowAllBrands(!showAllBrands)}
                      className="text-xs text-green-600 hover:text-green-700 mt-2 font-medium"
                    >
                      {showAllBrands
                        ? "Show less"
                        : `+${brands.length - 5} more`}
                    </button>
                  )}
                </div>
              )}

              {/* In Stock Filter */}
              <div className="mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    In Stock
                  </span>
                </label>
              </div>

              {/* Clear Filters Button */}
              <button
                onClick={clearFilters}
                className="w-full py-2 text-center text-sm text-green-600 border border-green-600 rounded-lg hover:bg-green-50 transition-all font-medium"
              >
                Clear Filters
              </button>
            </div>
          </aside>

          {/* RIGHT SIDE - PRODUCTS */}
          <div className="flex-1">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                <Link to="/" className="hover:text-green-600">
                  Home
                </Link>
                <span>/</span>
                <span className="text-gray-800 font-medium">{pageTitle}</span>
              </div>
              <div className="flex justify-between items-center flex-wrap gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">
                    {pageTitle}
                  </h1>
                  <p className="text-sm text-gray-500 mt-1">
                    Showing {filteredProducts.length} products
                  </p>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {paginatedProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
                <p className="text-6xl mb-4">🔍</p>
                <p className="text-xl text-gray-500 font-medium">
                  No products found
                </p>
                <p className="text-gray-400 mt-2">Try adjusting your filters</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 text-green-600 hover:text-green-700 font-semibold underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {paginatedProducts.map((product, index) => (
                    <ProductCard
                      key={product._id}
                      product={product}
                      index={index}
                    />
                  ))}
                </div>

                {/* ✅ FIXED: Pagination with visible numbers */}
                {totalPages > 1 && (
                  <div className="flex justify-center gap-2 mt-8">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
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
                              : "border border-gray-300 text-gray-700 bg-white hover:bg-gray-50"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                    {totalPages > 5 && (
                      <span className="px-4 py-2 text-gray-500 bg-white rounded-lg border border-gray-300">
                        ...
                      </span>
                    )}
                    <button
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <motion.a
        href="https://wa.me/9864400400"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 0px rgba(34,197,94,0)",
            "0 0 22px rgba(34,197,94,0.6)",
            "0 0 0px rgba(34,197,94,0)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-xl hover:bg-green-600 transition-all"
      >
        <FaWhatsapp className="text-white text-2xl" />
      </motion.a>
    </div>
  );
}

// Product Card Component
function ProductCard({ product, index }) {
  // Determine breadcrumb path based on product category and subcategory
  const getBreadcrumb = () => {
    if (product.subcategory) {
      return `${product.category} > ${product.subcategory}`;
    }
    if (product.category === "Laptops") {
      if (
        product.tags?.includes("gaming") ||
        product.name?.toLowerCase().includes("gaming")
      ) {
        return "Laptops > Gaming Laptop";
      }
      if (
        product.tags?.includes("2-in-1") ||
        product.name?.toLowerCase().includes("2-in-1")
      ) {
        return "Laptops > 2-in-1 Convertible Laptop";
      }
      return "Laptops > Traditional Light Weight";
    }
    return product.category || "Products";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-300 group"
    >
      {/* Breadcrumb */}
      <div className="px-4 pt-3 pb-1">
        <p className="text-[11px] text-gray-400">{getBreadcrumb()}</p>
      </div>

      {/* Product Image */}
      <div className="relative h-48 bg-gray-50 flex items-center justify-center overflow-hidden">
        {product.images?.[0]?.url ? (
          <img
            src={product.images[0].url}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-6xl">
            💻
          </div>
        )}

        {/* Stock Badge */}
        {product.stockQty > 0 && (
          <div className="absolute top-3 right-3">
            <span className="bg-green-100 text-green-700 text-[10px] font-semibold px-2 py-1 rounded-full">
              In Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 min-h-[40px]">
          {product.name}
        </h3>

        {/* Price */}
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-xl font-bold text-green-600">
            Rs. {product.price?.toLocaleString()}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">
              Rs. {product.oldPrice?.toLocaleString()}
            </span>
          )}
        </div>

        {/* View Details Button */}
        <Link to={`/product/${product._id}`}>
          <button className="w-full mt-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-all duration-200">
            View Details
          </button>
        </Link>
      </div>
    </motion.div>
  );
}
