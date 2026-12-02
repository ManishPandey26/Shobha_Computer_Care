import React, { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FaWhatsapp,
  FaHeart,
  FaShare,
  FaShippingFast,
  FaShieldAlt,
  FaCheckCircle,
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
  FaUser,
  FaThumbsUp,
  FaThumbsDown,
  FaReply,
  FaTrash,
  FaCheck,
  FaTimes,
  FaClock,
  FaPen,
  FaImage,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { useCart } from "../contexts/CartContext"; // ✅ ADD THIS IMPORT
import PopularProducts from "../components/PopularProducts";
import FrequentlyBoughtTogether from "../components/FrequentlyBoughtTogether";
export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const { addToast } = useToast();
  const { addItem } = useCart(); // ✅ ADD THIS

  // ✅ Debug: Log user and token
  console.log("🔐 User from Auth:", user);
  console.log("🔑 Token from Auth:", token);

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("specifications");

  // Review states
  const [reviews, setReviews] = useState([]);
  const [reviewStats, setReviewStats] = useState({
    averageRating: 0,
    totalReviews: 0,
    ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  });
  const [reviewLoading, setReviewLoading] = useState(true);
  const [reviewSort, setReviewSort] = useState("recent");
  const [reviewPage, setReviewPage] = useState(1);
  const [totalReviews, setTotalReviews] = useState(0);

  // Write review states
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewImages, setReviewImages] = useState([]);
  const [submittingReview, setSubmittingReview] = useState(false);

  // Reply states
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [submittingReply, setSubmittingReply] = useState(false);

  // Like states
  const [likingReview, setLikingReview] = useState(null);

  const fileInputRef = useRef(null);

  // Fetch product and reviews
  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product) {
      fetchReviews();
      fetchReviewStats();
    }
  }, [product, reviewSort, reviewPage]);

  async function fetchProduct() {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(`/api/products/${id}`);
      if (!res.ok) throw new Error("Product not found");
      const data = await res.json();
      setProduct(data);

      if (data.category) {
        const similarRes = await fetch(
          `/api/products?category=${encodeURIComponent(data.category)}&limit=6`,
        );
        const similarData = await similarRes.json();
        const filtered = (similarData.items || []).filter((p) => p._id !== id);
        setSimilarProducts(filtered.slice(0, 4));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function fetchReviews() {
    try {
      setReviewLoading(true);
      const res = await fetch(
        `/api/reviews/product/${id}?sort=${reviewSort}&page=${reviewPage}&limit=10`,
      );
      if (!res.ok) throw new Error("Failed to fetch reviews");
      const data = await res.json();
      setReviews(data.reviews || []);
      setTotalReviews(data.total || 0);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    } finally {
      setReviewLoading(false);
    }
  }

  async function fetchReviewStats() {
    try {
      const res = await fetch(`/api/reviews/product/${id}/stats`);
      if (!res.ok) throw new Error("Failed to fetch review stats");
      const data = await res.json();
      setReviewStats(data);
    } catch (err) {
      console.error("Error fetching review stats:", err);
    }
  }

  // ✅ Add to Cart Handler
  const handleAddToCart = () => {
    addItem(
      {
        _id: product._id,
        name: product.name,
        price: product.price,
        images: product.images,
        brand: product.brand,
        category: product.category,
      },
      quantity,
    );
    addToast({ type: "success", text: `${product.name} added to cart!` });
  };

  // ✅ Submit review - FIXED
  const handleSubmitReview = async (e) => {
    e.preventDefault();

    console.log("📝 Submitting review...");
    console.log("👤 User:", user);
    console.log("🔑 Token:", token);

    // ✅ Check if user is logged in
    if (!user) {
      addToast({ type: "error", text: "Please login to write a review" });
      navigate("/login");
      return;
    }

    // ✅ Check if token exists
    if (!token) {
      addToast({ type: "error", text: "Session expired. Please login again." });
      navigate("/login");
      return;
    }

    if (reviewRating === 0) {
      addToast({ type: "error", text: "Please select a rating" });
      return;
    }
    if (!reviewComment.trim()) {
      addToast({ type: "error", text: "Please write a comment" });
      return;
    }

    try {
      setSubmittingReview(true);

      const requestBody = {
        rating: reviewRating,
        title: reviewTitle,
        comment: reviewComment,
      };

      console.log("📤 Sending review data:", requestBody);

      const res = await fetch(`/api/reviews/product/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(requestBody),
      });

      const data = await res.json();
      console.log("📥 Response:", data);

      if (!res.ok) {
        throw new Error(data.message || "Failed to submit review");
      }

      addToast({
        type: "success",
        text: data.message || "Review submitted successfully!",
      });

      // Reset form
      setReviewRating(0);
      setReviewTitle("");
      setReviewComment("");
      setReviewImages([]);
      setShowReviewForm(false);

      // Refresh reviews
      fetchReviews();
      fetchReviewStats();
    } catch (err) {
      console.error("❌ Submit review error:", err);
      addToast({ type: "error", text: err.message });
    } finally {
      setSubmittingReview(false);
    }
  };

  // Submit reply
  const handleSubmitReply = async (reviewId) => {
    if (!user) {
      addToast({ type: "error", text: "Please login to reply" });
      navigate("/login");
      return;
    }
    if (!replyText.trim()) {
      addToast({ type: "error", text: "Please write a reply" });
      return;
    }

    try {
      setSubmittingReply(true);
      const res = await fetch(`/api/reviews/${reviewId}/reply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: replyText }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to add reply");
      }

      addToast({ type: "success", text: "Reply added successfully" });
      setReplyText("");
      setReplyingTo(null);
      fetchReviews();
    } catch (err) {
      addToast({ type: "error", text: err.message });
    } finally {
      setSubmittingReply(false);
    }
  };

  // Like review
  const handleLikeReview = async (reviewId) => {
    if (!user) {
      addToast({ type: "error", text: "Please login to like" });
      navigate("/login");
      return;
    }

    try {
      setLikingReview(reviewId);
      const res = await fetch(`/api/reviews/${reviewId}/like`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to like");
      }

      const data = await res.json();
      setReviews((prev) =>
        prev.map((review) =>
          review._id === reviewId
            ? { ...review, helpfulCount: data.helpfulCount }
            : review,
        ),
      );
    } catch (err) {
      addToast({ type: "error", text: err.message });
    } finally {
      setLikingReview(null);
    }
  };

  // Render stars for rating
  const renderStars = (rating, size = "text-sm") => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className={`${size} text-yellow-400`} />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <FaStarHalfAlt key={i} className={`${size} text-yellow-400`} />,
        );
      } else {
        stars.push(<FaRegStar key={i} className={`${size} text-yellow-400`} />);
      }
    }
    return stars;
  };

  // Render star rating selector
  const renderStarSelector = () => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => setReviewRating(star)}
            className="text-2xl transition-all hover:scale-110 focus:outline-none"
          >
            {star <= (hoverRating || reviewRating) ? (
              <FaStar className="text-yellow-400" />
            ) : (
              <FaRegStar className="text-gray-300" />
            )}
          </button>
        ))}
        <span className="ml-2 text-sm text-gray-500">
          {reviewRating > 0
            ? `${reviewRating} star${reviewRating > 1 ? "s" : ""}`
            : "Select rating"}
        </span>
      </div>
    );
  };

  const handleQuantityChange = (e) => {
    const val = parseInt(e.target.value);
    if (val > 0 && val <= (product?.stockQty || 99)) {
      setQuantity(val);
    }
  };

  const incrementQuantity = () => {
    if (quantity < (product?.stockQty || 99)) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleOrderNow = () => {
    alert(`Order placed for ${quantity} × ${product?.name}!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-6xl mb-4">🔍</p>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Product Not Found
          </h1>
          <p className="text-gray-500 mb-6">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/products"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const images = product.images?.length > 0 ? product.images : [{ url: null }];
  const mainImage = images[selectedImage]?.url;

  const discountPercentage = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const specsArray =
    product.specs && typeof product.specs === "object"
      ? Object.entries(product.specs)
      : [];

  const isOutOfStock = product.stockQty <= 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-500 overflow-x-auto whitespace-nowrap">
            <Link to="/" className="hover:text-green-600">
              Home
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-green-600">
              Products
            </Link>
            <span>/</span>
            <Link
              to={`/products?category=${product.category}`}
              className="hover:text-green-600"
            >
              {product.category}
            </Link>
            {product.subcategory && (
              <>
                <span>/</span>
                <Link
                  to={`/products?category=${product.category}&subcategory=${product.subcategory}`}
                  className="hover:text-green-600"
                >
                  {product.subcategory}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-gray-800 font-medium truncate">
              {product.name}
            </span>
          </div>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left - Images */}
          <div>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-4 relative">
              <div className="relative aspect-square flex items-center justify-center p-8 bg-white">
                {mainImage ? (
                  <img
                    src={mainImage}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-8xl text-gray-300">📦</span>
                )}

                {discountPercentage > 0 && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-lg">
                    Rs.-{product.oldPrice - product.price} Off
                  </div>
                )}

                {isOutOfStock ? (
                  <span className="absolute bottom-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Out Of Stock
                  </span>
                ) : (
                  <span className="absolute bottom-4 left-4 bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                    In Stock
                  </span>
                )}
              </div>
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`border-2 rounded-lg overflow-hidden aspect-square transition-all ${
                      selectedImage === idx
                        ? "border-green-600 shadow-md"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right - Product Info */}
          <div className="space-y-6">
            <div className="text-sm text-gray-500">
              {product.category}{" "}
              {product.subcategory && `>> ${product.subcategory}`}
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>

            {/* Rating with average */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {renderStars(reviewStats.averageRating || 0)}
              </div>
              <span className="text-sm text-gray-500">
                ({reviewStats.totalReviews || 0}{" "}
                {reviewStats.totalReviews === 1 ? "review" : "reviews"})
              </span>
              <button
                onClick={() => {
                  setActiveTab("reviews");
                  setShowReviewForm(true);
                  setTimeout(() => {
                    const section = document.getElementById("reviews-section");
                    if (section) {
                      section.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }, 100);
                }}
                className="text-sm text-green-600 hover:text-green-700 ml-2"
              >
                Write a Review
              </button>
            </div>

            {product.brand && (
              <div className="text-sm text-gray-600">
                Brand:{" "}
                <span className="font-medium text-gray-800">
                  {product.brand}
                </span>
              </div>
            )}

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-green-600">
                Rs. {product.price?.toLocaleString()}
              </span>
              {product.oldPrice && (
                <span className="text-lg text-gray-400 line-through">
                  Rs. {product.oldPrice?.toLocaleString()}
                </span>
              )}
              {discountPercentage > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                  {discountPercentage}% OFF
                </span>
              )}
            </div>

            <p className="text-sm text-gray-500">Price is inclusive of VAT.</p>

            <div className="flex items-center gap-2">
              <span
                className={`text-sm font-semibold ${isOutOfStock ? "text-red-600" : "text-green-600"}`}
              >
                {isOutOfStock ? "Out Of Stock" : "In Stock"}
              </span>
            </div>

            {product.shortDesc && (
              <div className="border-t border-gray-100 pt-4">
                <p className="text-gray-600 leading-relaxed">
                  {product.shortDesc}
                </p>
              </div>
            )}

            {specsArray.length > 0 && (
              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Key Specification
                </h3>
                <div className="space-y-1">
                  {specsArray.slice(0, 6).map(([key, value]) => (
                    <div key={key} className="flex items-start gap-2 text-sm">
                      <span className="text-gray-600 min-w-[100px]">
                        {key}:
                      </span>
                      <span className="text-gray-800 font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">Share:</span>
                <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 transition">
                  <FaShare className="text-gray-500" size={16} />
                </button>
                <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 transition">
                  <FaHeart
                    className="text-gray-500 hover:text-red-500"
                    size={16}
                  />
                </button>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaShippingFast className="text-green-600" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaShieldAlt className="text-green-600" />
                  <span>Warranty Applicable</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaCheckCircle className="text-green-600" />
                  <span>100% Genuine</span>
                </div>
              </div>
            </div>

            {/* ✅ Quantity and Action Buttons */}
            <div className="border-t border-gray-100 pt-4">
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-gray-700">Qty:</span>
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={decrementQuantity}
                      className="px-3 py-2 hover:bg-gray-100 text-gray-600 font-bold text-lg transition-colors"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={handleQuantityChange}
                      className="w-14 text-center py-2 outline-none text-gray-800 font-medium"
                      min="1"
                      max={product.stockQty || 99}
                    />
                    <button
                      onClick={incrementQuantity}
                      className="px-3 py-2 hover:bg-gray-100 text-gray-600 font-bold text-lg transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* ✅ Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`px-6 py-3 border-2 rounded-lg font-bold transition ${
                    !isOutOfStock
                      ? "border-green-600 text-green-600 hover:bg-green-50"
                      : "border-gray-300 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  🛒 Add to Cart
                </button>

                {/* Order Now Button */}
                {/* <button
                  onClick={handleOrderNow}
                  disabled={isOutOfStock}
                  className={`px-8 py-3 rounded-lg font-bold text-lg transition-all ${
                    !isOutOfStock
                      ? "bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white shadow-lg shadow-green-600/25 hover:shadow-xl"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {!isOutOfStock ? "🛒 Order Now" : "Out Of Stock"}
                </button> */}
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-12 bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            <button
              onClick={() => setActiveTab("specifications")}
              className={`px-6 py-3 font-medium transition-all whitespace-nowrap ${
                activeTab === "specifications"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab("description")}
              className={`px-6 py-3 font-medium transition-all whitespace-nowrap ${
                activeTab === "description"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`px-6 py-3 font-medium transition-all whitespace-nowrap ${
                activeTab === "reviews"
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Reviews
            </button>
          </div>

          <div className="p-6">
            {/* Specifications Tab */}
            {activeTab === "specifications" && (
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  Technical Specifications
                </h3>
                {specsArray.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <tbody>
                        {specsArray.map(([key, value], index) => (
                          <tr
                            key={index}
                            className={
                              index % 2 === 0 ? "bg-gray-50" : "bg-white"
                            }
                          >
                            <td className="px-4 py-3 font-semibold text-gray-700 border border-gray-200 w-1/3">
                              {key}
                            </td>
                            <td className="px-4 py-3 text-gray-800 border border-gray-200">
                              {value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    No specifications available for this product.
                  </div>
                )}
              </div>
            )}

            {/* Description Tab */}
            {activeTab === "description" && (
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  Description
                </h3>
                <div className="prose max-w-none">
                  <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {product.longDesc ||
                      product.description ||
                      "No description available."}
                  </p>
                </div>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === "reviews" && (
              <div id="reviews-section">
                {/* Review Stats Summary */}
                {reviewStats.totalReviews > 0 && (
                  <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex flex-wrap items-center gap-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-gray-800">
                          {reviewStats.averageRating.toFixed(1)}
                        </div>
                        <div className="flex items-center gap-0.5 mt-1">
                          {renderStars(reviewStats.averageRating, "text-sm")}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          {reviewStats.totalReviews}{" "}
                          {reviewStats.totalReviews === 1
                            ? "review"
                            : "reviews"}
                        </div>
                      </div>
                      <div className="flex-1 space-y-1">
                        {[5, 4, 3, 2, 1].map((star) => {
                          const count = reviewStats.ratingCounts?.[star] || 0;
                          const percentage =
                            reviewStats.totalReviews > 0
                              ? (count / reviewStats.totalReviews) * 100
                              : 0;
                          return (
                            <div key={star} className="flex items-center gap-2">
                              <span className="text-sm text-gray-600 w-12">
                                {star} ★
                              </span>
                              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-yellow-400 rounded-full transition-all"
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                              <span className="text-sm text-gray-500 w-8">
                                {count}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* ✅ Write Review Button/Form - FIXED */}
                {user ? (
                  !showReviewForm ? (
                    <button
                      onClick={() => setShowReviewForm(true)}
                      className="mb-6 px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
                    >
                      ✍️ Write a Review
                    </button>
                  ) : (
                    <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
                      <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Write Your Review
                      </h3>
                      <form onSubmit={handleSubmitReview}>
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Your Rating *
                          </label>
                          {renderStarSelector()}
                        </div>
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Review Title (Optional)
                          </label>
                          <input
                            type="text"
                            value={reviewTitle}
                            onChange={(e) => setReviewTitle(e.target.value)}
                            placeholder="Summarize your experience"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800 bg-white"
                          />
                        </div>
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Your Review *
                          </label>
                          <textarea
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            placeholder="Share your experience with this product..."
                            rows="4"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800 bg-white"
                            required
                          />
                        </div>
                        <div className="flex gap-3">
                          <button
                            type="submit"
                            disabled={submittingReview}
                            className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition disabled:opacity-50"
                          >
                            {submittingReview
                              ? "Submitting..."
                              : "Submit Review"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowReviewForm(false)}
                            className="px-6 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold rounded-lg transition"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    </div>
                  )
                ) : (
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200 text-center">
                    <p className="text-gray-600">
                      Please{" "}
                      <Link
                        to="/login"
                        className="text-green-600 hover:underline"
                      >
                        login
                      </Link>{" "}
                      to write a review.
                    </p>
                  </div>
                )}

                {/* Sort Controls */}
                {totalReviews > 0 && (
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                    <span className="text-sm text-gray-700">
                      Showing {reviews.length} of {totalReviews} reviews
                    </span>
                    <select
                      value={reviewSort}
                      onChange={(e) => setReviewSort(e.target.value)}
                      className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-green-500 text-gray-900 bg-white"
                    >
                      <option value="recent">Most Recent</option>
                      <option value="oldest">Oldest</option>
                      <option value="highest">Highest Rating</option>
                      <option value="lowest">Lowest Rating</option>
                      <option value="helpful">Most Helpful</option>
                    </select>
                  </div>
                )}

                {/* Reviews List */}
                {reviewLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
                    <p className="mt-2 text-gray-500">Loading reviews...</p>
                  </div>
                ) : reviews.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <p className="text-4xl mb-4">📝</p>
                    <p>No reviews yet. Be the first to review this product!</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <ReviewCard
                        key={review._id}
                        review={review}
                        user={user}
                        token={token}
                        onReply={(reviewId) => setReplyingTo(reviewId)}
                        onLike={handleLikeReview}
                        liking={likingReview === review._id}
                        replyingTo={replyingTo}
                        replyText={replyText}
                        setReplyText={setReplyText}
                        onSubmitReply={handleSubmitReply}
                        submittingReply={submittingReply}
                        onCancelReply={() => {
                          setReplyingTo(null);
                          setReplyText("");
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Load More */}
                {totalReviews > reviews.length && (
                  <div className="mt-6 text-center">
                    <button
                      onClick={() => setReviewPage((prev) => prev + 1)}
                      className="px-6 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition"
                    >
                      Load More Reviews
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* You May Also Like */}
        {similarProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              You may also like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {similarProducts.map((similar) => (
                <Link to={`/product/${similar._id}`} key={similar._id}>
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                    <div className="aspect-square bg-gray-50 flex items-center justify-center p-4">
                      {similar.images?.[0]?.url ? (
                        <img
                          src={similar.images[0].url}
                          alt={similar.name}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span className="text-4xl text-gray-300">📦</span>
                      )}
                    </div>
                    <div className="p-3">
                      <p className="text-xs text-gray-400 line-clamp-1">
                        {similar.category}{" "}
                        {similar.subcategory && `> ${similar.subcategory}`}
                      </p>
                      <h4 className="font-semibold text-sm text-gray-800 line-clamp-2 mt-1">
                        {similar.name}
                      </h4>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="font-bold text-green-600 text-sm">
                          Rs.{similar.price?.toLocaleString()}
                        </span>
                        {similar.oldPrice && (
                          <span className="text-xs text-gray-400 line-through">
                            Rs.{similar.oldPrice?.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <button className="w-full mt-2 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-lg transition">
                        View Details
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ✅ ADD FREQUENTLY BOUGHT TOGETHER HERE */}
      <FrequentlyBoughtTogether productId={product._id} limit={3} />

      {/* ✅ ADD POPULAR PRODUCTS HERE - After You May Also Like */}
      <PopularProducts limit={4} title="🔥 Popular in This Category" />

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

// ✅ Review Card Component - FIXED
function ReviewCard({
  review,
  user,
  token,
  onReply,
  onLike,
  liking,
  replyingTo,
  replyText,
  setReplyText,
  onSubmitReply,
  submittingReply,
  onCancelReply,
}) {
  const [showReplies, setShowReplies] = useState(false);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const renderStars = (rating, size = "text-sm") => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ? (
          <FaStar key={i} className={`${size} text-yellow-400`} />
        ) : (
          <FaRegStar key={i} className={`${size} text-yellow-400`} />
        ),
      );
    }
    return stars;
  };

  // ✅ Check if current user is the review author - FIXED
  const isAuthor = user && review.user && user._id === review.user._id;

  return (
    <div className="border-b border-gray-200 pb-6 last:border-0">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">
            {review.userName?.charAt(0) || "U"}
          </div>
          <div>
            <div className="font-semibold text-gray-800">
              {review.userName || "Anonymous"}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {renderStars(review.rating)}
              </div>
              <span className="text-xs text-gray-400">
                {formatDate(review.createdAt)}
              </span>
            </div>
          </div>
        </div>
        {isAuthor && (
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
            Author
          </span>
        )}
      </div>

      {review.title && (
        <h4 className="font-semibold text-gray-800 mt-2">{review.title}</h4>
      )}
      <p className="text-gray-600 mt-1">{review.comment}</p>

      <div className="flex items-center gap-4 mt-3">
        <button
          onClick={() => onLike(review._id)}
          disabled={liking}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-green-600 transition"
        >
          <FaThumbsUp size={14} />
          <span>{review.helpfulCount || 0}</span>
        </button>
        <button
          onClick={() => onReply(review._id)}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-green-600 transition"
        >
          <FaReply size={14} />
          <span>Reply</span>
        </button>
        {review.replies?.length > 0 && (
          <button
            onClick={() => setShowReplies(!showReplies)}
            className="text-sm text-gray-500 hover:text-green-600 transition"
          >
            {showReplies ? "Hide" : "Show"} replies ({review.replies.length})
          </button>
        )}
      </div>

      {/* Reply Form */}
      {replyingTo === review._id && (
        <div className="mt-3 p-4 bg-gray-50 rounded-lg">
          <div className="flex gap-3">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Write your reply..."
              className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-sm text-gray-900 bg-white"
            />
            <button
              onClick={() => onSubmitReply(review._id)}
              disabled={submittingReply}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition disabled:opacity-50"
            >
              {submittingReply ? "Sending..." : "Reply"}
            </button>
            <button
              onClick={onCancelReply}
              className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 text-sm font-semibold rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Replies */}
      {showReplies && review.replies?.length > 0 && (
        <div className="mt-3 ml-6 space-y-3 border-l-2 border-gray-200 pl-4">
          {review.replies.map((reply, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                {reply.userName?.charAt(0) || "U"}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-gray-800">
                    {reply.userName || "Anonymous"}
                  </span>
                  <span className="text-xs text-gray-400">
                    {formatDate(reply.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{reply.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
