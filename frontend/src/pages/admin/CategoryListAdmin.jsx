// import React, { useState, useEffect } from "react";
// import { useAuth } from "../../contexts/AuthContext";

// export default function CategoryListAdmin() {
//   const { token } = useAuth();
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     slug: "",
//   });

//   useEffect(() => {
//     fetchCategories();
//   }, [token]);

//   async function fetchCategories() {
//     try {
//       setLoading(true);
//       const res = await fetch("/api/categories");
//       if (!res.ok) throw new Error("Failed to fetch categories");
//       const data = await res.json();
//       setCategories(Array.isArray(data) ? data : []);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function handleAddCategory(e) {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     if (!formData.name || !formData.slug) {
//       setError("Please fill in all fields");
//       return;
//     }

//     try {
//       const res = await fetch("/api/categories", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!res.ok) {
//         const data = await res.json();
//         throw new Error(data.message || "Failed to create category");
//       }

//       const newCategory = await res.json();
//       setCategories([...categories, newCategory]);
//       setFormData({ name: "", slug: "" });
//       setShowForm(false);
//       setSuccess("Category created successfully!");
//       setTimeout(() => setSuccess(""), 3000);
//     } catch (err) {
//       setError(err.message);
//     }
//   }

//   async function handleDeleteCategory(categoryId) {
//     if (!window.confirm("Are you sure you want to delete this category?")) {
//       return;
//     }

//     try {
//       const res = await fetch(`/api/categories/${categoryId}`, {
//         method: "DELETE",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (!res.ok) {
//         const data = await res.json();
//         throw new Error(data.message || "Failed to delete category");
//       }

//       setCategories(categories.filter((c) => c._id !== categoryId));
//       setSuccess("Category deleted successfully!");
//       setTimeout(() => setSuccess(""), 3000);
//     } catch (err) {
//       setError(err.message);
//     }
//   }

//   if (loading) {
//     return <div className="text-center py-4">Loading categories...</div>;
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between mb-4">
//         <h2 className="text-xl font-bold">Manage Categories</h2>
//         <button
//           onClick={() => setShowForm(!showForm)}
//           className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600"
//         >
//           {showForm ? "Cancel" : "Add New Category"}
//         </button>
//       </div>

//       {error && (
//         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
//           {error}
//         </div>
//       )}

//       {success && (
//         <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
//           {success}
//         </div>
//       )}

//       {/* Add Category Form */}
//       {showForm && (
//         <div className="bg-gray-50 p-6 rounded border border-gray-200">
//           <h3 className="text-lg font-bold mb-4">Create New Category</h3>
//           <form onSubmit={handleAddCategory} className="space-y-4 max-w-md">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Category Name
//               </label>
//               <input
//                 type="text"
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//                 placeholder="e.g., Laptops"
//                 className="w-full p-2 border rounded text-gray-800"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Slug
//               </label>
//               <input
//                 type="text"
//                 value={formData.slug}
//                 onChange={(e) =>
//                   setFormData({ ...formData, slug: e.target.value })
//                 }
//                 placeholder="e.g., laptops (lowercase, no spaces)"
//                 className="w-full p-2 border rounded text-gray-800"
//                 required
//               />
//             </div>
//             <button
//               type="submit"
//               className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//             >
//               Create Category
//             </button>
//           </form>
//         </div>
//       )}

//       {/* Categories List */}
//       <div className="bg-gray-50 rounded border border-gray-200 overflow-hidden">
//         {categories.length === 0 ? (
//           <div className="p-6 text-center text-gray-500">
//             No categories found
//           </div>
//         ) : (
//           <table className="w-full">
//             <thead className="bg-gray-200">
//               <tr>
//                 <th className="px-4 py-3 text-left font-semibold">
//                   Category Name
//                 </th>
//                 <th className="px-4 py-3 text-left font-semibold">Slug</th>
//                 <th className="px-4 py-3 text-left font-semibold">Created</th>
//                 <th className="px-4 py-3 text-center font-semibold">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {categories.map((category) => (
//                 <tr key={category._id} className="border-t hover:bg-gray-100">
//                   <td className="px-4 py-3 font-medium">{category.name}</td>
//                   <td className="px-4 py-3 text-gray-600">{category.slug}</td>
//                   <td className="px-4 py-3 text-sm text-gray-600">
//                     {new Date(category.createdAt).toLocaleDateString()}
//                   </td>
//                   <td className="px-4 py-3 text-center">
//                     <button
//                       onClick={() => handleDeleteCategory(category._id)}
//                       className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }
