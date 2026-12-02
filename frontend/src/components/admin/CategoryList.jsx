import React from "react";

export default function CategoryList({ items = [], onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
      {items.map((c) => (
        <div
          key={c._id}
          className="bg-white text-black p-3 rounded border flex flex-col justify-between"
        >
          <div>
            <p className="font-bold text-lg">{c.name}</p>
            <p className="text-xs text-gray-600">{c.slug}</p>
          </div>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => onEdit(c)}
              className="px-3 py-1 bg-amber-500 text-white rounded"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(c)}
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
