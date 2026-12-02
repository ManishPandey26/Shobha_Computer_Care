// import React, { useState, useEffect } from "react";
// import { useAuth } from "../../contexts/AuthContext";

// const SUBCATEGORIES_BY_CATEGORY = {
//   Computers: [
//     "Desktop",
//     "All-in-One",
//     "Workstation",
//     "Mini PC",
//     "Gaming Desktop",
//   ],
//   Laptops: [
//     "Gaming Laptop",
//     "2-in-1 Convertible Laptop",
//     "Traditional Light Weight",
//     "Business Laptop",
//     "Ultrabook",
//   ],
//   Components: [
//     "CPU",
//     "GPU",
//     "RAM",
//     "Motherboard",
//     "Storage/SSD",
//     "PSU",
//     "Cooling Fan",
//     "Cabinet",
//   ],
//   Accessories: [
//     "Mouse",
//     "Keyboard",
//     "Laptop Cooler",
//     "Webcam",
//     "Gaming Controller",
//     "Speaker",
//     "Cooling Pad",
//     "Microphone",
//     "Monitor",
//     "Light",
//     "Hard Drive Enclosure",
//     "Headphone",
//     "USB Hub",
//   ],
//   Gaming: [
//     "Gaming Mouse",
//     "Gaming Keyboard",
//     "Gaming Chair",
//     "Gaming Monitor",
//     "Gaming Headset",
//     "Gaming Controller",
//   ],
//   "Apple Devices": [
//     "iPhone",
//     "iPad",
//     "MacBook",
//     "Apple Watch",
//     "AirPods",
//     "Mac Accessories",
//   ],
//   "New Arrivals": [
//     "New Laptops",
//     "New Components",
//     "New Accessories",
//     "New Gaming Gear",
//     "New Apple Products",
//   ],
// };

// export default function AdminProductList() {
//   const { token } = useAuth();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [editingProduct, setEditingProduct] = useState(null);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [page, setPage] = useState(1);
//   const [total, setTotal] = useState(0);
//   const [categories, setCategories] = useState([]);
//   const [viewingImage, setViewingImage] = useState(null);
//   const limit = 10;

//   // Edit form state
//   const [editFormData, setEditFormData] = useState({
//     name: "",
//     price: "",
//     oldPrice: "",
//     brand: "",
//     category: "",
//     subcategory: "",
//     stockQty: "",
//     description: "",
//   });
//   const [editImages, setEditImages] = useState([]);
//   const [uploading, setUploading] = useState(false);
//   const [editError, setEditError] = useState("");
//   const [editSuccess, setEditSuccess] = useState("");
//   const [subcategories, setSubcategories] = useState([]);

//   useEffect(() => {
//     fetchProducts();
//     fetchCategories();
//   }, [token, page]);

//   async function fetchCategories() {
//     try {
//       const res = await fetch("/api/categories");
//       const data = await res.json();
//       setCategories(Array.isArray(data) ? data : []);
//     } catch (err) {
//       console.error("Error fetching categories:", err);
//     }
//   }

//   // Update subcategories when category changes in edit form
//   useEffect(() => {
//     if (editFormData.category) {
//       const selectedCat = categories.find(
//         (c) => c.name === editFormData.category,
//       );
//       const catName = selectedCat?.name || editFormData.category;
//       setSubcategories(SUBCATEGORIES_BY_CATEGORY[catName] || []);
//     } else {
//       setSubcategories([]);
//     }
//   }, [editFormData.category, categories]);

//   async function fetchProducts() {
//     try {
//       setLoading(true);
//       setError("");
//       const res = await fetch(`/api/products?page=${page}&limit=${limit}`);
//       if (!res.ok) throw new Error("Failed to fetch products");
//       const data = await res.json();
//       setProducts(data.items || []);
//       setTotal(data.total || 0);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function handleDelete(productId) {
//     if (!window.confirm("Are you sure you want to delete this product?")) {
//       return;
//     }

//     try {
//       const res = await fetch(`/api/products/${productId}`, {
//         method: "DELETE",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (!res.ok) throw new Error("Failed to delete product");

