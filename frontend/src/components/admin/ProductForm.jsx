// import React, { useEffect, useState } from "react";
// import { fetchCategories } from "../../services/categoryService";
// import { uploadImage } from "../../services/productService";

// export default function ProductForm({ initial = null, onCancel, onSave }) {
//   const [name, setName] = useState("");
//   const [price, setPrice] = useState(0);
//   const [oldPrice, setOldPrice] = useState(0);
//   const [brand, setBrand] = useState("");
//   const [category, setCategory] = useState("");
//   const [description, setDescription] = useState("");
//   const [stockQty, setStockQty] = useState(0);
//   const [featured, setFeatured] = useState(false);
//   const [files, setFiles] = useState([]);
//   const [previews, setPreviews] = useState([]);
//   const [primaryIndex, setPrimaryIndex] = useState(-1);
//   const [placements, setPlacements] = useState([]);
//   const [cats, setCats] = useState([]);
//   const [uploading, setUploading] = useState(false);

//   const token = localStorage.getItem("shobha_token") || "";

//   useEffect(() => {
//     async function loadCats() {
//       try {
//         const data = await fetchCategories();
//         setCats(data);
//       } catch (err) {
//         console.error(err);
//       }
//     }
//     loadCats();
//   }, []);

//   useEffect(() => {
//     if (initial) {
//       setName(initial.name || "");
//       setPrice(initial.price || 0);
//       setOldPrice(initial.oldPrice || 0);
//       setBrand(initial.brand || "");
//       setCategory(initial.category?._id || initial.category || "");
//       setDescription(initial.description || "");
//       setStockQty(initial.stockQty || 0);
//       setFeatured(Boolean(initial.featured));
//       setPlacements(initial.placements || []);
//     }
//   }, [initial]);

//   async function handleSubmit(e) {
//     e.preventDefault();
//     try {
//       setUploading(true);
//       const uploaded = [];
//       for (const f of files) {
//         const res = await uploadImage(f, token);
//         uploaded.push({ url: res.url, alt: name, isPrimary: false });
//       }
//       // mark primary if selected (map by index)
//       if (primaryIndex >= 0 && primaryIndex < uploaded.length) {
//         uploaded[primaryIndex].isPrimary = true;
//       }
//       const payload = {
//         name,
//         price: Number(price),
//         oldPrice: Number(oldPrice) || undefined,
//         brand,
//         category,
//         description,
//         stockQty: Number(stockQty),
//         featured,
//         images: uploaded.length ? uploaded : initial?.images || [],
//         placements,
//       };
//       await onSave(payload);
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || err.message || "Save failed");
//     } finally {
//       setUploading(false);
//     }
//   }

//   // generate previews for selected files
//   useEffect(() => {
//     if (!files || files.length === 0) {
//       setPreviews([]);
//       setPrimaryIndex(-1);
//       return;
//     }
//     const p = files.map((f) => URL.createObjectURL(f));
//     setPreviews(p);
//     return () => p.forEach((u) => URL.revokeObjectURL(u));
//   }, [files]);

//   const PLACEMENT_OPTIONS = [
//     { id: "homepage_hero", label: "Homepage Hero" },
//     { id: "homepage_grid", label: "Homepage Grid" },
//     { id: "featured", label: "Featured Section" },
//     { id: "category_highlight", label: "Category Highlight" },
//   ];

//   function togglePlacement(area) {
//     setPlacements((prev) => {
//       const exists = prev.find((p) => p.area === area);
//       if (exists) return prev.filter((p) => p.area !== area);
//       return [...prev, { area, slot: 0, active: true }];
//     });
//   }

//   function setPlacementSlot(area, slot) {
//     setPlacements((prev) =>
//       prev.map((p) => (p.area === area ? { ...p, slot: Number(slot) } : p)),
//     );
//   }

//   return (
//     <form onSubmit={handleSubmit} className="bg-white text-black p-4 rounded">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//         <input
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           placeholder="Product name"
//           className="p-2 border"
//         />
//         <input
//           value={brand}
//           onChange={(e) => setBrand(e.target.value)}
//           placeholder="Brand"
//           className="p-2 border"
//         />
//         <input
//           value={price}
//           onChange={(e) => setPrice(e.target.value)}
//           placeholder="Price"
//           className="p-2 border"
//         />
//         <input
//           value={oldPrice}
//           onChange={(e) => setOldPrice(e.target.value)}
//           placeholder="Old price (optional)"
//           className="p-2 border"
//         />
//         <select
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           className="p-2 border"
//         >
//           <option value="">Select category</option>
//           {cats.map((c) => (
//             <option key={c._id} value={c._id}>
//               {c.name}
//             </option>
//           ))}
//         </select>
//         <input
//           value={stockQty}
//           onChange={(e) => setStockQty(e.target.value)}
//           placeholder="Stock qty"
//           className="p-2 border"
//         />
//       </div>
//       <textarea
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}
//         placeholder="Description"
//         className="w-full p-2 border mt-2"
//       />
//       <div className="mt-2">
//         <label className="block">Upload images (multiple allowed)</label>
//         <input
//           type="file"
//           multiple
//           onChange={(e) => setFiles(Array.from(e.target.files))}
//           className="mt-1"
//         />

