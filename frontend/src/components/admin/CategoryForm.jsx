// import React, { useState, useEffect } from "react";

// export default function CategoryForm({ initial = null, onCancel, onSave }) {
//   const [name, setName] = useState("");

//   useEffect(() => {
//     if (initial) setName(initial.name || "");
//   }, [initial]);

//   function submit(e) {
//     e.preventDefault();
//     if (!name.trim()) return alert("Name is required");
//     onSave(name.trim());
//   }

//   return (
//     <form onSubmit={submit} className="space-y-2">
//       <input
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         placeholder="Category name"
//         className="w-full p-2 border rounded bg-white text-black"
//       />
//       <div className="flex gap-2">
//         <button
//           type="submit"
//           className="px-3 py-1 bg-amber-500 text-white rounded"
//         >
//           {initial ? "Save" : "Create"}
//         </button>
//         <button
//           type="button"
//           onClick={onCancel}
//           className="px-3 py-1 bg-gray-200 text-black rounded"
//         >
//           Cancel
//         </button>
//       </div>
//     </form>
//   );
// }