//       setProducts(products.filter((p) => p._id !== productId));
//       alert("Product deleted successfully!");
//     } catch (err) {
//       alert(err.message);
//     }
//   }

//   // Open edit modal
//   const handleEditClick = (product) => {
//     setEditingProduct(product);
//     setEditFormData({
//       name: product.name || "",
//       price: product.price || "",
//       oldPrice: product.oldPrice || "",
//       brand: product.brand || "",
//       category: product.category || "",
//       subcategory: product.subcategory || "",
//       stockQty: product.stockQty || "",
//       description: product.description || "",
//     });
//     setEditImages(product.images || []);
//     setShowEditModal(true);
//     setEditError("");
//     setEditSuccess("");
//   };

//   // Handle edit form change
//   const handleEditChange = (e) => {
//     const { name, value } = e.target;
//     setEditFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // Handle image upload in edit modal
//   const handleEditImageUpload = async (e) => {
//     const files = Array.from(e.target.files);
//     if (files.length === 0) return;

//     setUploading(true);
//     setEditError("");

//     try {
//       for (const file of files) {
//         const formData = new FormData();
//         formData.append("image", file);

//         const res = await fetch("/api/products/upload", {
//           method: "POST",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//           body: formData,
//         });

//         if (!res.ok) throw new Error("Failed to upload image");

//         const data = await res.json();
//         setEditImages((prev) => [
//           ...prev,
//           {
//             url: data.url,
//             alt: file.name,
//             isPrimary: prev.length === 0,
//           },
//         ]);
//       }
//       setEditSuccess("Images uploaded successfully!");
//       setTimeout(() => setEditSuccess(""), 3000);
//     } catch (err) {
//       setEditError(err.message);
//     } finally {
//       setUploading(false);
//     }
//   };

//   // Remove image from edit modal
//   const handleRemoveEditImage = (index) => {
//     setEditImages((prev) => prev.filter((_, i) => i !== index));
//   };

//   // Submit edit
//   const handleEditSubmit = async (e) => {
//     e.preventDefault();
//     setEditError("");

//     try {
//       const updatedData = {
//         ...editFormData,
//         price: Number(editFormData.price),
//         oldPrice: editFormData.oldPrice ? Number(editFormData.oldPrice) : null,
//         stockQty: Number(editFormData.stockQty),
//         images: editImages,
//         inStock: Number(editFormData.stockQty) > 0,
//       };

//       const res = await fetch(`/api/products/${editingProduct._id}`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(updatedData),
//       });

//       if (!res.ok) {
//         const data = await res.json();
//         throw new Error(data.message || "Failed to update product");
//       }

//       const updatedProduct = await res.json();
//       setProducts(
//         products.map((p) =>
//           p._id === updatedProduct._id ? updatedProduct : p,
//         ),
//       );
//       setShowEditModal(false);
//       setEditingProduct(null);
//       setEditSuccess("Product updated successfully!");
//       setTimeout(() => setEditSuccess(""), 3000);
//       alert("Product updated successfully!");
//     } catch (err) {
//       setEditError(err.message);
//     }
//   };

//   // Get image URL or fallback
//   const getProductImage = (product) => {
//     if (product.images && product.images.length > 0 && product.images[0].url) {
//       return product.images[0].url;
//     }
//     const fallbackImages = {
//       Laptops: "💻",
//       Computers: "🖥️",
//       Components: "⚙️",
//       Accessories: "🎧",
//       Gaming: "🎮",
//       "Apple Devices": "🍎",
//       "New Arrivals": "✨",
//     };
//     return fallbackImages[product.category] || "📦";
//   };

//   // Open image viewer
//   const openImageViewer = (imageUrl, productName) => {
//     setViewingImage({ url: imageUrl, name: productName });
//   };

//   // Close image viewer
//   const closeImageViewer = () => {
//     setViewingImage(null);
//   };

//   if (loading) {
//     return (
//       <div className="text-center py-8 text-gray-400">Loading products...</div>
//     );
//   }

