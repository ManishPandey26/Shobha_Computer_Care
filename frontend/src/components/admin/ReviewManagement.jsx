import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  FaStar,
  FaRegStar,
  FaCheck,
  FaTimes,
  FaTrash,
  FaClock,
  FaSearch,
  FaFilter,
} from "react-icons/fa";

export default function ReviewManagement() {
  const { token } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("recent");
  const limit = 10;

  useEffect(() => {
    fetchReviews();
  }, [token, page, status, sort]);

  async function fetchReviews() {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(
        `/api/reviews/admin?status=${status}&sort=${sort}&page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.ok) throw new Error("Failed to fetch reviews");
      const data = await res.json();
      setReviews(data.reviews || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateReview(reviewId, updates) {
    try {
      const res = await fetch(`/api/reviews/admin/${reviewId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to update review");
      }

      setSuccess("Review updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
      fetchReviews();
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(""), 3000);
    }
  }

  async function handleDeleteReview(reviewId) {
    if (
      !window.confirm(
        "Are you sure you want to delete this review? This action cannot be undone.",
      )
    ) {
      return;
    }

    try {
      const res = await fetch(`/api/reviews/admin/${reviewId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to delete review");
      }

      setSuccess("Review deleted successfully!");
      setTimeout(() => setSuccess(""), 3000);
      fetchReviews();
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(""), 3000);
    }
  }

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ? (
          <FaStar key={i} className="text-yellow-400 text-sm" />
        ) : (
          <FaRegStar key={i} className="text-yellow-400 text-sm" />
        ),
      );
    }
    return stars;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">
            📝 Review Management
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Manage customer reviews and feedback
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-400">
            Total: <span className="text-white font-bold">{total}</span>
          </div>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-xl flex items-center gap-2">
          <FaTimes /> {error}
        </div>
      )}
      {success && (
        <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-200 px-4 py-3 rounded-xl flex items-center gap-2">
          <FaCheck /> {success}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-4 bg-slate-800/50 rounded-xl border border-slate-700 p-4">
        <div className="flex items-center gap-2">
          <FaFilter className="text-gray-400" />
          <span className="text-sm text-gray-400">Status:</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Sort:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
          >
            <option value="recent">Most Recent</option>
            <option value="oldest">Oldest</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading reviews...</p>
        </div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-16 bg-slate-800/30 rounded-xl border border-slate-700">
          <div className="text-6xl mb-4">📝</div>
          <p className="text-xl text-gray-400 font-medium">No reviews found</p>
          <p className="text-gray-500 mt-2">
            Reviews will appear here when customers submit them
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="bg-slate-800/50 rounded-xl border border-slate-700 p-5 hover:border-slate-500 transition"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1">
                  {/* Product info */}
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-lg bg-slate-700 overflow-hidden flex items-center justify-center">
                      {review.product?.images?.[0]?.url ? (
                        <img
                          src={review.product.images[0].url}
                          alt={review.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl">📦</span>
                      )}
                    </div>
                    <div>
                      <Link
                        to={`/product/${review.product?._id}`}
                        target="_blank"
                        className="text-white font-semibold hover:text-emerald-400 transition"
                      >
                        {review.product?.name || "Unknown Product"}
                      </Link>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <span>{review.product?.category}</span>
                        <span>•</span>
                        <span>By {review.userName || "Anonymous"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Review content */}
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex items-center gap-0.5">
                      {renderStars(review.rating)}
                    </div>
                    <span className="text-sm text-gray-400">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>
                  {review.title && (
                    <h4 className="text-white font-semibold">{review.title}</h4>
                  )}
                  <p className="text-gray-300 text-sm mt-1">{review.comment}</p>

                  {/* Replies count */}
                  {review.replies?.length > 0 && (
                    <div className="mt-2 text-xs text-gray-400">
                      💬 {review.replies.length}{" "}
                      {review.replies.length === 1 ? "reply" : "replies"}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col items-end gap-2">
                  {/* Status badge */}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      review.isApproved
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}
                  >
                    {review.isApproved ? (
                      <span className="flex items-center gap-1">
                        <FaCheck size={10} /> Approved
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <FaClock size={10} /> Pending
                      </span>
                    )}
                  </span>
                  {/* Buttons */}
                  {!review.isHidden ? (
                    <button
                      onClick={() =>
                        handleUpdateReview(review._id, { isHidden: true })
                      }
                      className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-medium rounded-lg transition"
                    >
                      🙈 Hide
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        handleUpdateReview(review._id, { isHidden: false })
                      }
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-lg transition"
                    >
                      👁️ Unhide
                    </button>
                  )}
                  {/* <option value="hidden">Hidden</option> */}
                  <div className="flex gap-2">
                    {!review.isApproved && (
                      <button
                        onClick={() =>
                          handleUpdateReview(review._id, { isApproved: true })
                        }
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-lg transition"
                      >
                        <FaCheck size={12} className="inline mr-1" /> Approve
                      </button>
                    )}
                    {review.isApproved && (
                      <button
                        onClick={() =>
                          handleUpdateReview(review._id, { isApproved: false })
                        }
                        className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 text-white text-xs font-medium rounded-lg transition"
                      >
                        <FaTimes size={12} className="inline mr-1" /> Unapprove
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteReview(review._id)}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition"
                    >
                      <FaTrash size={12} className="inline mr-1" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-gray-400">
                Showing {Math.min((page - 1) * limit + 1, total)} to{" "}
                {Math.min(page * limit, total)} of {total} reviews
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 hover:bg-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <span className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 bg-slate-800/50">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 hover:bg-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
