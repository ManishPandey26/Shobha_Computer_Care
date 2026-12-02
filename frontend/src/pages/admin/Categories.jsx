// import React, { useEffect, useState } from "react";
// import {
//   fetchCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
// } from "../../services/categoryService";
// import CategoryList from "../../components/admin/CategoryList";
// // import CategoryForm from "../../components/admin/CategoryForm";

// export default function AdminCategories() {
//   const [cats, setCats] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editing, setEditing] = useState(null);
//   const [showForm, setShowForm] = useState(false);

//   const token = localStorage.getItem("shobha_token") || "";

//   async function load() {
//     setLoading(true);
//     try {
//       const data = await fetchCategories();
//       setCats(data);
//     } catch (err) {
//       alert(err.message || "Failed to load categories");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     load();
//   }, []);

//   async function handleCreate(name) {
//     try {
//       const c = await createCategory(name, token);
//       setCats((s) => [c, ...s]);
//       setShowForm(false);
//     } catch (err) {
//       alert(err.response?.data?.message || err.message || "Create failed");
//     }
//   }

//   async function handleUpdate(name) {
//     try {
//       const u = await updateCategory(editing._id, name, token);
//       setCats((s) => s.map((it) => (it._id === u._id ? u : it)));
//       setEditing(null);
//       setShowForm(false);
//     } catch (err) {
//       alert(err.response?.data?.message || err.message || "Update failed");
//     }
//   }

//   async function handleDelete(c) {
//     if (!confirm(`Delete category "${c.name}"?`)) return;
//     try {
//       await deleteCategory(c._id, token);
//       setCats((s) => s.filter((it) => it._id !== c._id));
//     } catch (err) {
//       alert(err.response?.data?.message || err.message || "Delete failed");
//     }
//   }

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-2xl font-bold text-white">Admin — Categories</h2>
//         <div>
//           <button
//             onClick={() => {
//               setEditing(null);
//               setShowForm((v) => !v);
//             }}
//             className="px-3 py-2 bg-amber-500 rounded text-black font-bold"
//           >
//             {showForm ? "Close" : "Add Category"}
//           </button>
//         </div>
//       </div>

//       {showForm && (
//         <div className="mb-4 bg-white p-4 rounded text-black">
//           <CategoryForm
//             initial={editing}
//             onCancel={() => {
//               setEditing(null);
//               setShowForm(false);
//             }}
//             onSave={(name) =>
//               editing ? handleUpdate(name) : handleCreate(name)
//             }
//           />
//         </div>
//       )}

//       {loading ? (
//         <p className="text-gray-300">Loading…</p>
//       ) : (
//         <CategoryList
//           items={cats}
//           onEdit={(c) => {
//             setEditing(c);
//             setShowForm(true);
//           }}
//           onDelete={handleDelete}
//         />
//       )}
//     </div>
//   );
// }

//new for adminpanel

// import React, { useEffect, useState } from "react";
// import {
//   fetchCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
// } from "../../services/categoryService";

// export default function AdminCategories() {
//   const [cats, setCats] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editing, setEditing] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [newName, setNewName] = useState("");

//   const token = localStorage.getItem("shobha_token") || "";

//   async function load() {
//     setLoading(true);
//     try {
//       const data = await fetchCategories();
//       setCats(data);
//     } catch (err) {
//       alert(err.message || "Failed to load categories");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     load();
//   }, []);

//   async function handleCreate(name) {
//     try {
//       const c = await createCategory(name, token);
//       setCats((s) => [c, ...s]);
//       setShowForm(false);
//       setNewName("");
//     } catch (err) {
//       alert(err.response?.data?.message || err.message || "Create failed");
//     }
//   }

//   async function handleUpdate(name) {
//     try {
//       const u = await updateCategory(editing._id, name, token);
//       setCats((s) => s.map((it) => (it._id === u._id ? u : it)));
//       setEditing(null);
//       setShowForm(false);
//       setNewName("");
//     } catch (err) {
//       alert(err.response?.data?.message || err.message || "Update failed");
//     }
//   }

