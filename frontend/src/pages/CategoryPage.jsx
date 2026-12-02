// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";

// export default function CategoryPage() {
//   const { categorySlug } = useParams();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const categoryNames = {
//     laptops: "🖥️ Laptops",
//     desktops: "🖲️ Desktops",
//     monitors: "📺 Monitors",
//     keyboards: "⌨️ Keyboards",
//     mouse: "🖱️ Mouse",
//     printers: "🖨️ Printers",
//     "networking-devices": "🌐 Networking Devices",
//     accessories: "🎧 Accessories",
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, [categorySlug]);

//   async function fetchProducts() {
//     try {
//       setLoading(true);
//       setError("");
//       const res = await fetch(
//         `/api/products?category=${categorySlug}&limit=100`,
//       );
//       if (!res.ok) throw new Error("Failed to fetch products");
//       const data = await res.json();
//       setProducts(data.items || []);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   const categoryTitle = categoryNames[categorySlug] || categorySlug;

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center py-20">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto"></div>
//             <p className="mt-4 text-gray-400">Loading products...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950 text-white">
//       {/* Header */}
//       <div className="bg-gradient-to-r from-amber-500 to-amber-600 py-12">
//         <div className="max-w-7xl mx-auto px-6">
//           <h1 className="text-4xl font-bold mb-2">{categoryTitle}</h1>
//           <p className="text-amber-100">{products.length} products available</p>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="max-w-7xl mx-auto px-6 py-12">
//         {error && (
//           <div className="bg-red-500/20 border border-red-500 text-red-200 px-6 py-4 rounded-lg mb-6">
//             {error}
//           </div>
//         )}

//         {products.length === 0 ? (
//           <div className="text-center py-20">
//             <p className="text-2xl text-gray-400 mb-4">No products found</p>
//             <p className="text-gray-500">
//               Check back soon for {categoryTitle}!
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {products.map((product) => (
//               <div
//                 key={product._id}
//                 className="bg-slate-800 rounded-lg overflow-hidden hover:shadow-xl transition-all hover:scale-105 group"
//               >
//                 {/* Product Image */}
//                 <div className="relative h-48 bg-slate-700 overflow-hidden">
//                   {product.images && product.images.length > 0 ? (
//                     <img
//                       src={product.images[0].url}
//                       alt={product.name}
//                       className="w-full h-full object-cover group-hover:scale-110 transition-transform"
//                     />
//                   ) : (
//                     <div className="w-full h-full flex items-center justify-center text-gray-500">
//                       No image
//                     </div>
//                   )}

//                   {/* Stock Badge */}
//                   <div className="absolute top-3 right-3">
//                     <span
//                       className={`px-3 py-1 rounded-full text-xs font-bold ${
//                         product.stockQty > 0
//                           ? "bg-green-500/80 text-white"
//                           : "bg-red-500/80 text-white"
//                       }`}
//                     >
//                       {product.stockQty > 0 ? `In Stock` : "Out of Stock"}
//                     </span>
//                   </div>
//                 </div>

//                 {/* Product Info */}
//                 <div className="p-4">
//                   <h3 className="font-bold text-lg mb-1 line-clamp-2">
//                     {product.name}
//                   </h3>
//                   <p className="text-gray-400 text-sm mb-2">{product.brand}</p>

//                   {/* Price */}
//                   <div className="mb-3">
//                     <div className="flex items-baseline gap-2">
//                       <span className="text-2xl font-bold text-amber-400">
//                         Rs. {product.price?.toLocaleString()}
//                       </span>
//                       {product.oldPrice && (
//                         <span className="text-sm text-gray-500 line-through">
//                           Rs. {product.oldPrice?.toLocaleString()}
//                         </span>
//                       )}
//                     </div>
//                   </div>

//                   {/* Description */}
//                   <p className="text-gray-400 text-sm mb-3 line-clamp-2">
//                     {product.shortDesc}
//                   </p>

//                   {/* Stock Info */}
//                   <div className="text-xs text-gray-500 mb-3">
//                     Stock: {product.stockQty} units
//                   </div>

//                   {/* Button */}
//                   <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 rounded-lg transition-colors">
//                     View Details
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