//         {previews.length > 0 && (
//           <div className="mt-2 grid grid-cols-3 gap-2">
//             {previews.map((src, idx) => (
//               <div
//                 key={idx}
//                 className="relative border rounded overflow-hidden"
//               >
//                 <img
//                   src={src}
//                   alt={`preview-${idx}`}
//                   className="w-full h-24 object-cover"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setPrimaryIndex(idx)}
//                   className={`absolute top-1 left-1 px-2 py-1 text-xs rounded ${primaryIndex === idx ? "bg-amber-500 text-white" : "bg-white text-black"}`}
//                 >
//                   {primaryIndex === idx ? "Primary" : "Set Primary"}
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       <div className="mt-4">
//         <label className="block font-semibold mb-2">
//           Placement / Destination
//         </label>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//           {PLACEMENT_OPTIONS.map((opt) => {
//             const active = placements.find((p) => p.area === opt.id);
//             return (
//               <div key={opt.id} className="flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   checked={!!active}
//                   onChange={() => togglePlacement(opt.id)}
//                 />
//                 <div className="flex-1">
//                   <div className="font-medium">{opt.label}</div>
//                   {active && (
//                     <div className="mt-1 flex items-center gap-2">
//                       <label className="text-xs">Slot</label>
//                       <input
//                         type="number"
//                         value={active.slot}
//                         onChange={(e) =>
//                           setPlacementSlot(opt.id, e.target.value)
//                         }
//                         className="w-20 p-1 border rounded text-sm"
//                       />
//                     </div>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//       <div className="flex items-center gap-2 mt-3">
//         <label className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             checked={featured}
//             onChange={(e) => setFeatured(e.target.checked)}
//           />{" "}
//           Featured
//         </label>
//       </div>
//       <div className="flex gap-2 mt-4">
//         <button
//           disabled={uploading}
//           className="px-3 py-2 bg-amber-500 text-black rounded"
//         >
//           {uploading ? "Saving..." : "Save"}
//         </button>
//         <button
//           type="button"
//           onClick={onCancel}
//           className="px-3 py-2 bg-gray-200 text-black rounded"
//         >
//           Cancel
//         </button>
//       </div>
//     </form>
//   );
// }

//new

// import React, { useEffect, useState } from "react";
// import { fetchCategories } from "../../services/categoryService";
// import { uploadImage } from "../../services/productService";

// export default function ProductForm({ initial = null, onCancel, onSave }) {
//   const [name, setName] = useState("");
//   const [price, setPrice] = useState(0);
//   const [oldPrice, setOldPrice] = useState(0);
//   const [brand, setBrand] = useState("");
//   const [category, setCategory] = useState("");
//   const [description, setDescription] = useState("");
//   const [stockQty, setStockQty] = useState(0);
//   const [featured, setFeatured] = useState(false);
//   const [files, setFiles] = useState([]);
//   const [previews, setPreviews] = useState([]);
//   const [primaryIndex, setPrimaryIndex] = useState(-1);
//   const [placements, setPlacements] = useState([]);
//   const [cats, setCats] = useState([]);
//   const [uploading, setUploading] = useState(false);
//   const [loadingCategories, setLoadingCategories] = useState(true); // ✅ Added for loading state

//   const token = localStorage.getItem("shobha_token") || "";

//   // ✅ Fetch categories from API (using your existing service)
//   useEffect(() => {
//     async function loadCats() {
//       try {
//         setLoadingCategories(true);
//         const data = await fetchCategories();
//         setCats(Array.isArray(data) ? data : []);
//       } catch (err) {
//         console.error("Failed to fetch categories:", err);
//       } finally {
//         setLoadingCategories(false);
//       }
//     }
//     loadCats();
//   }, []);

