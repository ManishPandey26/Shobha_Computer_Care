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

// export default function ProductFormAdmin() {
//   const { token } = useAuth();
//   const [formData, setFormData] = useState({
//     name: "",
//     shortDesc: "",
//     longDesc: "",
//     price: "",
//     oldPrice: "",
//     category: "",
//     subcategory: "",
//     brand: "",
//     stockQty: "",
//     sku: "",
//     warranty: "",
//     specs: {}, // ✅ ADD THIS
//   });
//   const [images, setImages] = useState([]);
//   const [uploading, setUploading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [categories, setCategories] = useState([]);
//   const [subcategories, setSubcategories] = useState([]);

//   // Add specs input fields state
//   const [specKey, setSpecKey] = useState("");
//   const [specValue, setSpecValue] = useState("");
//   const [specsList, setSpecsList] = useState([]);

//   useEffect(() => {
//     fetchCategories();
//   }, [token]);

//   useEffect(() => {
//     if (formData.category) {
//       const selectedCat = categories.find((c) => c._id === formData.category);
//       const catName = selectedCat?.name || formData.category;
//       setSubcategories(SUBCATEGORIES_BY_CATEGORY[catName] || []);
//       setFormData((prev) => ({ ...prev, subcategory: "" }));
//     } else {
//       setSubcategories([]);
//     }
//   }, [formData.category, categories]);

//   async function fetchCategories() {
//     try {
//       const res = await fetch("/api/categories");
//       const data = await res.json();
//       setCategories(Array.isArray(data) ? data : []);
//     } catch (err) {
//       console.error("Error fetching categories:", err);
//     }
//   }

//   async function handleImageUpload(e) {
//     const files = Array.from(e.target.files);
//     if (files.length === 0) return;

//     setUploading(true);
//     setError("");

//     try {
//       for (const file of files) {
//         const formDataUpload = new FormData();
//         formDataUpload.append("image", file);

//         const res = await fetch("/api/products/upload", {
//           method: "POST",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//           body: formDataUpload,
//         });

//         if (!res.ok) throw new Error("Failed to upload image");

//         const data = await res.json();
//         setImages((prev) => [
//           ...prev,
//           {
//             url: data.url,
//             alt: file.name,
//             isPrimary: prev.length === 0,
//           },
//         ]);
//       }
//       setSuccess("Images uploaded successfully!");
//       setTimeout(() => setSuccess(""), 3000);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setUploading(false);
//     }
//   }

