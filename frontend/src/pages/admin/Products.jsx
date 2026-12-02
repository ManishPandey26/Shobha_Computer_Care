import React, { useEffect, useState, useMemo } from "react";
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../services/productService";
import ProductForm from "../../components/admin/ProductForm";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);

  const token = localStorage.getItem("shobha_token") || "";

  async function load() {
    setLoading(true);
    try {
      const data = await fetchProducts({ limit: 200 });
      setProducts(data.items || []);
    } catch (err) {
      alert(err.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(payload) {
    try {
      const p = await createProduct(payload, token);
      setProducts((s) => [p, ...s]);
      setShowForm(false);
    } catch (err) {
      alert(err.response?.data?.message || err.message || "Create failed");
    }
  }

  async function handleUpdate(payload) {
    try {
      const p = await updateProduct(editing._id, payload, token);
      setProducts((s) => s.map((it) => (it._id === p._id ? p : it)));
      setEditing(null);
      setShowForm(false);
    } catch (err) {
      alert(err.response?.data?.message || err.message || "Update failed");
    }
  }

  async function handleDelete(p) {
    if (!confirm(`Delete product "${p.name}"?`)) return;
    try {
      await deleteProduct(p._id, token);
      setProducts((s) => s.filter((it) => it._id !== p._id));
    } catch (err) {
      alert(err.response?.data?.message || err.message || "Delete failed");
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        (p.name || "").toLowerCase().includes(q) ||
        (p.sku || "").toLowerCase().includes(q) ||
        (p.brand || "").toLowerCase().includes(q),
    );
  }, [products, query]);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Products</h2>
        <div className="flex items-center gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, sku or brand"
            className="p-2 border rounded"
          />
          <button
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
            className="px-4 py-2 bg-amber-500 rounded text-black font-bold"
          >
            + Add new item
          </button>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Item ID</th>
              <th className="p-3">Category</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Brand</th>
              <th className="p-3">Attribute</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-gray-500">
                  Loading…
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-gray-500">
                  No products
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr key={p._id} className="border-t">
                  <td className="p-3 align-top">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 bg-gray-50 flex items-center justify-center border">
                        <img
                          src={p.images?.[0]?.url || "/images/placeholder.png"}
                          alt={p.images?.[0]?.alt || p.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div>
                        <div className="font-semibold">{p.name}</div>
                        <div className="text-xs text-gray-500">
                          {p.shortDesc || ""}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 align-top">
                    {p.sku || `#${p._id?.slice(-6)}`}
                  </td>
                  <td className="p-3 align-top">
                    {p.category?.name || p.category || "-"}
                  </td>
                  <td className="p-3 align-top">{`$${p.price?.toFixed?.(2) || p.price}`}</td>
                  <td className="p-3 align-top">{p.brand || "-"}</td>
                  <td className="p-3 align-top text-purple-600">
                    {p.featured ? "Popular" : "-"}
                  </td>
                  <td className="p-3 align-top">
                    <div className="relative inline-block">
                      <button
                        onClick={() =>
                          setOpenMenuId(openMenuId === p._id ? null : p._id)
                        }
                        className="px-2 py-1 rounded hover:bg-gray-100"
                      >
                        ⋯
                      </button>
                      {openMenuId === p._id && (
                        <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow z-10">
                          <button
                            onClick={() => {
                              setEditing(p);
                              setShowForm(true);
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-3 py-2 hover:bg-gray-50"
                          >
                            Edit Product Details
                          </button>
                          <button
                            onClick={() => {
                              setOpenMenuId(null);
                              handleDelete(p);
                            }}
                            className="w-full text-left px-3 py-2 text-red-600 hover:bg-gray-50"
                          >
                            Delete Product
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-start justify-center p-6 z-50">
          <div className="w-full max-w-3xl bg-white rounded shadow p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold">
                {editing ? "Edit Product" : "Add Product"}
              </h3>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditing(null);
                }}
                className="px-3 py-1"
              >
                Close
              </button>
            </div>
            <ProductForm
              initial={editing}
              onCancel={() => {
                setShowForm(false);
                setEditing(null);
              }}
              onSave={async (payload) =>
                editing ? handleUpdate(payload) : handleCreate(payload)
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