//   // Populate form when editing existing product
//   useEffect(() => {
//     if (initial) {
//       setName(initial.name || "");
//       setPrice(initial.price || 0);
//       setOldPrice(initial.oldPrice || 0);
//       setBrand(initial.brand || "");
//       // Handle both populated category object and plain category ID
//       setCategory(initial.category?._id || initial.category || "");
//       setDescription(initial.description || "");
//       setStockQty(initial.stockQty || 0);
//       setFeatured(Boolean(initial.featured));
//       setPlacements(initial.placements || []);
//     }
//   }, [initial]);

//   async function handleSubmit(e) {
//     e.preventDefault();
//     try {
//       setUploading(true);
//       const uploaded = [];
//       for (const f of files) {
//         const res = await uploadImage(f, token);
//         uploaded.push({ url: res.url, alt: name, isPrimary: false });
//       }
//       // mark primary if selected (map by index)
//       if (primaryIndex >= 0 && primaryIndex < uploaded.length) {
//         uploaded[primaryIndex].isPrimary = true;
//       }
//       const payload = {
//         name,
//         price: Number(price),
//         oldPrice: Number(oldPrice) || undefined,
//         brand,
//         category,
//         description,
//         stockQty: Number(stockQty),
//         featured,
//         images: uploaded.length ? uploaded : initial?.images || [],
//         placements,
//       };
//       await onSave(payload);
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || err.message || "Save failed");
//     } finally {
//       setUploading(false);
//     }
//   }

//   // generate previews for selected files
//   useEffect(() => {
//     if (!files || files.length === 0) {
//       setPreviews([]);
//       setPrimaryIndex(-1);
//       return;
//     }
//     const p = files.map((f) => URL.createObjectURL(f));
//     setPreviews(p);
//     return () => p.forEach((u) => URL.revokeObjectURL(u));
//   }, [files]);

//   const PLACEMENT_OPTIONS = [
//     { id: "homepage_hero", label: "Homepage Hero" },
//     { id: "homepage_grid", label: "Homepage Grid" },
//     { id: "featured", label: "Featured Section" },
//     { id: "category_highlight", label: "Category Highlight" },
//   ];

//   function togglePlacement(area) {
//     setPlacements((prev) => {
//       const exists = prev.find((p) => p.area === area);
//       if (exists) return prev.filter((p) => p.area !== area);
//       return [...prev, { area, slot: 0, active: true }];
//     });
//   }

//   function setPlacementSlot(area, slot) {
//     setPlacements((prev) =>
//       prev.map((p) => (p.area === area ? { ...p, slot: Number(slot) } : p)),
//     );
//   }

//   return (
//     <form onSubmit={handleSubmit} className="bg-white text-black p-4 rounded">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//         <input
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           placeholder="Product name"
//           className="p-2 border"
//         />
//         <input
//           value={brand}
//           onChange={(e) => setBrand(e.target.value)}
//           placeholder="Brand"
//           className="p-2 border"
//         />
//         <input
//           value={price}
//           onChange={(e) => setPrice(e.target.value)}
//           placeholder="Price"
//           className="p-2 border"
//         />
//         <input
//           value={oldPrice}
//           onChange={(e) => setOldPrice(e.target.value)}
//           placeholder="Old price (optional)"
//           className="p-2 border"
//         />
//         {/* ✅ Updated category select with loading state */}
//         <select
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           className="p-2 border"
//           required
//         >
//           <option value="">-- Select a Category --</option>
//           {loadingCategories ? (
//             <option disabled>Loading categories...</option>
//           ) : (
//             cats.map((c) => (
//               <option key={c._id} value={c._id}>
//                 {c.name}
//               </option>
//             ))
//           )}
//         </select>
//         <input
//           value={stockQty}
//           onChange={(e) => setStockQty(e.target.value)}
//           placeholder="Stock qty"
//           className="p-2 border"
//         />
//       </div>
//       <textarea
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}
//         placeholder="Description"
//         className="w-full p-2 border mt-2"
//       />
//       <div className="mt-2">
//         <label className="block">Upload images (multiple allowed)</label>
//         <input
//           type="file"
//           multiple
//           onChange={(e) => setFiles(Array.from(e.target.files))}
//           className="mt-1"
//         />

