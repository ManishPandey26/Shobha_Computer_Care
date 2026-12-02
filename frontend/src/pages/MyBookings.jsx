import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  FaCalendar,
  FaClock,
  FaMapMarker,
  FaPhone,
  FaCheck,
  FaTimes,
  FaClock as FaClockIcon,
} from "react-icons/fa";
import { useToast } from "../contexts/ToastContext";

export default function MyBookings() {
  const { token } = useAuth();
  const { addToast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    fetchBookings();
  }, [token]);

  async function fetchBookings() {
    try {
      setLoading(true);
      const res = await fetch("/api/bookings/my-bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch bookings");
      const data = await res.json();
      setBookings(data.bookings || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function cancelBooking(bookingId) {
    if (!window.confirm("Are you sure you want to cancel this booking?"))
      return;

    try {
      const res = await fetch(`/api/bookings/${bookingId}/cancel`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to cancel booking");
      addToast({ type: "success", text: "Booking cancelled successfully" });
      fetchBookings();
    } catch (err) {
      addToast({ type: "error", text: err.message });
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-700",
      confirmed: "bg-blue-100 text-blue-700",
      completed: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };
    const icons = {
      pending: <FaClockIcon className="inline mr-1" size={12} />,
      confirmed: <FaCheck className="inline mr-1" size={12} />,
      completed: <FaCheck className="inline mr-1" size={12} />,
      cancelled: <FaTimes className="inline mr-1" size={12} />,
    };
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status] || styles.pending}`}
      >
        {icons[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const filteredBookings =
    statusFilter === "all"
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Bookings</h1>
            <p className="text-gray-500 text-sm">
              View and manage your service appointments
            </p>
          </div>
          <Link
            to="/services"
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
          >
            + Book New Service
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["all", "pending", "confirmed", "completed", "cancelled"].map(
            (status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  statusFilter === status
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ),
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {filteredBookings.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <p className="text-6xl mb-4">📅</p>
            <p className="text-xl text-gray-500 font-medium">
              No bookings found
            </p>
            <p className="text-gray-400 mt-2">
              {statusFilter === "all"
                ? "You haven't made any bookings yet."
                : `No ${statusFilter} bookings.`}
            </p>
            <Link
              to="/services"
              className="inline-block mt-4 text-green-600 hover:text-green-700 font-semibold"
            >
              Browse Services →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center text-2xl">
                        {booking.service?.category === "Laptop Repair"
                          ? "💻"
                          : booking.service?.category === "CCTV Installation"
                            ? "📹"
                            : booking.service?.category === "Printer Service"
                              ? "🖨️"
                              : booking.service?.category === "TV Wall Mount"
                                ? "📺"
                                : booking.service?.category === "Networking"
                                  ? "🌐"
                                  : "🔧"}
                      </div>
                      <div className="min-w-0">
                        <Link
                          to={`/service/${booking.service?._id}`}
                          className="font-semibold text-gray-800 hover:text-green-600 transition"
                        >
                          {booking.service?.name || "Unknown Service"}
                        </Link>
                        <p className="text-sm text-gray-500">
                          {booking.service?.category}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <FaCalendar size={14} />{" "}
                        {new Date(booking.date).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaClockIcon size={14} /> {booking.time}
                      </span>
                      {booking.customerPhone && (
                        <span className="flex items-center gap-1">
                          <FaPhone size={14} /> {booking.customerPhone}
                        </span>
                      )}
                      {booking.customerAddress && (
                        <span className="flex items-center gap-1">
                          <FaMapMarker size={14} /> {booking.customerAddress}
                        </span>
                      )}
                    </div>
                    {booking.notes && (
                      <p className="text-sm text-gray-400 mt-1">
                        Note: {booking.notes}
                      </p>
                    )}
                    {/* <div className="text-xs text-gray-500 mt-1">
                      Booking #:{" "}
                      {booking.bookingNumber ||
                        booking._id?.slice(-6).toUpperCase()}
                    </div> */}
                    <div className="text-xs text-gray-500">
                      Booking #: {booking.bookingNumber}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {getStatusBadge(booking.status)}
                    <p className="text-xs text-gray-400">
                      Booked: {new Date(booking.createdAt).toLocaleDateString()}
                    </p>
                    {booking.status === "pending" ||
                      (booking.status === "confirmed" && (
                        <button
                          onClick={() => cancelBooking(booking._id)}
                          className="text-sm text-red-600 hover:text-red-700 font-medium transition"
                        >
                          Cancel Booking
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
