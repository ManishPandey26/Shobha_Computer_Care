import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  FaBox,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaTruck,
} from "react-icons/fa";

export default function MyOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, [token]);

  async function fetchOrders() {
    try {
      setLoading(true);
      const res = await fetch("/api/orders/my-orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch orders");
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-700",
      confirmed: "bg-blue-100 text-blue-700",
      processing: "bg-purple-100 text-purple-700",
      shipped: "bg-indigo-100 text-indigo-700",
      delivered: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };
    const icons = {
      pending: <FaClock className="inline mr-1" />,
      confirmed: <FaCheckCircle className="inline mr-1" />,
      processing: <FaClock className="inline mr-1" />,
      shipped: <FaTruck className="inline mr-1" />,
      delivered: <FaCheckCircle className="inline mr-1" />,
      cancelled: <FaTimesCircle className="inline mr-1" />,
    };
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status] || styles.pending}`}
      >
        {icons[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Orders</h1>
            <p className="text-gray-500 text-sm">View and track your orders</p>
          </div>
          <Link
            to="/products"
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
          >
            + Continue Shopping
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <p className="text-6xl mb-4">📦</p>
            <p className="text-xl text-gray-500 font-medium">No orders yet</p>
            <p className="text-gray-400 mt-2">
              Start shopping to place your first order!
            </p>
            <Link
              to="/products"
              className="inline-block mt-4 text-green-600 hover:text-green-700 font-semibold"
            >
              Browse Products →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-semibold text-gray-800">
                        Order #{order.orderNumber}
                      </span>
                      {getStatusBadge(order.status)}
                    </div>
                    <p className="text-sm text-gray-500">
                      Placed: {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                    <div className="mt-2 space-y-1">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="text-sm text-gray-600">
                          {item.name} × {item.quantity}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-green-600">
                      Rs. {order.total?.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-400">
                      Payment:{" "}
                      {order.paymentStatus === "paid"
                        ? "✅ Paid"
                        : "⏳ Pending"}
                    </p>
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
