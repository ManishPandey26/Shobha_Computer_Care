import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FaWhatsapp,
  FaClock,
  FaUser,
  FaStar,
  FaCalendar,
  FaPhone,
  FaMapMarker,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const { addToast } = useToast();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Booking form
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  // ✅ Booking fee constant
  const BOOKING_FEE = 500;

  useEffect(() => {
    fetchService();
  }, [id]);

  async function fetchService() {
    try {
      setLoading(true);
      const res = await fetch(`/api/services/${id}`);
      if (!res.ok) throw new Error("Service not found");
      const data = await res.json();
      setService(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Updated submit handler with payment integration
  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      addToast({ type: "error", text: "Please login to book a service" });
      navigate("/login");
      return;
    }

    if (!bookingData.date || !bookingData.time) {
      addToast({ type: "error", text: "Please select date and time" });
      return;
    }

    try {
      setSubmitting(true);

      // 1. Create booking first
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          serviceId: service._id,
          date: bookingData.date,
          time: bookingData.time,
          phone: bookingData.phone,
          address: bookingData.address,
          notes: bookingData.notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Booking failed");

      // 2. Save booking to session and redirect to payment
      sessionStorage.setItem(
        "pendingBooking",
        JSON.stringify({
          booking: data.booking,
          amount: BOOKING_FEE,
          serviceName: service.name,
        }),
      );

      // 3. Redirect to payment page
      addToast({
        type: "success",
        text: "Booking created! Redirecting to payment...",
      });
      navigate(`/payment?bookingId=${data.booking._id}`);
    } catch (err) {
      addToast({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      "Laptop Repair": "💻",
      "CCTV Installation": "📹",
      "Printer Service": "🖨️",
      "TV Wall Mount": "📺",
      Networking: "🌐",
      "PC Setup": "🖥️",
      "Data Recovery": "💾",
    };
    return icons[category] || "🔧";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading service...</p>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-6xl mb-4">🔧</p>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Service Not Found
          </h1>
          <p className="text-gray-500 mb-6">
            The service you're looking for doesn't exist.
          </p>
          <Link
            to="/services"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Browse Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-green-600">
              Home
            </Link>
            <span>/</span>
            <Link to="/services" className="hover:text-green-600">
              Services
            </Link>
            <span>/</span>
            <span className="text-gray-800 font-medium truncate">
              {service.name}
            </span>
          </div>
        </div>
      </div>

      {/* Service Detail */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
              <div className="relative h-80 bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center text-8xl">
                {service.images?.[0] ? (
                  <img
                    src={service.images[0]}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  getCategoryIcon(service.category)
                )}
                {service.isFeatured && (
                  <span className="absolute top-4 right-4 bg-yellow-500 text-white text-sm font-bold px-4 py-2 rounded-lg">
                    ⭐ Featured
                  </span>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm text-green-600 font-medium">
                  {service.category}
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <FaClock size={12} /> {service.duration || "1 hour"}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                {service.name}
              </h1>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Technician Info */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-semibold text-gray-800 mb-4">
                  Service Technician
                </h3>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-2xl">
                    {service.technician?.name?.charAt(0) || "T"}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">
                      {service.technician?.name || "Expert Technician"}
                    </p>
                    <p className="text-sm text-gray-500">
                      {service.technician?.title || "Certified Professional"}
                    </p>
                    {service.technician?.experience && (
                      <p className="text-sm text-gray-500">
                        Experience: {service.technician.experience}
                      </p>
                    )}
                  </div>
                </div>
                {service.technician?.bio && (
                  <p className="text-sm text-gray-500 mt-2">
                    {service.technician.bio}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar - Booking */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Book This Service
              </h3>

              {service.price > 0 && (
                <div className="mb-4 p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-500">Price Estimate</p>
                  <p className="text-2xl font-bold text-green-600">
                    Rs. {service.price.toLocaleString()}
                  </p>
                </div>
              )}

              {!showBookingForm ? (
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition"
                >
                  📅 Book Appointment
                </button>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={bookingData.date}
                      onChange={handleBookingChange}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Time *
                    </label>
                    <select
                      name="time"
                      value={bookingData.time}
                      onChange={handleBookingChange}
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                      required
                    >
                      <option value="">Select time</option>
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:00 PM">04:00 PM</option>
                      <option value="05:00 PM">05:00 PM</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={bookingData.phone}
                      onChange={handleBookingChange}
                      placeholder="Your phone number"
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={bookingData.address}
                      onChange={handleBookingChange}
                      placeholder="Your address (optional)"
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Notes
                    </label>
                    <textarea
                      name="notes"
                      value={bookingData.notes}
                      onChange={handleBookingChange}
                      placeholder="Any special requests..."
                      rows="2"
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                    />
                  </div>

                  {/* ✅ Booking Fee Section */}
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        Booking Fee:
                      </span>
                      <span className="font-bold text-blue-600">
                        Rs. {BOOKING_FEE}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Non-refundable booking fee
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition disabled:opacity-50"
                    >
                      {submitting ? "Processing..." : "Pay & Confirm"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowBookingForm(false)}
                      className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition"
                    >
                      Cancel
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 text-center">
                    You'll be redirected to payment after confirming.
                  </p>
                </form>
              )}

              <div className="mt-6 pt-6 border-t border-gray-200 space-y-2 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <FaClock className="text-green-600" /> Flexible timing
                </div>
                <div className="flex items-center gap-2">
                  <FaUser className="text-green-600" /> Expert technicians
                </div>
                <div className="flex items-center gap-2">
                  <FaWhatsapp className="text-green-600" /> 24/7 support
                </div>
              </div>
            </div>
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
