import React from "react";
import { Link } from "react-router-dom";
import {
  FaTimes,
  FaTrash,
  FaMinus,
  FaPlus,
  FaShoppingCart,
} from "react-icons/fa";
import { useCart } from "../contexts/CartContext";

export default function CartDrawer({ isOpen, onClose }) {
  const { items, totalItems, totalPrice, removeItem, updateQuantity } =
    useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
            <div className="flex items-center gap-2">
              <FaShoppingCart className="text-green-600" />
              <h2 className="text-lg font-bold text-gray-800">Your Cart</h2>
              <span className="text-sm text-gray-500">
                ({totalItems} items)
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded-full transition"
            >
              <FaTimes className="text-gray-500" size={20} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            {items.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🛒</div>
                <p className="text-gray-500 font-medium">Your cart is empty</p>
                <p className="text-sm text-gray-400 mt-1">
                  Browse our products and add items you love!
                </p>
                <Link
                  to="/products"
                  onClick={onClose}
                  className="inline-block mt-4 px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item._id}
                    className="flex gap-3 border-b border-gray-100 pb-4"
                  >
                    {/* Image */}
                    <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                      {item.images?.[0]?.url ? (
                        <img
                          src={item.images[0].url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-3xl">📦</span>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-800 text-sm line-clamp-2">
                        {item.name}
                      </h4>
                      <p className="text-sm text-green-600 font-bold mt-1">
                        Rs. {item.price?.toLocaleString()}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() =>
                            updateQuantity(item._id, item.quantity - 1)
                          }
                          className="w-7 h-7 border border-gray-300 rounded hover:bg-gray-100 flex items-center justify-center transition"
                        >
                          <FaMinus size={10} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item._id, item.quantity + 1)
                          }
                          className="w-7 h-7 border border-gray-300 rounded hover:bg-gray-100 flex items-center justify-center transition"
                        >
                          <FaPlus size={10} />
                        </button>
                        <button
                          onClick={() => removeItem(item._id)}
                          className="ml-auto text-red-500 hover:text-red-600 transition"
                        >
                          <FaTrash size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-gray-200 px-4 py-4">
              <div className="flex justify-between mb-3">
                <span className="font-medium text-gray-600">Total:</span>
                <span className="text-xl font-bold text-green-600">
                  Rs. {totalPrice.toLocaleString()}
                </span>
              </div>
              <Link
                to="/checkout"
                onClick={onClose}
                className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-lg transition text-center block"
              >
                Proceed to Checkout →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