//         {previews.length > 0 && (
//           <div className="mt-2 grid grid-cols-3 gap-2">
//             {previews.map((src, idx) => (
//               <div
//                 key={idx}
//                 className="relative border rounded overflow-hidden"
//               >
//                 <img
//                   src={src}
//                   alt={`preview-${idx}`}
//                   className="w-full h-24 object-cover"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setPrimaryIndex(idx)}
//                   className={`absolute top-1 left-1 px-2 py-1 text-xs rounded ${primaryIndex === idx ? "bg-amber-500 text-white" : "bg-white text-black"}`}
//                 >
//                   {primaryIndex === idx ? "Primary" : "Set Primary"}
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       <div className="mt-4">
//         <label className="block font-semibold mb-2">
//           Placement / Destination
//         </label>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//           {PLACEMENT_OPTIONS.map((opt) => {
//             const active = placements.find((p) => p.area === opt.id);
//             return (
//               <div key={opt.id} className="flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   checked={!!active}
//                   onChange={() => togglePlacement(opt.id)}
//                 />
//                 <div className="flex-1">
//                   <div className="font-medium">{opt.label}</div>
//                   {active && (
//                     <div className="mt-1 flex items-center gap-2">
//                       <label className="text-xs">Slot</label>
//                       <input
//                         type="number"
//                         value={active.slot}
//                         onChange={(e) =>
//                           setPlacementSlot(opt.id, e.target.value)
//                         }
//                         className="w-20 p-1 border rounded text-sm"
//                       />
//                     </div>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//       <div className="flex items-center gap-2 mt-3">
//         <label className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             checked={featured}
//             onChange={(e) => setFeatured(e.target.checked)}
//           />{" "}
//           Featured
//         </label>
//       </div>
//       <div className="flex gap-2 mt-4">
//         <button
//           disabled={uploading}
//           className="px-3 py-2 bg-amber-500 text-black rounded"
//         >
//           {uploading ? "Saving..." : "Save"}
//         </button>
//         <button
//           type="button"
//           onClick={onCancel}
//           className="px-3 py-2 bg-gray-200 text-black rounded"
//         >
//           Cancel
//         </button>
//       </div>
//     </form>
//   );
// }

//test

import React, { useEffect, useState } from "react";
import { fetchCategories } from "../../services/categoryService";
import { uploadImage } from "../../services/productService";

// ✅ ADD THIS: Subcategories mapping (keep in sync with backend)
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