//   function handleRemoveImage(index) {
//     const newImages = images.filter((_, i) => i !== index);
//     setImages(newImages);
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     if (
//       !formData.name ||
//       !formData.price ||
//       !formData.category ||
//       !formData.stockQty
//     ) {
//       setError("Please fill in all required fields");
//       return;
//     }

//     try {
//       setLoading(true);

//       const categoryObj = categories.find((c) => c._id === formData.category);
//       const categoryName = categoryObj?.name || formData.category;

//       const productData = {
//         name: formData.name,
//         shortDesc: formData.shortDesc,
//         longDesc: formData.longDesc,
//         price: Number(formData.price),
//         oldPrice: formData.oldPrice ? Number(formData.oldPrice) : null,
//         category: categoryName,
//         subcategory: formData.subcategory || null,
//         brand: formData.brand,
//         stockQty: Number(formData.stockQty),
//         sku: formData.sku,
//         warranty: formData.warranty,
//         images: images,
//         inStock: Number(formData.stockQty) > 0,
//       };

//       const res = await fetch("/api/products", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(productData),
//       });

//       if (!res.ok) {
//         const data = await res.json();
//         throw new Error(data.message || "Failed to create product");
//       }

//       setSuccess("Product created successfully!");
//       setFormData({
//         name: "",
//         shortDesc: "",
//         longDesc: "",
//         price: "",
//         oldPrice: "",
//         category: "",
//         subcategory: "",
//         brand: "",
//         stockQty: "",
//         sku: "",
//         warranty: "",
//       });
//       setImages([]);

//       setTimeout(() => {
//         window.location.reload();
//       }, 2000);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h2 className="text-2xl font-bold text-white">➕ Add New Product</h2>
//           <p className="text-gray-400 text-sm mt-1">
//             Create a new product for your store
//           </p>
//         </div>
//         <div className="flex items-center gap-3">
//           <span className="text-xs text-gray-500">
//             Required fields marked with *
//           </span>
//         </div>
//       </div>

//       {/* Alerts */}
//       {error && (
//         <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-xl flex items-center gap-2">
//           <span className="text-xl">❌</span>
//           {error}
//         </div>
//       )}

//       {success && (
//         <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-200 px-4 py-3 rounded-xl flex items-center gap-2">
//           <span className="text-xl">✅</span>
//           {success}
//         </div>
//       )}

//       {/* Basic Information */}
//       <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
//         <div className="px-6 py-4 bg-slate-700/50 border-b border-slate-700">
//           <h3 className="text-lg font-bold text-white flex items-center gap-2">
//             <span className="text-emerald-400">📝</span> Basic Information
//           </h3>
//           <p className="text-sm text-gray-400 mt-1">
//             Enter the basic details of your product
//           </p>
//         </div>

//         <div className="p-6 space-y-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                 Product Name <span className="text-red-400">*</span>
//               </label>
//               <input
//                 type="text"
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//                 placeholder="e.g., Dell XPS 13 Laptop"
//                 className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                 Brand
//               </label>
//               <input
//                 type="text"
//                 value={formData.brand}
//                 onChange={(e) =>
//                   setFormData({ ...formData, brand: e.target.value })
//                 }
//                 placeholder="e.g., Dell, HP, Lenovo"
//                 className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-300 mb-1.5">
//               Short Description
//             </label>
//             <input
//               type="text"
//               value={formData.shortDesc}
//               onChange={(e) =>
//                 setFormData({ ...formData, shortDesc: e.target.value })
//               }
//               placeholder="Brief product description for listing"
//               className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-300 mb-1.5">
//               Long Description
//             </label>
//             <textarea
//               value={formData.longDesc}
//               onChange={(e) =>
//                 setFormData({ ...formData, longDesc: e.target.value })
//               }
//               placeholder="Detailed product description for product page"
//               rows="4"
//               className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all resize-none"
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                 SKU (Stock Keeping Unit)
//               </label>
//               <input
//                 type="text"
//                 value={formData.sku}
//                 onChange={(e) =>
//                   setFormData({ ...formData, sku: e.target.value })
//                 }
//                 placeholder="e.g., DELL-XPS13-001"
//                 className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                 Warranty
//               </label>
//               <input
//                 type="text"
//                 value={formData.warranty}
//                 onChange={(e) =>
//                   setFormData({ ...formData, warranty: e.target.value })
//                 }
//                 placeholder="e.g., 1 Year"
//                 className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Pricing & Stock */}
//       <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
//         <div className="px-6 py-4 bg-slate-700/50 border-b border-slate-700">
//           <h3 className="text-lg font-bold text-white flex items-center gap-2">
//             <span className="text-emerald-400">💰</span> Pricing & Stock
//           </h3>
//           <p className="text-sm text-gray-400 mt-1">
//             Set the price and inventory details
//           </p>
//         </div>

//         <div className="p-6">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                 Price (Rs.) <span className="text-red-400">*</span>
//               </label>
//               <div className="relative">
//                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
//                   Rs.
//                 </span>
//                 <input
//                   type="number"
//                   value={formData.price}
//                   onChange={(e) =>
//                     setFormData({ ...formData, price: e.target.value })
//                   }
//                   placeholder="0"
//                   className="w-full p-3 pl-10 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
//                   required
//                 />
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                 Old Price (Rs.)
//               </label>
//               <div className="relative">
//                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
//                   Rs.
//                 </span>
//                 <input
//                   type="number"
//                   value={formData.oldPrice}
//                   onChange={(e) =>
//                     setFormData({ ...formData, oldPrice: e.target.value })
//                   }
//                   placeholder="0 (optional)"
//                   className="w-full p-3 pl-10 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
//                 />
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                 Stock Quantity <span className="text-red-400">*</span>
//               </label>
//               <input
//                 type="number"
//                 value={formData.stockQty}
//                 onChange={(e) =>
//                   setFormData({ ...formData, stockQty: e.target.value })
//                 }
//                 placeholder="0"
//                 className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
//                 required
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Category & Subcategory */}
//       <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
//         <div className="px-6 py-4 bg-slate-700/50 border-b border-slate-700">
//           <h3 className="text-lg font-bold text-white flex items-center gap-2">
//             <span className="text-emerald-400">📂</span> Category & Subcategory
//           </h3>
//           <p className="text-sm text-gray-400 mt-1">
//             Where should this product appear?
//           </p>
//         </div>

