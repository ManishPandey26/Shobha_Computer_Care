import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion, useInView, AnimatePresence } from "framer-motion";
import PopularProducts from "../components/PopularProducts";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap";

/* ── IMAGE SLIDER DATA ───────────────────────────────────────────────────── */
const SLIDER_IMAGES = [
  {
    url: "https://res.cloudinary.com/manishbhai/image/upload/v1784400565/Laptop_hcpbkp.png",
    alt: "Gaming Laptops for Sale",
    title: "Premium Gaming Laptops",
    subtitle: "Up to 30% Off on Latest Models",
  },
  {
    url: "https://res.cloudinary.com/manishbhai/image/upload/v1784400565/DesktopSetup_xjrx5i.png",
    alt: "Desktop PC Setup for Gaming and Work",
    title: "High-Performance Desktops",
    subtitle: "Build Your Dream PC Setup",
  },
  {
    url: "https://res.cloudinary.com/manishbhai/image/upload/v1784400562/Accessories_czl55d.png",
    alt: "Tech Accessories for Laptops and Computers",
    title: "Complete IT Solutions",
    subtitle: "Under One Roof",
  },
];

/* ── DATA ──────────────────────────────────────────────────────────────────── */
const PRICE_RANGES = [
  { label: "Under NPR 50,000", min: 0, max: 50000 },
  { label: "NPR 50,000 – 1L", min: 50000, max: 100000 },
  { label: "NPR 1L – 2L", min: 100000, max: 200000 },
  { label: "NPR 2L – 3L", min: 200000, max: 300000 },
  { label: "NPR 3L+", min: 300000, max: Infinity },
];

const STATS = [
  { n: "25+", label: "Happy Customers" },
  { n: "48+", label: "Products" },
  { n: "24/7", label: "Support" },
];

const SHOP_CATEGORIES = [
  { name: "Computers", count: "8 items", icon: "🖥️", bg: "bg-blue-50" },
  { name: "Laptops", count: "10 items", icon: "💻", bg: "bg-green-50" },
  { name: "Components", count: "6 items", icon: "⚙️", bg: "bg-purple-50" },
  { name: "Accessories", count: "9 items", icon: "🎧", bg: "bg-orange-50" },
  { name: "Gaming", count: "6 items", icon: "🎮", bg: "bg-red-50" },
  { name: "Apple Devices", count: "5 items", icon: "🍎", bg: "bg-gray-100" },
];

const TRUSTED_BRANDS = [
  "acer",
  "Apacer",
  "BenQ",
  "alhua",
  "GIGABYTE",
  "HIKVISION",
  "Lenovo",
  "Tiandy",
];