export default function ProductForm({ initial = null, onCancel, onSave }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [oldPrice, setOldPrice] = useState(0);
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState(""); // ✅ ADD THIS
  const [description, setDescription] = useState("");
  const [stockQty, setStockQty] = useState(0);
  const [featured, setFeatured] = useState(false);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [primaryIndex, setPrimaryIndex] = useState(-1);
  const [placements, setPlacements] = useState([]);
  const [cats, setCats] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [availableSubcategories, setAvailableSubcategories] = useState([]); // ✅ ADD THIS

  const token = localStorage.getItem("shobha_token") || "";

  // Fetch categories from API
  useEffect(() => {
    async function loadCats() {
      try {
        setLoadingCategories(true);
        const data = await fetchCategories();
        setCats(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      } finally {
        setLoadingCategories(false);
      }
    }
    loadCats();
  }, []);

  // ✅ ADD THIS: Update available subcategories when category changes
  useEffect(() => {
    if (category) {
      // Find the category name from selected ID
      const selectedCat = cats.find((c) => c._id === category);
      const categoryName = selectedCat?.name || category;
      setAvailableSubcategories(SUBCATEGORIES_BY_CATEGORY[categoryName] || []);
      setSubcategory(""); // Reset subcategory when category changes
    } else {
      setAvailableSubcategories([]);
      setSubcategory("");
    }
  }, [category, cats]);

  // Populate form when editing existing product
  useEffect(() => {
    if (initial) {
      setName(initial.name || "");
      setPrice(initial.price || 0);
      setOldPrice(initial.oldPrice || 0);
      setBrand(initial.brand || "");
      setCategory(initial.category?._id || initial.category || "");
      setSubcategory(initial.subcategory || ""); // ✅ ADD THIS
      setDescription(initial.description || "");
      setStockQty(initial.stockQty || 0);
      setFeatured(Boolean(initial.featured));
      setPlacements(initial.placements || []);
    }
  }, [initial]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setUploading(true);
      const uploaded = [];
      for (const f of files) {
        const res = await uploadImage(f, token);
        uploaded.push({ url: res.url, alt: name, isPrimary: false });
      }
      if (primaryIndex >= 0 && primaryIndex < uploaded.length) {
        uploaded[primaryIndex].isPrimary = true;
      }

      // Get category name (not ID) for backend
      const selectedCat = cats.find((c) => c._id === category);
      const categoryName = selectedCat?.name || category;

      const payload = {
        name,
        price: Number(price),
        oldPrice: Number(oldPrice) || undefined,
        brand,
        category: categoryName, // Send category name, not ID
        subcategory: subcategory || undefined, // ✅ ADD THIS
        description,
        stockQty: Number(stockQty),
        featured,
        images: uploaded.length ? uploaded : initial?.images || [],
        placements,
      };
      await onSave(payload);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message || "Save failed");
    } finally {
      setUploading(false);
    }
  }

  // generate previews for selected files
  useEffect(() => {
    if (!files || files.length === 0) {
      setPreviews([]);
      setPrimaryIndex(-1);
      return;
    }
    const p = files.map((f) => URL.createObjectURL(f));
    setPreviews(p);
    return () => p.forEach((u) => URL.revokeObjectURL(u));
  }, [files]);

  const PLACEMENT_OPTIONS = [
    { id: "homepage_hero", label: "Homepage Hero" },
    { id: "homepage_grid", label: "Homepage Grid" },
    { id: "featured", label: "Featured Section" },
    { id: "category_highlight", label: "Category Highlight" },
  ];

  function togglePlacement(area) {
    setPlacements((prev) => {
      const exists = prev.find((p) => p.area === area);
      if (exists) return prev.filter((p) => p.area !== area);
      return [...prev, { area, slot: 0, active: true }];
    });
  }

  function setPlacementSlot(area, slot) {
    setPlacements((prev) =>
      prev.map((p) => (p.area === area ? { ...p, slot: Number(slot) } : p)),
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white text-black p-4 rounded">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product name"
          className="p-2 border"
          required
        />
        <input
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Brand"
          className="p-2 border"
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          type="number"
          className="p-2 border"
          required
        />
        <input
          value={oldPrice}
          onChange={(e) => setOldPrice(e.target.value)}
          placeholder="Old price (optional)"
          type="number"
          className="p-2 border"
        />

        {/* Category Select */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border"
          required
        >
          <option value="">-- Select a Category --</option>
          {loadingCategories ? (
            <option disabled>Loading categories...</option>
          ) : (
            cats.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))
          )}
        </select>

        {/* ✅ ADD THIS: Subcategory Select - shows only when category is selected */}
        <select
          value={subcategory}
          onChange={(e) => setSubcategory(e.target.value)}
          className="p-2 border"
          disabled={!category}
        >
          <option value="">-- Select Subcategory (Optional) --</option>
          {availableSubcategories.map((sub) => (
            <option key={sub} value={sub}>
              {sub}
            </option>
          ))}
        </select>

        <input
          value={stockQty}
          onChange={(e) => setStockQty(e.target.value)}
          placeholder="Stock qty"
          type="number"
          className="p-2 border"
          required
        />
      </div>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        className="w-full p-2 border mt-2"
        rows="4"
      />

      <div className="mt-2">
        <label className="block">Upload images (multiple allowed)</label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => setFiles(Array.from(e.target.files))}
          className="mt-1"
        />

        {previews.length > 0 && (
          <div className="mt-2 grid grid-cols-3 gap-2">
            {previews.map((src, idx) => (
              <div
                key={idx}
                className="relative border rounded overflow-hidden"
              >
                <img
                  src={src}
                  alt={`preview-${idx}`}
                  className="w-full h-24 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPrimaryIndex(idx)}
                  className={`absolute top-1 left-1 px-2 py-1 text-xs rounded ${primaryIndex === idx ? "bg-amber-500 text-white" : "bg-white text-black"}`}
                >
                  {primaryIndex === idx ? "Primary" : "Set Primary"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4">
        <label className="block font-semibold mb-2">
          Placement / Destination
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {PLACEMENT_OPTIONS.map((opt) => {
            const active = placements.find((p) => p.area === opt.id);
            return (
              <div key={opt.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!!active}
                  onChange={() => togglePlacement(opt.id)}
                />
                <div className="flex-1">
                  <div className="font-medium">{opt.label}</div>
                  {active && (
                    <div className="mt-1 flex items-center gap-2">
                      <label className="text-xs">Slot</label>
                      <input
                        type="number"
                        value={active.slot}
                        onChange={(e) =>
                          setPlacementSlot(opt.id, e.target.value)
                        }
                        className="w-20 p-1 border rounded text-sm"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
          />{" "}
          Featured
        </label>
      </div>

      <div className="flex gap-2 mt-4">
        <button
          disabled={uploading}
          className="px-3 py-2 bg-amber-500 text-black rounded"
        >
          {uploading ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-2 bg-gray-200 text-black rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