//         <div className="p-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                 Category <span className="text-red-400">*</span>
//               </label>
//               <select
//                 value={formData.category}
//                 onChange={(e) =>
//                   setFormData({ ...formData, category: e.target.value })
//                 }
//                 className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all appearance-none"
//                 required
//               >
//                 <option value="">-- Select a Category --</option>
//                 {categories.map((cat) => (
//                   <option key={cat._id} value={cat._id}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1.5">
//                 Subcategory{" "}
//                 <span className="text-gray-500 text-xs">(Optional)</span>
//               </label>
//               <select
//                 value={formData.subcategory}
//                 onChange={(e) =>
//                   setFormData({ ...formData, subcategory: e.target.value })
//                 }
//                 className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
//                 disabled={!formData.category}
//               >
//                 <option value="">-- Select Subcategory --</option>
//                 {subcategories.map((sub) => (
//                   <option key={sub} value={sub}>
//                     {sub}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>
//           <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
//             <span className="text-emerald-400">ℹ️</span>
//             The product will appear in this category section on the website
//           </p>
//         </div>
//       </div>

//       {/* Image Upload */}
//       <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
//         <div className="px-6 py-4 bg-slate-700/50 border-b border-slate-700">
//           <h3 className="text-lg font-bold text-white flex items-center gap-2">
//             <span className="text-emerald-400">🖼️</span> Product Images
//           </h3>
//           <p className="text-sm text-gray-400 mt-1">Upload product images</p>
//         </div>

//         <div className="p-6">
//           <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-emerald-500/50 transition-all">
//             <input
//               type="file"
//               multiple
//               accept="image/*"
//               onChange={handleImageUpload}
//               disabled={uploading}
//               className="hidden"
//               id="image-upload"
//             />
//             <label htmlFor="image-upload" className="cursor-pointer block">
//               <div className="flex flex-col items-center gap-3">
//                 <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center">
//                   <span className="text-3xl">📤</span>
//                 </div>
//                 <div>
//                   <p className="text-white font-medium">
//                     {uploading ? "Uploading..." : "Click to upload images"}
//                   </p>
//                   <p className="text-sm text-gray-500 mt-1">
//                     PNG, JPG, GIF up to 5MB
//                   </p>
//                 </div>
//               </div>
//             </label>
//           </div>

//           {images.length > 0 && (
//             <div className="mt-4">
//               <h4 className="font-semibold text-white mb-3">
//                 Uploaded Images ({images.length})
//               </h4>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 {images.map((img, idx) => (
//                   <div key={idx} className="relative group">
//                     <img
//                       src={img.url}
//                       alt={img.alt}
//                       className="w-full h-32 object-cover rounded-lg border border-slate-700"
//                     />
//                     <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
//                       <button
//                         type="button"
//                         onClick={() => handleRemoveImage(idx)}
//                         className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
//                       >
//                         Remove
//                       </button>
//                     </div>
//                     {img.isPrimary && (
//                       <span className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
//                         Primary
//                       </span>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Submit Buttons */}
//       <div className="flex gap-4 pt-4 border-t border-slate-700">
//         <button
//           type="submit"
//           disabled={loading}
//           className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-xl transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-600/25"
//         >
//           {loading ? (
//             <span className="flex items-center gap-2">
//               <svg
//                 className="animate-spin h-5 w-5 text-white"
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 viewBox="0 0 24 24"
//               >
//                 <circle
//                   className="opacity-25"
//                   cx="12"
//                   cy="12"
//                   r="10"
//                   stroke="currentColor"
//                   strokeWidth="4"
//                 ></circle>
//                 <path
//                   className="opacity-75"
//                   fill="currentColor"
//                   d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                 ></path>
//               </svg>
//               Creating...
//             </span>
//           ) : (
//             <span className="flex items-center gap-2">✨ Create Product</span>
//           )}
//         </button>
//         <button
//           type="reset"
//           onClick={() => {
//             setFormData({
//               name: "",
//               shortDesc: "",
//               longDesc: "",
//               price: "",
//               oldPrice: "",
//               category: "",
//               subcategory: "",
//               brand: "",
//               stockQty: "",
//               sku: "",
//               warranty: "",
//             });
//             setImages([]);
//           }}
//           className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-all duration-200"
//         >
//           🗑️ Clear Form
//         </button>
//       </div>
//     </form>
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