//   const totalPages = Math.ceil(total / limit);

//   return (
//     <div className="space-y-4">
//       {error && (
//         <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded">
//           {error}
//         </div>
//       )}

//       {products.length === 0 ? (
//         <div className="text-center py-12 text-gray-400">
//           <p className="text-xl">No products found</p>
//           <p className="text-sm mt-2">Create your first product!</p>
//         </div>
//       ) : (
//         <>
//           <div className="overflow-x-auto bg-slate-800/50 rounded-xl border border-slate-700">
//             <table className="w-full">
//               <thead className="bg-slate-700/50 border-b border-slate-700">
//                 <tr>
//                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
//                     Image
//                   </th>
//                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
//                     Product Name
//                   </th>
//                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
//                     Brand
//                   </th>
//                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
//                     Price
//                   </th>
//                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
//                     Stock
//                   </th>
//                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
//                     Status
//                   </th>
//                   <th className="px-4 py-3 text-center text-sm font-semibold text-gray-300">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {products.map((product) => {
//                   const imageSrc = getProductImage(product);
//                   const isEmoji =
//                     typeof imageSrc === "string" && imageSrc.length <= 2;

//                   return (
//                     <tr
//                       key={product._id}
//                       className="border-t border-slate-700/50 hover:bg-slate-700/30 transition-colors"
//                     >
//                       <td className="px-4 py-3">
//                         <div className="relative group">
//                           <div className="w-16 h-16 rounded-lg bg-slate-700/50 border border-slate-600 flex items-center justify-center overflow-hidden">
//                             {isEmoji ? (
//                               <span className="text-2xl">{imageSrc}</span>
//                             ) : (
//                               <img
//                                 src={imageSrc}
//                                 alt={product.name}
//                                 className="w-full h-full object-contain p-1"
//                                 onError={(e) => {
//                                   e.target.style.display = "none";
//                                   e.target.parentElement.innerHTML =
//                                     '<span class="text-2xl">📦</span>';
//                                 }}
//                               />
//                             )}
//                           </div>

//                           {/* Eye icon overlay - only show if not emoji */}
//                           {!isEmoji && (
//                             <button
//                               onClick={() =>
//                                 openImageViewer(imageSrc, product.name)
//                               }
//                               className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center"
//                             >
//                               <div className="bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-all">
//                                 <svg
//                                   className="w-5 h-5 text-white"
//                                   fill="none"
//                                   stroke="currentColor"
//                                   viewBox="0 0 24 24"
//                                 >
//                                   <path
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                     strokeWidth={2}
//                                     d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                                   />
//                                   <path
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                     strokeWidth={2}
//                                     d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
//                                   />
//                                 </svg>
//                               </div>
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                       <td className="px-4 py-3 font-medium text-white">
//                         {product.name}
//                       </td>
//                       <td className="px-4 py-3 text-gray-300">
//                         {product.brand || "N/A"}
//                       </td>
//                       <td className="px-4 py-3 font-semibold text-emerald-400">
//                         Rs. {product.price?.toLocaleString()}
//                       </td>
//                       <td className="px-4 py-3">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${
//                             product.stockQty > 0
//                               ? "bg-emerald-500/20 text-emerald-400"
//                               : "bg-red-500/20 text-red-400"
//                           }`}
//                         >
//                           {product.stockQty}
//                         </span>
//                       </td>
//                       <td className="px-4 py-3">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-medium ${
//                             product.inStock
//                               ? "bg-blue-500/20 text-blue-400"
//                               : "bg-gray-500/20 text-gray-400"
//                           }`}
//                         >
//                           {product.inStock ? "✅ In Stock" : "❌ Out of Stock"}
//                         </span>
//                       </td>
//                       <td className="px-4 py-3">
//                         <div className="flex items-center justify-center gap-2">
//                           <button
//                             onClick={() => handleEditClick(product)}
//                             className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
//                           >
//                             Edit
//                           </button>
//                           <button
//                             onClick={() => handleDelete(product._id)}
//                             className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
//                           >
//                             Delete
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>

