// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { FaShoppingCart, FaArrowRight, FaChartLine } from "react-icons/fa";
// import { getFrequentlyBoughtTogether } from "../services/aprioriService";

// export default function FrequentlyBoughtTogether({
//   productId = null,
//   limit = 5,
// }) {
//   const [rules, setRules] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState(null);

//   useEffect(() => {
//     fetchRecommendations();
//   }, [productId]);

//   async function fetchRecommendations() {
//     try {
//       setLoading(true);
//       const data = await getFrequentlyBoughtTogether(0.02, 0.5, 100);
//       setRules(data.data || []);
//       setStats(data.stats);
//     } catch (err) {
//       console.error("Error fetching frequently bought together:", err);
//     } finally {
//       setLoading(false);
//     }
//   }

//   if (loading) {
//     return (
//       <div className="py-6">
//         <h3 className="text-lg font-bold text-gray-800 mb-4">
//           🛒 Frequently Bought Together
//         </h3>
//         <div className="animate-pulse space-y-4">
//           {[...Array(3)].map((_, i) => (
//             <div
//               key={i}
//               className="bg-white rounded-lg border border-gray-200 p-4"
//             >
//               <div className="flex items-center gap-4">
//                 <div className="w-16 h-16 bg-gray-200 rounded"></div>
//                 <div className="flex-1">
//                   <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
//                   <div className="h-3 bg-gray-200 rounded w-1/2"></div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }

//   if (!rules || rules.length === 0) {
//     return (
//       <div className="py-6">
//         <h3 className="text-lg font-bold text-gray-800 mb-4">
//           🛒 Frequently Bought Together
//         </h3>
//         <div className="bg-gray-50 rounded-lg p-6 text-center text-gray-500">
//           <p className="text-4xl mb-2">📦</p>
//           <p>Not enough purchase data to generate recommendations yet.</p>
//           <p className="text-sm mt-1">
//             Once more orders are placed, recommendations will appear here.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="py-6">
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
//           🛒 Frequently Bought Together
//         </h3>
//         {stats && (
//           <span className="text-xs text-gray-400">
//             Based on {stats.totalTransactions} orders
//           </span>
//         )}
//       </div>

//       <div className="space-y-4">
//         {rules.slice(0, limit).map((rule, index) => {
//           const products = [
//             ...rule.antecedentDetails,
//             ...rule.consequentDetails,
//           ];

//           return (
//             <div
//               key={index}
//               className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition"
//             >
//               <div className="flex items-center gap-3 flex-wrap">
//                 {/* Products */}
//                 {products.map((product, pIndex) => (
//                   <React.Fragment key={product._id}>
//                     <Link
//                       to={`/product/${product._id}`}
//                       className="flex items-center gap-2 group"
//                     >
//                       <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
//                         {product.images?.[0]?.url ? (
//                           <img
//                             src={product.images[0].url}
//                             alt={product.name}
//                             className="w-full h-full object-cover"
//                           />
//                         ) : (
//                           <span className="text-2xl">📦</span>
//                         )}
//                       </div>
//                       <div>
//                         <p className="text-sm font-medium text-gray-800 group-hover:text-green-600 transition">
//                           {product.name}
//                         </p>
//                         <p className="text-xs text-gray-500">
//                           Rs. {product.price?.toLocaleString()}
//                         </p>
//                       </div>
//                     </Link>
//                     {pIndex < products.length - 1 && (
//                       <span className="text-xl text-green-500 font-bold">
//                         +
//                       </span>
//                     )}
//                   </React.Fragment>
//                 ))}
//               </div>

//               {/* Metrics */}
//               <div className="mt-3 flex items-center gap-4 text-xs text-gray-500 border-t border-gray-100 pt-3">
//                 <span className="flex items-center gap-1">
//                   <FaChartLine className="text-blue-500" />
//                   Confidence: {(rule.confidence * 100).toFixed(1)}%
//                 </span>
//                 <span>Support: {(rule.support * 100).toFixed(1)}%</span>
//                 <span>Lift: {rule.lift.toFixed(2)}</span>
//                 <button className="ml-auto px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs font-medium rounded-lg transition flex items-center gap-1">
//                   <FaShoppingCart size={10} /> Add Both
//                 </button>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Algorithm Info */}
//       <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
//         <p className="text-xs text-blue-600">
//           🔍 Powered by Apriori Algorithm • Finds products frequently bought
//           together
//         </p>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaShoppingCart,
  FaCheckCircle,
  FaArrowRight,
  FaTag,
  FaUsers,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../contexts/CartContext";
import { useToast } from "../contexts/ToastContext";

