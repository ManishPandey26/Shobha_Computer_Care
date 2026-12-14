import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Heart,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Phone,
  Wrench,
  Calendar,
} from "lucide-react";
import { FaShoppingCart } from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { useCart } from "../contexts/CartContext";

// ✅ Subcategory mappings for navbar dropdowns
const NAV_DROPDOWN_ITEMS = {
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

// ✅ Separate component for nav item with dropdown
function NavItemWithDropdown({ item, isActive }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownItems = NAV_DROPDOWN_ITEMS[item.label] || [];

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link
        to={item.to}
        className={`flex items-center gap-1 text-sm font-semibold transition relative pb-1 ${
          isActive ? "text-green-600" : "text-gray-700 hover:text-green-600"
        }`}
      >
        {item.label}
        {dropdownItems.length > 0 && (
          <ChevronDown size={12} className="opacity-50" />
        )}
        {isActive && (
          <span className="absolute -bottom-3 left-0 w-full h-0.5 bg-green-600 rounded-full"></span>
        )}
      </Link>

      {dropdownItems.length > 0 && isOpen && (
        <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
          {dropdownItems.map((subItem) => (
            <Link
              key={subItem}
              to={`/products?category=${encodeURIComponent(item.label)}&subcategory=${encodeURIComponent(subItem)}`}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {subItem}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const { totalItems } = useCart(); // ✅ Get total items from cart context
  const [mobileMenu, setMobileMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const searchTimeoutRef = useRef(null);
  const headerRef = useRef(null);

  // ✅ State for dynamic categories from database
  const [categoryLinks, setCategoryLinks] = useState([
    "Computers",
    "Laptops",
    "Components",
    "Accessories",
    "Gaming",
    "Apple Devices",
    "New Arrivals",
  ]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Get active category from URL for highlighting
  const searchParams = new URLSearchParams(useLocation().search);
  const activeCategory = searchParams.get("category") || "";

  // ✅ Fetch categories from database
  useEffect(() => {
    async function fetchCategories() {
      try {
        setLoadingCategories(true);
        const res = await fetch("/api/categories");
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();

        const categoryNames = data.map((cat) => cat.name);
        if (categoryNames.length > 0) {
          setCategoryLinks(categoryNames);
        }
      } catch (err) {
        console.error("Failed to fetch categories for navbar:", err);
      } finally {
        setLoadingCategories(false);
      }
    }
    fetchCategories();
  }, []);

  // ✅ Build nav links with correct query params
  const navLinks = categoryLinks.map((label) => ({
    label,
    to: `/products?category=${encodeURIComponent(label)}`,
    active: pathname === "/products" && activeCategory === label,
  }));

  // Check if Services is active
  const isServicesActive = pathname === "/services";
  const isBookingsActive = pathname === "/my-bookings";

  // Optimized scroll handler
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY > 10;
          if (isScrolled !== scrolled) {
            setIsScrolled(scrolled);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isScrolled]);

  // Handle search submit
  // const handleSearch = (e) => {
  //   e.preventDefault();
  //   if (query.trim()) {
  //     navigate(`/products?q=${encodeURIComponent(query.trim())}`);
  //     setQuery("");
  //     setMobileMenu(false);
  //   }
  // };

  // Update the handleSearch function
  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
      setMobileMenu(false);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      if (value.trim()) {
        console.log("Search for:", value);
      }
    }, 300);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-white shadow-md"
    >
      {/* TOP BAR */}
      <div
        className={`bg-gradient-to-r from-green-700 to-green-600 text-white text-xs md:text-sm overflow-hidden transition-all duration-300 ${
          isScrolled ? "h-0" : "h-auto py-2.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between flex-wrap gap-2">
          <span className="font-semibold mx-auto md:mx-0">
            🔥 Shobha Computer Care - MEGA SALE! Huge Laptop Discounts | Cash
            Discount + Free Accessories
          </span>
          <span className="hidden md:inline-flex items-center gap-1">
            📍 Visit us at Vardhman Plaza, Rajouri Garden, New Delhi | Call:
            9810895389
          </span>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* TOP SECTION */}
          <div className="flex items-center justify-between gap-6 py-4">
            {/* LOGO */}
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-600 to-green-500 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl">SCC</span>
              </div>
              <div>
                <h1 className="text-2xl font-black text-gray-900 tracking-tight">
                  Shobha Computer <span className="text-green-600">Care</span>
                </h1>
                <p className="text-xs text-gray-500 -mt-1">
                  IT Products & Services
                </p>
              </div>
            </Link>

            {/* SEARCH BAR */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-2xl"
            >
              <div className="flex items-center w-full bg-white border border-gray-300 rounded-full overflow-hidden focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100 transition-all">
                <div className="bg-gray-50 px-4 py-3 border-r border-gray-300 shrink-0">
                  <select className="bg-transparent text-sm text-gray-700 outline-none cursor-pointer">
                    <option>All</option>
                    {!loadingCategories &&
                      categoryLinks.map((cat) => (
                        <option key={cat}>{cat}</option>
                      ))}
                  </select>
                </div>
                <input
                  type="text"
                  value={query}
                  onChange={handleSearchChange}
                  placeholder="Search for computers, laptops, components..."
                  className="flex-1 px-4 py-3 outline-none text-sm text-gray-900 placeholder:text-gray-400 w-full min-w-0 bg-white"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 px-6 py-3 text-white transition-colors shrink-0"
                >
                  <Search size={20} />
                </button>
              </div>
            </form>

            {/* RIGHT ICONS - Services before Contact, My Bookings after Cart */}
            <div className="flex items-center gap-4 md:gap-6 shrink-0">
              {/* ✅ Services Link */}
              <Link
                to="/services"
                className={`hidden md:flex items-center gap-1.5 transition text-sm font-medium ${
                  isServicesActive
                    ? "text-green-600"
                    : "text-gray-700 hover:text-green-600"
                }`}
              >
                <Wrench
                  size={14}
                  className={
                    isServicesActive ? "text-green-600" : "text-green-600"
                  }
                />
                Services
              </Link>

              <Link
                to="/contact"
                className="hidden md:flex items-center gap-1.5 text-gray-700 hover:text-green-600 transition text-sm font-medium"
              >
                <Phone size={14} className="text-green-600" />
                Contact
              </Link>

              {/* <Link
                to="/wishlist"
                className="hidden sm:flex flex-col items-center text-gray-700 hover:text-green-600 transition"
              >
                <Heart size={20} />
                <span className="text-[10px] font-medium mt-0.5">Wishlist</span>
              </Link> */}

              {user ? (
                <button
                  onClick={() => {
                    logout();
                    navigate("/login");
                    addToast({
                      type: "success",
                      text: "Logged out successfully",
                    });
                  }}
                  className="hidden sm:flex items-center text-gray-700 hover:text-green-600 transition px-2 py-1 rounded"
                  aria-label="Logout"
                >
                  <LogOut size={20} />
                  <span className="ml-2 text-sm font-medium">Logout</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  className="hidden sm:flex flex-col items-center text-gray-700 hover:text-green-600 transition"
                >
                  <User size={20} />
                  <span className="text-[10px] font-medium mt-0.5">Login</span>
                </Link>
              )}

              {/* ✅ Updated Cart Icon with totalItems from context */}
              <Link
                to="/cart"
                className="relative flex flex-col items-center text-gray-700 hover:text-green-600 transition"
              >
                <div className="relative">
                  <FaShoppingCart size={22} />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-green-600 text-white text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold">
                      {totalItems}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-medium mt-0.5 hidden sm:block">
                  Cart
                </span>
              </Link>

              {/* ✅ My Bookings Link - Only visible when user is logged in */}
              {user && (
                <Link
                  to="/my-bookings"
                  className={`hidden sm:flex flex-col items-center transition ${
                    isBookingsActive
                      ? "text-green-600"
                      : "text-gray-700 hover:text-green-600"
                  }`}
                >
                  <Calendar size={20} />
                  <span className="text-[10px] font-medium mt-0.5">
                    Bookings
                  </span>
                </Link>
              )}

              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                className="md:hidden p-2 text-gray-700 hover:text-green-600 transition-colors"
              >
                {mobileMenu ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* NAVIGATION LINKS - Categories only */}
          <div className="hidden md:flex items-center justify-center gap-6 py-3 border-t border-gray-100">
            {loadingCategories ? (
              <div className="flex items-center gap-6">
                {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <div
                    key={i}
                    className="h-5 w-20 bg-gray-200 rounded animate-pulse"
                  ></div>
                ))}
              </div>
            ) : (
              navLinks.map((item) => (
                <NavItemWithDropdown
                  key={item.to}
                  item={item}
                  isActive={item.active}
                />
              ))
            )}
          </div>

          {/* MOBILE MENU */}
          {mobileMenu && (
            <div className="md:hidden border-t border-gray-100 py-4 bg-white">
              <form
                onSubmit={handleSearch}
                className="flex items-center border border-gray-300 rounded-full overflow-hidden mb-4"
              >
                <input
                  type="text"
                  value={query}
                  onChange={handleSearchChange}
                  placeholder="Search products..."
                  className="flex-1 px-4 py-2.5 outline-none text-sm text-gray-900 placeholder:text-gray-400 bg-white"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-green-600 text-white hover:bg-green-700 transition-colors"
                >
                  <Search size={18} />
                </button>
              </form>
              <div className="flex flex-col gap-1">
                {!loadingCategories &&
                  navLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenu(false)}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                        item.active
                          ? "bg-green-50 text-green-600"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                <div className="border-t border-gray-100 my-2 pt-2">
                  {/* ✅ Services in mobile menu */}
                  <Link
                    to="/services"
                    onClick={() => setMobileMenu(false)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition block ${
                      isServicesActive
                        ? "bg-green-50 text-green-600"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Wrench size={16} className="text-green-600" />
                      Services
                    </span>
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenu(false)}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 block"
                  >
                    <span className="flex items-center gap-2">
                      <Phone size={16} className="text-green-600" />
                      Contact
                    </span>
                  </Link>
                  {/* ✅ My Bookings in mobile menu */}
                  {user && (
                    <Link
                      to="/my-bookings"
                      onClick={() => setMobileMenu(false)}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium transition block ${
                        isBookingsActive
                          ? "bg-green-50 text-green-600"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Calendar size={16} className="text-green-600" />
                        My Bookings
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