//           {/* Pagination */}
//           <div className="flex items-center justify-between mt-4">
//             <div className="text-sm text-gray-400">
//               Showing {Math.min((page - 1) * limit + 1, total)} to{" "}
//               {Math.min(page * limit, total)} of {total} products
//             </div>
//             <div className="flex gap-2">
//               <button
//                 onClick={() => setPage(Math.max(1, page - 1))}
//                 disabled={page === 1}
//                 className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 hover:bg-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//               >
//                 Previous
//               </button>
//               <span className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 bg-slate-800/50">
//                 Page {page} of {totalPages}
//               </span>
//               <button
//                 onClick={() => setPage(Math.min(totalPages, page + 1))}
//                 disabled={page === totalPages}
//                 className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 hover:bg-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         </>
//       )}

//       {/* Image Viewer Modal - Full Screen */}
//       {viewingImage && (
//         <div
//           className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"
//           onClick={closeImageViewer}
//         >
//           <div className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center">
//             <button
//               onClick={closeImageViewer}
//               className="absolute top-4 right-4 text-white/70 hover:text-white text-3xl transition-colors z-10 bg-black/50 rounded-full w-12 h-12 flex items-center justify-center hover:bg-black/70"
//             >
//               ✕
//             </button>

//             <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-4 max-w-full max-h-[85vh] overflow-hidden">
//               <img
//                 src={viewingImage.url}
//                 alt={viewingImage.name}
//                 className="max-w-full max-h-[75vh] object-contain rounded-lg"
//                 onClick={(e) => e.stopPropagation()}
//               />
//               <div className="mt-3 text-center">
//                 <p className="text-white font-semibold text-lg">
//                   {viewingImage.name}
//                 </p>
//                 <p className="text-gray-400 text-sm">
//                   Click anywhere outside to close
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Modal with Image Upload */}
//       {showEditModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
//           <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="p-6">
//               <div className="flex items-center justify-between mb-6">
//                 <h3 className="text-xl font-bold text-white">
//                   ✏️ Edit Product
//                 </h3>
//                 <button
//                   onClick={() => {
//                     setShowEditModal(false);
//                     setEditingProduct(null);
//                   }}
//                   className="text-gray-400 hover:text-white transition-colors text-2xl"
//                 >
//                   ✕
//                 </button>
//               </div>

//               {editError && (
//                 <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded mb-4">
//                   {editError}
//                 </div>
//               )}

//               {editSuccess && (
//                 <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-200 px-4 py-3 rounded mb-4">
//                   {editSuccess}
//                 </div>
//               )}

//               <form onSubmit={handleEditSubmit} className="space-y-4">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-1">
//                       Product Name *
//                     </label>
//                     <input
//                       type="text"
//                       name="name"
//                       value={editFormData.name}
//                       onChange={handleEditChange}
//                       className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-1">
//                       Brand
//                     </label>
//                     <input
//                       type="text"
//                       name="brand"
//                       value={editFormData.brand}
//                       onChange={handleEditChange}
//                       className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-1">
//                       Price (Rs.) *
//                     </label>
//                     <input
//                       type="number"
//                       name="price"
//                       value={editFormData.price}
//                       onChange={handleEditChange}
//                       className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-1">
//                       Old Price (Rs.)
//                     </label>
//                     <input
//                       type="number"
//                       name="oldPrice"
//                       value={editFormData.oldPrice}
//                       onChange={handleEditChange}
//                       className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-1">
//                       Category *
//                     </label>
//                     <select
//                       name="category"
//                       value={editFormData.category}
//                       onChange={handleEditChange}
//                       className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//                       required
//                     >
//                       <option value="">Select Category</option>
//                       {categories.map((cat) => (
//                         <option key={cat._id} value={cat.name}>
//                           {cat.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-1">
//                       Subcategory
//                     </label>
//                     <select
//                       name="subcategory"
//                       value={editFormData.subcategory}
//                       onChange={handleEditChange}
//                       className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 disabled:opacity-50"
//                       disabled={!editFormData.category}
//                     >
//                       <option value="">Select Subcategory</option>
//                       {subcategories.map((sub) => (
//                         <option key={sub} value={sub}>
//                           {sub}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-1">
//                     Stock Quantity *
//                   </label>
//                   <input
//                     type="number"
//                     name="stockQty"
//                     value={editFormData.stockQty}
//                     onChange={handleEditChange}
//                     className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-1">
//                     Description
//                   </label>
//                   <textarea
//                     name="description"
//                     value={editFormData.description}
//                     onChange={handleEditChange}
//                     rows="3"
//                     className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
//                   />
//                 </div>

//                 {/* Image Upload Section in Edit Modal */}
//                 <div className="border-t border-slate-700 pt-4">
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Product Images
//                   </label>

//                   <div className="border-2 border-dashed border-slate-700 rounded-xl p-4 text-center hover:border-emerald-500/50 transition-all">
//                     <input
//                       type="file"
//                       multiple
//                       accept="image/*"
//                       onChange={handleEditImageUpload}
//                       disabled={uploading}
//                       className="hidden"
//                       id="edit-image-upload"
//                     />
//                     <label
//                       htmlFor="edit-image-upload"
//                       className="cursor-pointer block"
//                     >
//                       <div className="flex flex-col items-center gap-2">
//                         <span className="text-2xl">📤</span>
//                         <p className="text-white text-sm font-medium">
//                           {uploading
//                             ? "Uploading..."
//                             : "Click to upload new images"}
//                         </p>
//                         <p className="text-xs text-gray-500">
//                           PNG, JPG, GIF up to 5MB
//                         </p>
//                       </div>
//                     </label>
//                   </div>

//                   {/* Existing Images Preview */}
//                   {editImages.length > 0 && (
//                     <div className="mt-4">
//                       <h4 className="text-sm font-medium text-gray-300 mb-2">
//                         Images ({editImages.length})
//                       </h4>
//                       <div className="grid grid-cols-4 gap-3">
//                         {editImages.map((img, idx) => (
//                           <div key={idx} className="relative group">
//                             <img
//                               src={img.url}
//                               alt={img.alt || "Product image"}
//                               className="w-full h-24 object-cover rounded-lg border border-slate-700"
//                             />
//                             <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
//                               <button
//                                 type="button"
//                                 onClick={() => window.open(img.url, "_blank")}
//                                 className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded-lg text-xs font-medium transition-colors"
//                               >
//                                 🔍 View
//                               </button>
//                               <button
//                                 type="button"
//                                 onClick={() => handleRemoveEditImage(idx)}
//                                 className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded-lg text-xs font-medium transition-colors"
//                               >
//                                 ✕
//                               </button>
//                             </div>
//                             {img.isPrimary && (
//                               <span className="absolute top-1 left-1 bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
//                                 Primary
//                               </span>
//                             )}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 <div className="flex gap-3 pt-4 border-t border-slate-700">
//                   <button
//                     type="submit"
//                     className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors"
//                   >
//                     💾 Update Product
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setShowEditModal(false);
//                       setEditingProduct(null);
//                     }}
//                     className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-colors"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";