//   async function handleDelete(c) {
//     if (!confirm(`Delete category "${c.name}"?`)) return;
//     try {
//       await deleteCategory(c._id, token);
//       setCats((s) => s.filter((it) => it._id !== c._id));
//     } catch (err) {
//       alert(err.response?.data?.message || err.message || "Delete failed");
//     }
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!newName.trim()) return alert("Category name is required");
//     if (editing) {
//       handleUpdate(newName.trim());
//     } else {
//       handleCreate(newName.trim());
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-2xl font-bold text-white">Admin — Categories</h2>
//         <div>
//           <button
//             onClick={() => {
//               setEditing(null);
//               setNewName("");
//               setShowForm((v) => !v);
//             }}
//             className="px-3 py-2 bg-amber-500 rounded text-black font-bold"
//           >
//             {showForm ? "Close" : "Add Category"}
//           </button>
//         </div>
//       </div>

//       {showForm && (
//         <div className="mb-4 bg-white p-4 rounded text-black">
//           <form onSubmit={handleSubmit} className="space-y-2">
//             <input
//               value={newName}
//               onChange={(e) => setNewName(e.target.value)}
//               placeholder={editing ? "Edit category name" : "New category name"}
//               className="w-full p-2 border rounded bg-white text-black"
//             />
//             <div className="flex gap-2">
//               <button
//                 type="submit"
//                 className="px-3 py-1 bg-amber-500 text-white rounded"
//               >
//                 {editing ? "Save" : "Create"}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowForm(false);
//                   setEditing(null);
//                   setNewName("");
//                 }}
//                 className="px-3 py-1 bg-gray-200 text-black rounded"
//               >
//                 Cancel
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {loading ? (
//         <p className="text-gray-300">Loading…</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
//           {cats.map((c) => (
//             <div
//               key={c._id}
//               className="bg-white text-black p-3 rounded border flex flex-col justify-between"
//             >
//               <div>
//                 <p className="font-bold text-lg">{c.name}</p>
//                 <p className="text-xs text-gray-600">{c.slug}</p>
//               </div>
//               <div className="mt-3 flex gap-2">
//                 <button
//                   onClick={() => {
//                     setEditing(c);
//                     setNewName(c.name);
//                     setShowForm(true);
//                   }}
//                   className="px-3 py-1 bg-amber-500 text-white rounded"
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => handleDelete(c)}
//                   className="px-3 py-1 bg-red-500 text-white rounded"
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../services/categoryService";

export default function AdminCategories() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("shobha_token") || "";

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchCategories();
      setCats(data);
    } catch (err) {
      setError(err.message || "Failed to load categories");
      setTimeout(() => setError(""), 3000);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(name) {
    try {
      const c = await createCategory(name, token);
      setCats((s) => [c, ...s]);
      setShowForm(false);
      setNewName("");
      setSuccess(`Category "${name}" created successfully!`);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Create failed");
      setTimeout(() => setError(""), 3000);
    }
  }

  async function handleUpdate(name) {
    try {
      const u = await updateCategory(editing._id, name, token);
      setCats((s) => s.map((it) => (it._id === u._id ? u : it)));
      setEditing(null);
      setShowForm(false);
      setNewName("");
      setSuccess(`Category updated successfully!`);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Update failed");
      setTimeout(() => setError(""), 3000);
    }
  }

  async function handleDelete(c) {
    if (!confirm(`Delete category "${c.name}"? This action cannot be undone.`))
      return;
    try {
      await deleteCategory(c._id, token);
      setCats((s) => s.filter((it) => it._id !== c._id));
      setSuccess(`Category "${c.name}" deleted successfully!`);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Delete failed");
      setTimeout(() => setError(""), 3000);
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!newName.trim()) {
      setError("Category name is required");
      setTimeout(() => setError(""), 3000);
      return;
    }
    if (editing) {
      handleUpdate(newName.trim());
    } else {
      handleCreate(newName.trim());
    }
  };

  // Get icon for category
  const getCategoryIcon = (name) => {
    const icons = {
      Computers: "🖥️",
      Laptops: "💻",
      Components: "⚙️",
      Accessories: "🎧",
      Gaming: "🎮",
      "Apple Devices": "🍎",
      "New Arrivals": "✨",
      Monitors: "🖥️",
      Keyboards: "⌨️",
      Mouse: "🖱️",
      Printers: "🖨️",
      "Networking Devices": "🌐",
      Desktops: "🖥️",
    };
    return icons[name] || "📁";
  };

  // Get color for category
  const getCategoryColor = (name) => {
    const colors = {
      Computers: "from-blue-500/20 to-blue-600/10 border-blue-500/30",
      Laptops: "from-green-500/20 to-green-600/10 border-green-500/30",
      Components: "from-purple-500/20 to-purple-600/10 border-purple-500/30",
      Accessories: "from-orange-500/20 to-orange-600/10 border-orange-500/30",
      Gaming: "from-red-500/20 to-red-600/10 border-red-500/30",
      "Apple Devices": "from-gray-500/20 to-gray-600/10 border-gray-500/30",
      "New Arrivals":
        "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30",
      Monitors: "from-cyan-500/20 to-cyan-600/10 border-cyan-500/30",
      Keyboards: "from-yellow-500/20 to-yellow-600/10 border-yellow-500/30",
      Mouse: "from-pink-500/20 to-pink-600/10 border-pink-500/30",
      Printers: "from-indigo-500/20 to-indigo-600/10 border-indigo-500/30",
      "Networking Devices":
        "from-teal-500/20 to-teal-600/10 border-teal-500/30",
      Desktops: "from-blue-500/20 to-blue-600/10 border-blue-500/30",
    };
    return (
      colors[name] || "from-slate-500/20 to-slate-600/10 border-slate-500/30"
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            📂 Categories
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Manage your product categories
          </p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setNewName("");
            setShowForm((v) => !v);
            setError("");
          }}
          className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-200 flex items-center gap-2 ${
            showForm
              ? "bg-red-600 hover:bg-red-700 text-white"
              : "bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-lg shadow-emerald-600/25 hover:shadow-xl hover:shadow-emerald-600/30"
          }`}
        >
          {showForm ? "✕ Cancel" : "➕ Add Category"}
        </button>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-xl flex items-center gap-2 animate-in fade-in duration-300">
          <span className="text-xl">❌</span>
          {error}
        </div>
      )}

      {success && (
        <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-200 px-4 py-3 rounded-xl flex items-center gap-2 animate-in fade-in duration-300">
          <span className="text-xl">✅</span>
          {success}
        </div>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6 animate-in slide-in-from-top duration-300">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            {editing ? "✏️ Edit Category" : "➕ Create New Category"}
          </h3>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4"
          >
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Category Name
              </label>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder={
                  editing ? "Edit category name..." : "Enter category name..."
                }
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                autoFocus
              />
            </div>
            <div className="flex items-end gap-3">
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-lg transition-all duration-200 shadow-lg shadow-emerald-600/25"
              >
                {editing ? "💾 Update" : "✨ Create"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditing(null);
                  setNewName("");
                }}
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-all duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Categories Grid */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading categories...</p>
        </div>
      ) : cats.length === 0 ? (
        <div className="text-center py-16 bg-slate-800/30 rounded-xl border border-slate-700">
          <div className="text-6xl mb-4">📂</div>
          <p className="text-xl text-gray-400 font-medium">
            No categories found
          </p>
          <p className="text-gray-500 mt-2">
            Click "Add Category" to create your first category
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {cats.map((c) => (
              <div
                key={c._id}
                className={`group bg-gradient-to-br ${getCategoryColor(c.name)} border rounded-xl p-5 hover:scale-[1.02] transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl">
                        {getCategoryIcon(c.name)}
                      </span>
                      <div>
                        <h3 className="font-bold text-white text-lg truncate">
                          {c.name}
                        </h3>
                        <p className="text-xs text-gray-400">/{c.slug}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => {
                        setEditing(c);
                        setNewName(c.name);
                        setShowForm(true);
                      }}
                      className="p-2 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 rounded-lg transition-all"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(c)}
                      className="p-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg transition-all"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-700/50">
                  <span className="text-xs text-gray-500">
                    Created: {new Date(c.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Footer */}
          <div className="bg-slate-800/30 rounded-xl border border-slate-700 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-sm text-gray-400">
              Total Categories:{" "}
              <span className="text-white font-bold">{cats.length}</span>
            </div>
            <div className="text-sm text-gray-400">
              Last updated: {new Date().toLocaleString()}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