export default function FrequentlyBoughtTogether({ productId, limit = 3 }) {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBundle, setSelectedBundle] = useState(null);
  const [error, setError] = useState(null);
  const { addItem } = useCart();
  const { addToast } = useToast();

  useEffect(() => {
    if (productId) {
      fetchRecommendations();
    }
  }, [productId]);

  async function fetchRecommendations() {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `/api/apriori/product/${productId}?limit=${limit}`,
      );

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      console.log("📥 Apriori data:", data);

      // ✅ Check if data exists and has the right structure
      if (data && data.data && data.data.length > 0) {
        // ✅ Filter out rules that don't have proper product details
        const validRules = data.data.filter(
          (rule) =>
            rule.antecedentDetails &&
            rule.consequentDetails &&
            Array.isArray(rule.antecedentDetails) &&
            Array.isArray(rule.consequentDetails) &&
            rule.antecedentDetails.length > 0 &&
            rule.consequentDetails.length > 0,
        );

        if (validRules.length > 0) {
          setRules(validRules);

          // Set first bundle as selected
          const firstRule = validRules[0];
          const allProducts = [
            ...firstRule.antecedentDetails,
            ...firstRule.consequentDetails,
          ];
          setSelectedBundle({
            products: allProducts,
            confidence: firstRule.confidence,
            support: firstRule.support,
          });
        } else {
          setRules([]);
        }
      } else {
        setRules([]);
      }
    } catch (err) {
      console.error("❌ Error fetching recommendations:", err);
      setError(err.message);
      setRules([]);
    } finally {
      setLoading(false);
    }
  }

  const handleAddAll = (products) => {
    if (!products || products.length === 0) {
      addToast({ type: "error", text: "No products to add" });
      return;
    }

    products.forEach((product) => {
      if (product && product._id) {
        addItem(
          {
            _id: product._id,
            name: product.name || "Product",
            price: product.price || 0,
            images: product.images || [],
          },
          1,
        );
      }
    });
    addToast({
      type: "success",
      text: `Added ${products.length} items to cart!`,
    });
  };

  // ✅ Safe check for product details
  const getProductName = (product) => {
    if (!product) return "Product";
    return product.name || "Unnamed Product";
  };

  const getProductPrice = (product) => {
    if (!product) return 0;
    return product.price || 0;
  };

  const getProductImage = (product) => {
    if (!product || !product.images || product.images.length === 0) return null;
    return product.images[0]?.url || null;
  };

  if (loading) {
    return (
      <div className="mt-8 bg-white rounded-2xl border border-gray-200 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-48"></div>
          <div className="flex gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-24 h-24 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
          <div className="h-10 bg-gray-200 rounded w-32"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return null; // Silently fail if there's an error
  }

  if (!rules || rules.length === 0 || !selectedBundle) {
    return null; // Don't show anything if no recommendations
  }

  const bestRule = rules[0];
  const allProducts = selectedBundle.products || [];

  if (allProducts.length === 0) {
    return null;
  }

  const totalPrice = allProducts.reduce(
    (sum, p) => sum + getProductPrice(p),
    0,
  );
  const originalPrice = allProducts.reduce(
    (sum, p) => sum + (p.oldPrice || getProductPrice(p)),
    0,
  );
  const savings = originalPrice - totalPrice;

  return (
    <div className="mt-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <FaTag className="text-yellow-300" /> Frequently Bought Together
        </h3>
        <p className="text-green-100 text-sm mt-0.5">
          Customers who bought this also purchased these items
        </p>
      </div>

      <div className="p-6">
        {/* Products Display */}
        <div className="flex items-center justify-center gap-4 flex-wrap mb-6">
          {allProducts.map((product, index) => (
            <React.Fragment key={product?._id || index}>
              <Link to={`/product/${product?._id}`} className="group">
                <div className="flex flex-col items-center p-4 bg-white rounded-xl border border-gray-200 hover:border-green-400 transition-all hover:shadow-md min-w-[100px]">
                  <div className="w-20 h-20 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden mb-2">
                    {getProductImage(product) ? (
                      <img
                        src={getProductImage(product)}
                        alt={getProductName(product)}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                      />
                    ) : (
                      <span className="text-3xl text-gray-300">📦</span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-gray-700 text-center line-clamp-2 min-h-[32px]">
                    {getProductName(product)}
                  </p>
                  <p className="text-sm font-bold text-green-600 mt-1">
                    Rs. {getProductPrice(product).toLocaleString()}
                  </p>
                </div>
              </Link>
              {index < allProducts.length - 1 && (
                <span className="text-2xl text-green-500 font-bold">+</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-6 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <FaUsers className="text-green-500" />
            <span>
              <span className="font-semibold text-gray-800">
                {Math.round((bestRule.confidence || 0) * 100)}%
              </span>{" "}
              of customers bought this combination
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FaCheckCircle className="text-green-500" />
            <span>Based on purchase patterns</span>
          </div>
        </div>

        {/* Bundle Price & Action */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-600">Bundle Price</p>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-green-600">
                  Rs. {totalPrice.toLocaleString()}
                </span>
                {savings > 0 && (
                  <>
                    <span className="text-sm text-gray-400 line-through">
                      Rs. {originalPrice.toLocaleString()}
                    </span>
                    <span className="text-sm font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
                      Save Rs. {savings.toLocaleString()}
                    </span>
                  </>
                )}
              </div>
            </div>
            <button
              onClick={() => handleAddAll(allProducts)}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-xl transition-all hover:shadow-lg flex items-center gap-2"
            >
              <FaShoppingCart /> Add All to Cart
            </button>
          </div>
        </div>

        {/* Other Recommendations */}
        {rules.length > 1 && (
          <div className="mt-4">
            <p className="text-xs text-gray-400 mb-2">
              Other popular combinations:
            </p>
            <div className="flex flex-wrap gap-2">
              {rules.slice(1, 4).map((rule, idx) => {
                const antecedentProducts = rule.antecedentDetails || [];
                const consequentProducts = rule.consequentDetails || [];
                const products = [...antecedentProducts, ...consequentProducts];

                if (products.length === 0) return null;

                const productNames = products
                  .map((p) => p?.name || "Product")
                  .join(" + ");

                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedBundle({
                        products: products,
                        confidence: rule.confidence,
                        support: rule.support,
                      });
                    }}
                    className={`px-3 py-1.5 text-xs rounded-full border transition ${
                      selectedBundle?.products === products
                        ? "bg-green-600 text-white border-green-600"
                        : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
                    }`}
                  >
                    {productNames.length > 40
                      ? productNames.substring(0, 40) + "..."
                      : productNames}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 text-center text-xs text-gray-400 border-t border-gray-200 pt-4">
          <span>🤖 Powered by Apriori Algorithm • Real purchase patterns</span>
        </div>
      </div>
    </div>
  );
}