const SUBCATEGORIES_BY_CATEGORY = {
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

export default function AdminProductList() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState([]);
  const [viewingImage, setViewingImage] = useState(null);
  const limit = 10;

  // Edit form state
  const [editFormData, setEditFormData] = useState({
    name: "",
    price: "",
    oldPrice: "",
    brand: "",
    category: "",
    subcategory: "",
    stockQty: "",
    description: "",
  });
  const [editImages, setEditImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState("");
  const [subcategories, setSubcategories] = useState([]);

  // ✅ SPECS STATE FOR EDIT MODAL
  const [specKey, setSpecKey] = useState("");
  const [specValue, setSpecValue] = useState("");
  const [specsList, setSpecsList] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [token, page]);

  async function fetchCategories() {
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  }

  // Update subcategories when category changes in edit form
  useEffect(() => {
    if (editFormData.category) {
      const selectedCat = categories.find(
        (c) => c.name === editFormData.category,
      );
      const catName = selectedCat?.name || editFormData.category;
      setSubcategories(SUBCATEGORIES_BY_CATEGORY[catName] || []);
    } else {
      setSubcategories([]);
    }
  }, [editFormData.category, categories]);

  async function fetchProducts() {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(`/api/products?page=${page}&limit=${limit}`);
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      setProducts(data.items || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(productId) {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to delete product");

      setProducts(products.filter((p) => p._id !== productId));
      alert("Product deleted successfully!");
    } catch (err) {
      alert(err.message);
    }
  }

  // ✅ Open edit modal with specs
  const handleEditClick = (product) => {
    setEditingProduct(product);
    setEditFormData({
      name: product.name || "",
      price: product.price || "",
      oldPrice: product.oldPrice || "",
      brand: product.brand || "",
      category: product.category || "",
      subcategory: product.subcategory || "",
      stockQty: product.stockQty || "",
      description: product.description || "",
    });
    setEditImages(product.images || []);

    // ✅ Load existing specs into the specs list
    const specsArray = [];
    if (product.specs && typeof product.specs === "object") {
      Object.entries(product.specs).forEach(([key, value]) => {
        specsArray.push({ key, value });
      });
    }
    setSpecsList(specsArray);

    setShowEditModal(true);
    setEditError("");
    setEditSuccess("");
  };

  // Handle edit form change
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Add specification to list
  const addSpecification = () => {
    if (specKey.trim() && specValue.trim()) {
      setSpecsList([
        ...specsList,
        { key: specKey.trim(), value: specValue.trim() },
      ]);
      setSpecKey("");
      setSpecValue("");
    }
  };

  // ✅ Remove specification from list
  const removeSpecification = (index) => {
    setSpecsList(specsList.filter((_, i) => i !== index));
  };

  // Handle image upload in edit modal
  const handleEditImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    setEditError("");

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append("image", file);

        const res = await fetch("/api/products/upload", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        if (!res.ok) throw new Error("Failed to upload image");

        const data = await res.json();
        setEditImages((prev) => [
          ...prev,
          {
            url: data.url,
            alt: file.name,
            isPrimary: prev.length === 0,
          },
        ]);
      }
      setEditSuccess("Images uploaded successfully!");
      setTimeout(() => setEditSuccess(""), 3000);
    } catch (err) {
      setEditError(err.message);
    } finally {
      setUploading(false);
    }
  };

  // Remove image from edit modal
  const handleRemoveEditImage = (index) => {
    setEditImages((prev) => prev.filter((_, i) => i !== index));
  };

  // ✅ Submit edit with specs
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditError("");

    try {
      // ✅ Convert specs list to object
      const specsObject = {};
      specsList.forEach((spec) => {
        specsObject[spec.key] = spec.value;
      });

      const updatedData = {
        ...editFormData,
        price: Number(editFormData.price),
        oldPrice: editFormData.oldPrice ? Number(editFormData.oldPrice) : null,
        stockQty: Number(editFormData.stockQty),
        images: editImages,
        specs: specsObject, // ✅ Include specs
        inStock: Number(editFormData.stockQty) > 0,
      };

      const res = await fetch(`/api/products/${editingProduct._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to update product");
      }

      const updatedProduct = await res.json();
      setProducts(
        products.map((p) =>
          p._id === updatedProduct._id ? updatedProduct : p,
        ),
      );
      setShowEditModal(false);
      setEditingProduct(null);
      setEditSuccess("Product updated successfully!");
      setTimeout(() => setEditSuccess(""), 3000);
      alert("Product updated successfully!");
    } catch (err) {
      setEditError(err.message);
    }
  };

  // Get image URL or fallback
  const getProductImage = (product) => {
    if (product.images && product.images.length > 0 && product.images[0].url) {
      return product.images[0].url;
    }
    const fallbackImages = {
      Laptops: "💻",
      Computers: "🖥️",
      Components: "⚙️",
      Accessories: "🎧",
      Gaming: "🎮",
      "Apple Devices": "🍎",
      "New Arrivals": "✨",
    };
    return fallbackImages[product.category] || "📦";
  };

  // Open image viewer
  const openImageViewer = (imageUrl, productName) => {
    setViewingImage({ url: imageUrl, name: productName });
  };

  // Close image viewer
  const closeImageViewer = () => {
    setViewingImage(null);
  };

  if (loading) {
    return (
      <div className="text-center py-8 text-gray-400">Loading products...</div>
    );
  }

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-4">
      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {products.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-xl">No products found</p>
          <p className="text-sm mt-2">Create your first product!</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto bg-slate-800/50 rounded-xl border border-slate-700">
            <table className="w-full">
              <thead className="bg-slate-700/50 border-b border-slate-700">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                    Image
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                    Product Name
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                    Brand
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                    Price
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                    Stock
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                    Status
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const imageSrc = getProductImage(product);
                  const isEmoji =
                    typeof imageSrc === "string" && imageSrc.length <= 2;

                  return (
                    <tr
                      key={product._id}
                      className="border-t border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="relative group">
                          <div className="w-16 h-16 rounded-lg bg-slate-700/50 border border-slate-600 flex items-center justify-center overflow-hidden">
                            {isEmoji ? (
                              <span className="text-2xl">{imageSrc}</span>
                            ) : (
                              <img
                                src={imageSrc}
                                alt={product.name}
                                className="w-full h-full object-contain p-1"
                                onError={(e) => {
                                  e.target.style.display = "none";
                                  e.target.parentElement.innerHTML =
                                    '<span class="text-2xl">📦</span>';
                                }}
                              />
                            )}
                          </div>

                          {!isEmoji && (
                            <button
                              onClick={() =>
                                openImageViewer(imageSrc, product.name)
                              }
                              className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center"
                            >
                              <div className="bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-all">
                                <svg
                                  className="w-5 h-5 text-white"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                  />
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                  />
                                </svg>
                              </div>
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-white">
                        {product.name}
                      </td>
                      <td className="px-4 py-3 text-gray-300">
                        {product.brand || "N/A"}
                      </td>
                      <td className="px-4 py-3 font-semibold text-emerald-400">
                        Rs. {product.price?.toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            product.stockQty > 0
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {product.stockQty}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            product.inStock
                              ? "bg-blue-500/20 text-blue-400"
                              : "bg-gray-500/20 text-gray-400"
                          }`}
                        >
                          {product.inStock ? "✅ In Stock" : "❌ Out of Stock"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEditClick(product)}
                            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-gray-400">
              Showing {Math.min((page - 1) * limit + 1, total)} to{" "}
              {Math.min(page * limit, total)} of {total} products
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
        </>
      )}

      {/* Image Viewer Modal - Full Screen */}
      {viewingImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={closeImageViewer}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center">
            <button
              onClick={closeImageViewer}
              className="absolute top-4 right-4 text-white/70 hover:text-white text-3xl transition-colors z-10 bg-black/50 rounded-full w-12 h-12 flex items-center justify-center hover:bg-black/70"
            >
              ✕
            </button>

            <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-4 max-w-full max-h-[85vh] overflow-hidden">
              <img
                src={viewingImage.url}
                alt={viewingImage.name}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="mt-3 text-center">
                <p className="text-white font-semibold text-lg">
                  {viewingImage.name}
                </p>
                <p className="text-gray-400 text-sm">
                  Click anywhere outside to close
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal with Image Upload AND Specs */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">
                  ✏️ Edit Product
                </h3>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingProduct(null);
                  }}
                  className="text-gray-400 hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              {editError && (
                <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded mb-4">
                  {editError}
                </div>
              )}

              {editSuccess && (
                <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-200 px-4 py-3 rounded mb-4">
                  {editSuccess}
                </div>
              )}

              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={editFormData.name}
                      onChange={handleEditChange}
                      className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Brand
                    </label>
                    <input
                      type="text"
                      name="brand"
                      value={editFormData.brand}
                      onChange={handleEditChange}
                      className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Price (Rs.) *
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={editFormData.price}
                      onChange={handleEditChange}
                      className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Old Price (Rs.)
                    </label>
                    <input
                      type="number"
                      name="oldPrice"
                      value={editFormData.oldPrice}
                      onChange={handleEditChange}
                      className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={editFormData.category}
                      onChange={handleEditChange}
                      className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat._id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Subcategory
                    </label>
                    <select
                      name="subcategory"
                      value={editFormData.subcategory}
                      onChange={handleEditChange}
                      className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                      disabled={!editFormData.category}
                    >
                      <option value="">Select Subcategory</option>
                      {subcategories.map((sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    name="stockQty"
                    value={editFormData.stockQty}
                    onChange={handleEditChange}
                    className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={editFormData.description}
                    onChange={handleEditChange}
                    rows="3"
                    className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* ✅ SPECIFICATIONS SECTION IN EDIT MODAL */}
                <div className="border-t border-slate-700 pt-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Technical Specifications
                  </label>

                  {/* Add Spec Row */}
                  <div className="flex gap-3 mb-3">
                    <input
                      type="text"
                      value={specKey}
                      onChange={(e) => setSpecKey(e.target.value)}
                      placeholder="Spec name (e.g., Processor)"
                      className="flex-1 p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                    />
                    <input
                      type="text"
                      value={specValue}
                      onChange={(e) => setSpecValue(e.target.value)}
                      placeholder="Value (e.g., Intel Core i7)"
                      className="flex-1 p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={addSpecification}
                      className="px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors whitespace-nowrap"
                    >
                      ➕ Add
                    </button>
                  </div>

                  {/* Specs List */}
                  {specsList.length > 0 && (
                    <div className="mt-3">
                      <h4 className="text-sm font-medium text-gray-300 mb-2">
                        Added Specifications
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {specsList.map((spec, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-2"
                          >
                            <div>
                              <span className="text-sm font-medium text-gray-300">
                                {spec.key}:
                              </span>
                              <span className="text-sm text-white ml-2">
                                {spec.value}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeSpecification(idx)}
                              className="text-red-400 hover:text-red-300 transition-colors"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Image Upload Section */}
                <div className="border-t border-slate-700 pt-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Product Images
                  </label>

                  <div className="border-2 border-dashed border-slate-700 rounded-xl p-4 text-center hover:border-emerald-500/50 transition-all">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleEditImageUpload}
                      disabled={uploading}
                      className="hidden"
                      id="edit-image-upload"
                    />
                    <label
                      htmlFor="edit-image-upload"
                      className="cursor-pointer block"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl">📤</span>
                        <p className="text-white text-sm font-medium">
                          {uploading
                            ? "Uploading..."
                            : "Click to upload new images"}
                        </p>
                        <p className="text-xs text-gray-500">
                          PNG, JPG, GIF up to 5MB
                        </p>
                      </div>
                    </label>
                  </div>

                  {/* Existing Images Preview */}
                  {editImages.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-gray-300 mb-2">
                        Images ({editImages.length})
                      </h4>
                      <div className="grid grid-cols-4 gap-3">
                        {editImages.map((img, idx) => (
                          <div key={idx} className="relative group">
                            <img
                              src={img.url}
                              alt={img.alt || "Product image"}
                              className="w-full h-24 object-cover rounded-lg border border-slate-700"
                            />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                              <button
                                type="button"
                                onClick={() => window.open(img.url, "_blank")}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded-lg text-xs font-medium transition-colors"
                              >
                                🔍 View
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveEditImage(idx)}
                                className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded-lg text-xs font-medium transition-colors"
                              >
                                ✕
                              </button>
                            </div>
                            {img.isPrimary && (
                              <span className="absolute top-1 left-1 bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                                Primary
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-700">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors"
                  >
                    💾 Update Product
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditModal(false);
                      setEditingProduct(null);
                    }}
                    className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
