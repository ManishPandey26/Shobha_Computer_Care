import React from "react";

export default function ProductList({ items = [], onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((p) => (
        <div
          key={p._id}
          className="bg-white text-black p-4 rounded border flex flex-col"
        >
          <div className="flex-1">
            <div className="h-40 flex items-center justify-center bg-gray-50 border mb-3">
              <img
                src={p.images?.[0]?.url || "/images/placeholder.png"}
                alt={p.images?.[0]?.alt || p.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <h3 className="font-bold text-lg">{p.name}</h3>
            <p className="text-sm text-gray-600">{p.brand}</p>
            <p className="text-sm mt-2">
              NPR {p.price?.toLocaleString?.() || p.price}
            </p>
            <p className="text-xs text-gray-500 mt-2 line-clamp-3">
              {p.shortDesc || p.description || "-"}
            </p>
            <p className="text-xs mt-2">Stock: {p.stockQty ?? p.stock ?? 0}</p>
            <p className="text-xs">
              Category: {p.category?.name || p.category}
            </p>
            {p.placements && p.placements.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {p.placements.map((pl, i) => (
                  <span
                    key={i}
                    className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded"
                  >
                    {pl.area.replace(/_/g, " ")}
                    {pl.slot ? ` (#${pl.slot})` : ""}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => onEdit(p)}
              className="px-3 py-1 bg-amber-500 text-black rounded"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(p)}
              className="px-3 py-1 bg-red-500 text-white rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