export default function ProductFormAdmin() {
  const { token } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    shortDesc: "",
    longDesc: "",
    price: "",
    oldPrice: "",
    category: "",
    subcategory: "",
    brand: "",
    stockQty: "",
    sku: "",
    warranty: "",
    specs: {}, // ✅ ADD THIS
  });
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);

  // Add specs input fields state
  const [specKey, setSpecKey] = useState("");
  const [specValue, setSpecValue] = useState("");
  const [specsList, setSpecsList] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, [token]);

  useEffect(() => {
    if (formData.category) {
      const selectedCat = categories.find((c) => c._id === formData.category);
      const catName = selectedCat?.name || formData.category;
      setSubcategories(SUBCATEGORIES_BY_CATEGORY[catName] || []);
      setFormData((prev) => ({ ...prev, subcategory: "" }));
    } else {
      setSubcategories([]);
    }
  }, [formData.category, categories]);

  async function fetchCategories() {
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  }

  // Add specification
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

  // Remove specification
  const removeSpecification = (index) => {
    setSpecsList(specsList.filter((_, i) => i !== index));
  };

  async function handleImageUpload(e) {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    setError("");

    try {
      for (const file of files) {
        const formDataUpload = new FormData();
        formDataUpload.append("image", file);

        const res = await fetch("/api/products/upload", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formDataUpload,
        });

        if (!res.ok) throw new Error("Failed to upload image");

        const data = await res.json();
        setImages((prev) => [
          ...prev,
          {
            url: data.url,
            alt: file.name,
            isPrimary: prev.length === 0,
          },
        ]);
      }
      setSuccess("Images uploaded successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  function handleRemoveImage(index) {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !formData.name ||
      !formData.price ||
      !formData.category ||
      !formData.stockQty
    ) {
      setError("Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);

      const categoryObj = categories.find((c) => c._id === formData.category);
      const categoryName = categoryObj?.name || formData.category;

      // ✅ Convert specs list to object
      const specsObject = {};
      specsList.forEach((spec) => {
        specsObject[spec.key] = spec.value;
      });

      const productData = {
        name: formData.name,
        shortDesc: formData.shortDesc,
        longDesc: formData.longDesc,
        price: Number(formData.price),
        oldPrice: formData.oldPrice ? Number(formData.oldPrice) : null,
        category: categoryName,
        subcategory: formData.subcategory || null,
        brand: formData.brand,
        stockQty: Number(formData.stockQty),
        sku: formData.sku,
        warranty: formData.warranty,
        images: images,
        specs: specsObject, // ✅ Add specs
        inStock: Number(formData.stockQty) > 0,
      };

      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to create product");
      }

      setSuccess("Product created successfully!");
      setFormData({
        name: "",
        shortDesc: "",
        longDesc: "",
        price: "",
        oldPrice: "",
        category: "",
        subcategory: "",
        brand: "",
        stockQty: "",
        sku: "",
        warranty: "",
        specs: {},
      });
      setImages([]);
      setSpecsList([]);

      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">➕ Add New Product</h2>
          <p className="text-gray-400 text-sm mt-1">
            Create a new product for your store
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">
            Required fields marked with *
          </span>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-xl flex items-center gap-2">
          <span className="text-xl">❌</span>
          {error}
        </div>
      )}

      {success && (
        <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-200 px-4 py-3 rounded-xl flex items-center gap-2">
          <span className="text-xl">✅</span>
          {success}
        </div>
      )}

      {/* Basic Information */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-6 py-4 bg-slate-700/50 border-b border-slate-700">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-emerald-400">📝</span> Basic Information
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            Enter the basic details of your product
          </p>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Product Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., Dell XPS 13 Laptop"
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Brand
              </label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) =>
                  setFormData({ ...formData, brand: e.target.value })
                }
                placeholder="e.g., Dell, HP, Lenovo"
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Short Description
            </label>
            <input
              type="text"
              value={formData.shortDesc}
              onChange={(e) =>
                setFormData({ ...formData, shortDesc: e.target.value })
              }
              placeholder="Brief product description for listing"
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Long Description
            </label>
            <textarea
              value={formData.longDesc}
              onChange={(e) =>
                setFormData({ ...formData, longDesc: e.target.value })
              }
              placeholder="Detailed product description for product page"
              rows="4"
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                SKU (Stock Keeping Unit)
              </label>
              <input
                type="text"
                value={formData.sku}
                onChange={(e) =>
                  setFormData({ ...formData, sku: e.target.value })
                }
                placeholder="e.g., DELL-XPS13-001"
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Warranty
              </label>
              <input
                type="text"
                value={formData.warranty}
                onChange={(e) =>
                  setFormData({ ...formData, warranty: e.target.value })
                }
                placeholder="e.g., 1 Year"
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Pricing & Stock */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-6 py-4 bg-slate-700/50 border-b border-slate-700">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-emerald-400">💰</span> Pricing & Stock
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            Set the price and inventory details
          </p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Price (Rs.) <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  Rs.
                </span>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  placeholder="0"
                  className="w-full p-3 pl-10 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Old Price (Rs.)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  Rs.
                </span>
                <input
                  type="number"
                  value={formData.oldPrice}
                  onChange={(e) =>
                    setFormData({ ...formData, oldPrice: e.target.value })
                  }
                  placeholder="0 (optional)"
                  className="w-full p-3 pl-10 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Stock Quantity <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                value={formData.stockQty}
                onChange={(e) =>
                  setFormData({ ...formData, stockQty: e.target.value })
                }
                placeholder="0"
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                required
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category & Subcategory */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-6 py-4 bg-slate-700/50 border-b border-slate-700">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-emerald-400">📂</span> Category & Subcategory
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            Where should this product appear?
          </p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Category <span className="text-red-400">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all appearance-none"
                required
              >
                <option value="">-- Select a Category --</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Subcategory{" "}
                <span className="text-gray-500 text-xs">(Optional)</span>
              </label>
              <select
                value={formData.subcategory}
                onChange={(e) =>
                  setFormData({ ...formData, subcategory: e.target.value })
                }
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!formData.category}
              >
                <option value="">-- Select Subcategory --</option>
                {subcategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
            <span className="text-emerald-400">ℹ️</span>
            The product will appear in this category section on the website
          </p>
        </div>
      </div>

      {/* ✅ Specifications Section */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-6 py-4 bg-slate-700/50 border-b border-slate-700">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-emerald-400">📋</span> Technical
            Specifications
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            Add product specifications (e.g., Processor, RAM, Storage)
          </p>
        </div>

        <div className="p-6">
          {/* Add Spec Row */}
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={specKey}
              onChange={(e) => setSpecKey(e.target.value)}
              placeholder="Specification name (e.g., Processor)"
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
            <div className="mt-4">
              <h4 className="text-sm font-medium text-gray-300 mb-3">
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
      </div>

      {/* Image Upload */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-6 py-4 bg-slate-700/50 border-b border-slate-700">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-emerald-400">🖼️</span> Product Images
          </h3>
          <p className="text-sm text-gray-400 mt-1">Upload product images</p>
        </div>

        <div className="p-6">
          <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-emerald-500/50 transition-all">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              disabled={uploading}
              className="hidden"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="cursor-pointer block">
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center">
                  <span className="text-3xl">📤</span>
                </div>
                <div>
                  <p className="text-white font-medium">
                    {uploading ? "Uploading..." : "Click to upload images"}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    PNG, JPG, GIF up to 5MB
                  </p>
                </div>
              </div>
            </label>
          </div>

          {images.length > 0 && (
            <div className="mt-4">
              <h4 className="font-semibold text-white mb-3">
                Uploaded Images ({images.length})
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((img, idx) => (
                  <div key={idx} className="relative group">
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="w-full h-32 object-cover rounded-lg border border-slate-700"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                    {img.isPrimary && (
                      <span className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        Primary
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-4 pt-4 border-t border-slate-700">
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-xl transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-600/25"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Creating...
            </span>
          ) : (
            <span className="flex items-center gap-2">✨ Create Product</span>
          )}
        </button>
        <button
          type="reset"
          onClick={() => {
            setFormData({
              name: "",
              shortDesc: "",
              longDesc: "",
              price: "",
              oldPrice: "",
              category: "",
              subcategory: "",
              brand: "",
              stockQty: "",
              sku: "",
              warranty: "",
              specs: {},
            });
            setImages([]);
            setSpecsList([]);
          }}
          className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-all duration-200"
        >
          🗑️ Clear Form
        </button>
      </div>
    </form>
  );
}