/* ── IMAGE SLIDER COMPONENT ──────────────────────────────────────────────── */
function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + SLIDER_IMAGES.length) % SLIDER_IMAGES.length,
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDER_IMAGES.length);
  };

  return (
    <div className="relative h-[500px] md:h-[550px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <img
            src={SLIDER_IMAGES[currentIndex].url}
            alt={SLIDER_IMAGES[currentIndex].alt}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 w-full">
              <div className="max-w-2xl text-white">
                <motion.h2
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-5xl md:text-7xl font-black mb-4"
                >
                  {SLIDER_IMAGES[currentIndex].title}
                </motion.h2>
                <motion.p
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-xl md:text-2xl mb-6"
                >
                  {SLIDER_IMAGES[currentIndex].subtitle}
                </motion.p>
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex gap-4"
                >
                  <Link to="/products">
                    <button className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-bold transition-all transform hover:scale-105">
                      Shop Now →
                    </button>
                  </Link>
                  <Link to="/contact">
                    <button className="border-2 border-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-lg font-bold transition-all">
                      Learn More
                    </button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all"
      >
        <FaChevronLeft className="text-white text-xl" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full transition-all"
      >
        <FaChevronRight className="text-white text-xl" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDER_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all ${
              currentIndex === index ? "w-8 bg-green-500" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/* ── HELPERS ────────────────────────────────────────────────────────────────── */
function InView({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const vis = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={vis ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.25, 1, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}

function BadgeChip({ text }) {
  const map = {
    SALE: "bg-red-500 text-white",
    NEW: "bg-emerald-500 text-white",
    HOT: "bg-orange-500 text-white",
    DEAL: "bg-blue-600 text-white",
  };
  return (
    <span
      className={`text-[9px] font-black tracking-wider px-2 py-0.5 rounded-sm uppercase ${map[text] || "bg-gray-400 text-white"}`}
    >
      {text}
    </span>
  );
}

// ✅ UPDATED ProductCard - Fixed to handle specs safely
function ProductCard({ p, delay = 0 }) {
  const [hov, setHov] = useState(false);

  // ✅ Safely extract product data
  const productName = p?.name || "Unnamed Product";
  const productPrice = p?.price || 0;
  const productOldPrice = p?.oldPrice || null;
  const productBadge = p?.badge || null;
  const productStock = p?.stockQty || 0;
  const productImages = p?.images || [];
  const productId = p?._id || null;

  // ✅ Get specs safely - only if it's a string
  let specsDisplay = "";
  if (p?.specs) {
    if (typeof p.specs === "string") {
      specsDisplay = p.specs;
    } else if (typeof p.specs === "object" && !Array.isArray(p.specs)) {
      // If specs is an object, show the first value or a default
      const firstKey = Object.keys(p.specs)[0];
      specsDisplay = firstKey ? `${firstKey}: ${p.specs[firstKey]}` : "";
    }
  }

  return (
    <InView delay={delay}>
      <motion.div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        className="group flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden relative h-full hover:shadow-xl transition-all duration-300"
        style={{ transform: hov ? "translateY(-4px)" : "translateY(0)" }}
      >
        {productBadge && (
          <div className="absolute top-3 left-3 z-10">
            <BadgeChip text={productBadge} />
          </div>
        )}

        <div
          className="relative bg-gradient-to-br from-gray-50 to-white border-b border-gray-100 flex items-center justify-center overflow-hidden"
          style={{ height: "200px" }}
        >
          <div className="w-full h-full flex items-center justify-center">
            {productImages.length > 0 && productImages[0]?.url ? (
              <img
                src={productImages[0].url}
                alt={productName}
                className="w-full h-full object-contain p-4"
              />
            ) : (
              <span className="text-7xl filter drop-shadow-md">💻</span>
            )}
          </div>

          <AnimatePresence>
            {hov && productId && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute inset-0 bg-black/50 flex items-center justify-center gap-2"
              >
                <Link to={`/product/${productId}`}>
                  <button className="bg-white text-gray-800 px-4 py-2 rounded-lg text-xs font-semibold hover:bg-green-500 hover:text-white transition-all">
                    Quick View
                  </button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-col flex-1 p-4">
          <p className="text-sm font-semibold text-gray-800 mb-2 line-clamp-2">
            {productName}
          </p>
          {specsDisplay && (
            <p className="text-xs text-gray-500 mb-3 line-clamp-1">
              {specsDisplay}
            </p>
          )}

          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-bold text-green-600 text-lg">
              NPR {productPrice?.toLocaleString() || 0}
            </span>
            {productOldPrice && (
              <span className="text-xs text-gray-400 line-through">
                NPR {productOldPrice.toLocaleString()}
              </span>
            )}
          </div>

          {productId ? (
            <Link to={`/product/${productId}`}>
              <button
                className={`w-full py-2.5 text-xs font-bold rounded-lg transition-all duration-200 ${
                  productStock > 0
                    ? "bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
                disabled={productStock <= 0}
              >
                {productStock > 0 ? "View Details →" : "Out of Stock"}
              </button>
            </Link>
          ) : (
            <button className="w-full py-2.5 text-xs font-bold rounded-lg bg-gray-100 text-gray-400 cursor-not-allowed">
              View Details →
            </button>
          )}
        </div>
      </motion.div>
    </InView>
  );
}

export default function Home() {
  const [priceFilter, setPriceFilter] = useState(null);
  const [sortMode, setSortMode] = useState("default");
  const [stockOnly, setStockOnly] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        setLoading(true);
        const res = await fetch("/api/products?limit=12");
        const data = await res.json();
        if (!mounted) return;
        // ✅ Sanitize products to prevent rendering issues
        const productsData = data?.items || [];
        const sanitizedProducts = productsData.map((product) => ({
          ...product,
          // Ensure specs is safe - if it's an object, keep it as is for later use
          specs:
            product.specs && typeof product.specs === "object"
              ? product.specs
              : product.specs || null,
        }));
        setProducts(sanitizedProducts);
      } catch (err) {
        console.error("Failed to fetch products", err);
        setProducts([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, []);

  let filtered = products;
  if (priceFilter !== null) {
    const r = PRICE_RANGES[priceFilter];
    filtered = filtered.filter((p) => p.price >= r.min && p.price < r.max);
  }
  if (stockOnly) filtered = filtered.filter((p) => p.stockQty > 0);
  if (sortMode === "price-asc")
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortMode === "price-desc")
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortMode === "name")
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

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
    <>
      <style>{`@import url('${FONT_URL}');`}</style>

      <main
        className="bg-gray-50 text-gray-800 min-h-screen"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* HERO SLIDER */}
        <HeroSlider />

        {/* STATS STRIP */}
        <div className="bg-white shadow-lg -mt-8 mx-4 rounded-xl max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-3 divide-x divide-gray-200 py-6">
            {STATS.map((s, i) => (
              <InView key={s.label} delay={i * 0.1} className="text-center">
                <p className="text-3xl font-black text-green-600">{s.n}</p>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-1">
                  {s.label}
                </p>
              </InView>
            ))}
          </div>
        </div>

        {/* SHOP BY CATEGORY */}
        <section className="py-16 px-4 max-w-7xl mx-auto">
          <InView className="text-center mb-12">
            <p className="text-green-600 font-bold text-sm uppercase tracking-wide mb-2">
              Shop by Category
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800">
              Find exactly what you need for your perfect setup
            </h2>
          </InView>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SHOP_CATEGORIES.map((cat, i) => (
              <InView key={cat.name} delay={i * 0.05}>
                <Link to={`/products?category=${encodeURIComponent(cat.name)}`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className={`${cat.bg} rounded-xl p-6 text-center cursor-pointer hover:shadow-lg transition-all`}
                  >
                    <span className="text-4xl mb-3 block">{cat.icon}</span>
                    <h3 className="font-bold text-gray-800">{cat.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{cat.count}</p>
                  </motion.div>
                </Link>
              </InView>
            ))}
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4">
          {/* Trending Products */}
          {/* <PopularProducts
            limit={6}
            title="🔥 Trending Products"
            type="trending"
          /> */}

          {/* Best Sellers */}
          <PopularProducts limit={6} title="Best Sellers" type="best-sellers" />

          {/* Popular Products (Last 30 days) */}
          {/* <PopularProducts
            limit={6}
            title="⭐ Popular This Month"
            type="popular"
            timeFrame={30}
          /> */}
        </div>

        {/* TRUSTED BRANDS */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto text-center">
            <InView>
              <p className="text-green-600 font-bold text-sm uppercase tracking-wide mb-2">
                Trusted Brands
              </p>
              <h2 className="text-3xl font-black text-gray-800 mb-8">
                We partner with the world's leading technology brands
              </h2>
            </InView>
            <div className="flex flex-wrap justify-center gap-8 items-center">
              {TRUSTED_BRANDS.map((brand, i) => (
                <InView key={brand} delay={i * 0.03}>
                  <div className="text-gray-500 font-semibold text-lg hover:text-green-600 transition-colors cursor-pointer">
                    {brand}
                  </div>
                </InView>
              ))}
            </div>
          </div>
        </section>

        {/* MAIN PRODUCTS SECTION */}
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
            {/* SIDEBAR - Price filter only */}
            <aside className="space-y-6">
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-gray-800">Filter by Price</h3>
                  {priceFilter !== null && (
                    <button
                      onClick={() => setPriceFilter(null)}
                      className="text-xs text-green-600 hover:text-green-700"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  {PRICE_RANGES.map((r, i) => (
                    <button
                      key={r.label}
                      onClick={() =>
                        setPriceFilter(priceFilter === i ? null : i)
                      }
                      className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-all ${
                        priceFilter === i
                          ? "bg-green-50 text-green-600 font-semibold"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <h3 className="font-bold text-gray-800 mb-3">Availability</h3>
                <button
                  onClick={() => setStockOnly((v) => !v)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all ${
                    stockOnly
                      ? "bg-green-50 text-green-600 font-semibold"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center ${stockOnly ? "bg-green-600 border-green-600" : "border-gray-300"}`}
                  >
                    {stockOnly && <span className="text-white text-xs">✓</span>}
                  </div>
                  In Stock Only
                </button>
              </div>

              <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-5 text-white text-center">
                <h3 className="font-bold text-lg mb-2">Need Help?</h3>
                <p className="text-sm opacity-95 mb-4">
                  Talk to our tech team before buying
                </p>
                <a
                  href="https://wa.me/919810895389"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                >
                  <FaWhatsapp className="text-lg" /> Chat on WhatsApp
                </a>
              </div>
            </aside>

            {/* PRODUCTS GRID */}
            <div>
              <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-black text-gray-800">
                    All Products
                    <span className="ml-2 text-sm font-normal text-gray-500">
                      ({filtered.length} items)
                    </span>
                  </h2>
                </div>
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value)}
                  className="text-sm border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
                >
                  <option value="default">Sort By: Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name A–Z</option>
                </select>
              </div>

              {filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map((p, i) => (
                    <ProductCard key={p._id || i} p={p} delay={i * 0.05} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
                  <p className="text-6xl mb-4">📭</p>
                  <p className="text-gray-500 font-semibold">
                    No products match your filters.
                  </p>
                  <button
                    onClick={() => {
                      setPriceFilter(null);
                      setStockOnly(false);
                    }}
                    className="mt-4 text-green-600 hover:text-green-700 font-semibold underline"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* OUR IMPACT SECTION */}
        <section className="py-16 px-4 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto text-center">
            <InView>
              <p className="text-green-600 font-bold text-sm uppercase tracking-wide mb-2">
                Our Impact
              </p>
              <h2 className="text-3xl font-black text-gray-800 mb-12">
                Numbers that show our commitment towards our users
              </h2>
            </InView>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { n: "25+", label: "Citizens Served" },
                { n: "3+", label: "Years of Service" },
                { n: "95%", label: "Satisfaction Rate" },
                { n: "24/7", label: "Support Available" },
              ].map((item, i) => (
                <InView key={item.label} delay={i * 0.1}>
                  <div className="text-center">
                    <p className="text-4xl font-black text-green-600 mb-2">
                      {item.n}
                    </p>
                    <p className="text-sm text-gray-500 font-medium">
                      {item.label}
                    </p>
                  </div>
                </InView>
              ))}
            </div>
          </div>
        </section>

        {/* FOOTER CTA */}
        <section className="bg-gray-900 text-white py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Ready to upgrade your tech?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Visit our store in Butwal or contact us for expert advice
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/products">
                <button className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-bold transition-all">
                  Shop Now
                </button>
              </Link>
              <Link to="/contact">
                <button className="border border-gray-600 hover:border-green-600 px-8 py-3 rounded-lg font-bold transition-all">
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* FLOATING WHATSAPP */}
        <motion.a
          href="https://wa.me/919810895389"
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
      </main>
    </>
  );
}
