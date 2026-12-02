import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { useToast } from "../contexts/ToastContext";
import { FaArrowLeft, FaCreditCard } from "react-icons/fa";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const { items, totalPrice, clearCart } = useCart();
  const { addToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });

  useEffect(() => {
    if (!user) {
      addToast({ type: "error", text: "Please login to checkout" });
      navigate("/login");
      return;
    }

    if (items.length === 0) {
      navigate("/cart");
      return;
    }

    // Pre-fill user data
    setFormData((prev) => ({
      ...prev,
      name: user.name || "",
      email: user.email || "",
    }));
  }, [user, items]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (!formData.phone) {
  //     addToast({ type: "error", text: "Phone number is required" });
  //     return;
  //   }

  //   if (!formData.address) {
  //     addToast({ type: "error", text: "Address is required" });
  //     return;
  //   }

  //   try {
  //     setLoading(true);

  //     // Create order with proper shipping address format
  //     const orderData = {
  //       items: items.map((item) => ({
  //         product: item._id,
  //         quantity: item.quantity,
  //         price: item.price,
  //         name: item.name,
  //         image: item.images?.[0]?.url || "",
  //       })),
  //       total: totalPrice,
  //       customerName: formData.name,
  //       customerEmail: formData.email,
  //       customerPhone: formData.phone,
  //       shippingAddress: {
  //         street: formData.address,
  //         city: formData.city || "",
  //         state: "",
  //         zipCode: "",
  //         country: "Nepal",
  //       },
  //       notes: formData.notes,
  //     };

  //     const res = await fetch("/api/orders", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //       body: JSON.stringify(orderData),
  //     });

  //     const data = await res.json();
  //     if (!res.ok) throw new Error(data.message || "Failed to create order");

  //     // Save order to session for payment
  //     sessionStorage.setItem(
  //       "pendingOrder",
  //       JSON.stringify({
  //         order: data.order,
  //         amount: totalPrice,
  //         items: items,
  //       }),
  //     );

  //     // Clear cart
  //     clearCart();

  //     // Redirect to payment
  //     navigate(`/order-payment?orderId=${data.order._id}`);
  //   } catch (err) {
  //     addToast({ type: "error", text: err.message });
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.phone) {
      addToast({ type: "error", text: "Phone number is required" });
      return;
    }

    if (!formData.address) {
      addToast({ type: "error", text: "Address is required" });
      return;
    }

    try {
      setLoading(true);

      // Create order
      const orderData = {
        items: items.map((item) => ({
          product: item._id,
          quantity: item.quantity,
          price: item.price,
          name: item.name,
          image: item.images?.[0]?.url || "",
        })),
        total: totalPrice,
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        shippingAddress: {
          street: formData.address,
          city: formData.city || "",
          state: "",
          zipCode: "",
          country: "Nepal",
        },
        notes: formData.notes,
      };

      console.log("📤 Creating order:", orderData);

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();
      console.log("📥 Order response:", data);

      if (!res.ok) throw new Error(data.message || "Failed to create order");

      // ✅ Save order to session for payment
      sessionStorage.setItem(
        "pendingOrder",
        JSON.stringify({
          order: data.order,
          amount: totalPrice,
          items: items,
        }),
      );

      console.log("📦 Saved pendingOrder to session:", {
        orderId: data.order._id,
        amount: totalPrice,
      });

      // ✅ Redirect to payment page with orderId and type
      navigate(`/payment?orderId=${data.order._id}&type=order`);
    } catch (err) {
      console.error("❌ Checkout error:", err);
      addToast({ type: "error", text: err.message });
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-6">
          <Link
            to="/cart"
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <FaArrowLeft size={20} />
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Shipping Information
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="98XXXXXXXX"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Street address"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Your city"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Order Notes
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="2"
                    placeholder="Special instructions for delivery..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 text-gray-800"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-lg transition disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Place Order & Pay"}
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Order Summary
              </h3>

              <div className="space-y-3 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item._id} className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center overflow-hidden flex-shrink-0">
                      {item.images?.[0]?.url ? (
                        <img
                          src={item.images[0].url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-xl">📦</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-green-600">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 mt-4 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">
                    Rs. {totalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-green-600">
                    Rs. {totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg flex items-center gap-2 text-sm text-blue-600">
                <FaCreditCard />
                <span>Pay securely via Khalti</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
