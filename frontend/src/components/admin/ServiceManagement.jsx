// import React, { useState, useEffect } from "react";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   FaEdit,
//   FaTrash,
//   FaPlus,
//   FaCheck,
//   FaTimes,
//   FaEye,
// } from "react-icons/fa";

// const SERVICE_CATEGORIES = [
//   "Laptop Repair",
//   "CCTV Installation",
//   "Printer Service",
//   "TV Wall Mount",
//   "Networking",
//   "PC Setup",
//   "Data Recovery",
// ];

// export default function ServiceManagement() {
//   const { token } = useAuth();
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [editing, setEditing] = useState(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     category: "",
//     description: "",
//     shortDesc: "",
//     price: "",
//     duration: "1 hour",
//     images: [],
//     technician: {
//       name: "",
//       title: "",
//       avatar: "",
//       experience: "",
//       bio: "",
//     },
//     isActive: true,
//     isFeatured: false,
//   });

//   useEffect(() => {
//     fetchServices();
//   }, [token]);

//   async function fetchServices() {
//     try {
//       setLoading(true);
//       const res = await fetch("/api/services", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!res.ok) throw new Error("Failed to fetch services");
//       const data = await res.json();
//       setServices(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     if (name.includes(".")) {
//       const [parent, child] = name.split(".");
//       setFormData((prev) => ({
//         ...prev,
//         [parent]: { ...prev[parent], [child]: value },
//       }));
//     } else {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: type === "checkbox" ? checked : value,
//       }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     try {
//       const url = editing ? `/api/services/${editing._id}` : "/api/services";
//       const method = editing ? "PUT" : "POST";

//       const res = await fetch(url, {
//         method,
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!res.ok) {
//         const data = await res.json();
//         throw new Error(data.message || "Failed to save service");
//       }

//       setSuccess(
//         editing
//           ? "Service updated successfully!"
//           : "Service created successfully!",
//       );
//       setTimeout(() => setSuccess(""), 3000);
//       setShowForm(false);
//       setEditing(null);
//       setFormData({
//         name: "",
//         category: "",
//         description: "",
//         shortDesc: "",
//         price: "",
//         duration: "1 hour",
//         images: [],
//         technician: {
//           name: "",
//           title: "",
//           avatar: "",
//           experience: "",
//           bio: "",
//         },
//         isActive: true,
//         isFeatured: false,
//       });
//       fetchServices();
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handleEdit = (service) => {
//     setEditing(service);
//     setFormData({
//       name: service.name || "",
//       category: service.category || "",
//       description: service.description || "",
//       shortDesc: service.shortDesc || "",
//       price: service.price || "",
//       duration: service.duration || "1 hour",
//       images: service.images || [],
//       technician: {
//         name: service.technician?.name || "",
//         title: service.technician?.title || "",
//         avatar: service.technician?.avatar || "",
//         experience: service.technician?.experience || "",
//         bio: service.technician?.bio || "",
//       },
//       isActive: service.isActive !== undefined ? service.isActive : true,
//       isFeatured: service.isFeatured || false,
//     });
//     setShowForm(true);
//   };

//   const handleDelete = async (serviceId) => {
//     if (!window.confirm("Are you sure you want to delete this service?"))
//       return;
//     try {
//       const res = await fetch(`/api/services/${serviceId}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!res.ok) throw new Error("Failed to delete service");
//       setSuccess("Service deleted successfully!");
//       setTimeout(() => setSuccess(""), 3000);
//       fetchServices();
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="text-center py-8 text-gray-400">Loading services...</div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h2 className="text-2xl font-bold text-white">
//             🔧 Service Management
//           </h2>
//           <p className="text-gray-400 text-sm mt-1">Manage your IT services</p>
//         </div>
//         <button
//           onClick={() => {
//             setEditing(null);
//             setFormData({
//               name: "",
//               category: "",
//               description: "",
//               shortDesc: "",
//               price: "",
//               duration: "1 hour",
//               images: [],
//               technician: {
//                 name: "",
//                 title: "",
//                 avatar: "",
//                 experience: "",
//                 bio: "",
//               },
//               isActive: true,
//               isFeatured: false,
//             });
//             setShowForm(!showForm);
//           }}
//           className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition flex items-center gap-2"
//         >
//           <FaPlus /> Add Service
//         </button>
//       </div>

//       {error && (
//         <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-xl">
//           <FaTimes className="inline mr-2" /> {error}
//         </div>
//       )}
//       {success && (
//         <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-200 px-4 py-3 rounded-xl">
//           <FaCheck className="inline mr-2" /> {success}
//         </div>
//       )}

//       {/* Form */}
//       {showForm && (
//         <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
//           <h3 className="text-lg font-bold text-white mb-4">
//             {editing ? "Edit Service" : "Create New Service"}
//           </h3>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-1">
//                   Service Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-1">
//                   Category *
//                 </label>
//                 <select
//                   name="category"
//                   value={formData.category}
//                   onChange={handleChange}
//                   className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//                   required
//                 >
//                   <option value="">Select Category</option>
//                   {SERVICE_CATEGORIES.map((cat) => (
//                     <option key={cat} value={cat}>
//                       {cat}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1">
//                 Short Description
//               </label>
//               <input
//                 type="text"
//                 name="shortDesc"
//                 value={formData.shortDesc}
//                 onChange={handleChange}
//                 placeholder="Brief description for listing"
//                 className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-1">
//                 Full Description *
//               </label>
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 rows="3"
//                 placeholder="Detailed service description"
//                 className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//                 required
//               />
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-1">
//                   Price (Rs.)
//                 </label>
//                 <input
//                   type="number"
//                   name="price"
//                   value={formData.price}
//                   onChange={handleChange}
//                   placeholder="0"
//                   className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-1">
//                   Duration
//                 </label>
//                 <select
//                   name="duration"
//                   value={formData.duration}
//                   onChange={handleChange}
//                   className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//                 >
//                   <option value="30 mins">30 mins</option>
//                   <option value="1 hour">1 hour</option>
//                   <option value="1.5 hours">1.5 hours</option>
//                   <option value="2 hours">2 hours</option>
//                   <option value="3 hours">3 hours</option>
//                   <option value="4+ hours">4+ hours</option>
//                 </select>
//               </div>
//             </div>

//             <div className="border-t border-slate-700 pt-4">
//               <h4 className="text-md font-semibold text-white mb-3">
//                 Technician Details
//               </h4>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-1">
//                     Technician Name
//                   </label>
//                   <input
//                     type="text"
//                     name="technician.name"
//                     value={formData.technician.name}
//                     onChange={handleChange}
//                     placeholder="Expert name"
//                     className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-1">
//                     Title
//                   </label>
//                   <input
//                     type="text"
//                     name="technician.title"
//                     value={formData.technician.title}
//                     onChange={handleChange}
//                     placeholder="e.g., Senior Technician"
//                     className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//                   />
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-1">
//                     Experience
//                   </label>
//                   <input
//                     type="text"
//                     name="technician.experience"
//                     value={formData.technician.experience}
//                     onChange={handleChange}
//                     placeholder="e.g., 5 years"
//                     className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-1">
//                     Bio
//                   </label>
//                   <input
//                     type="text"
//                     name="technician.bio"
//                     value={formData.technician.bio}
//                     onChange={handleChange}
//                     placeholder="Short bio"
//                     className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="flex items-center gap-6">
//               <label className="flex items-center gap-2 text-gray-300">
//                 <input
//                   type="checkbox"
//                   name="isActive"
//                   checked={formData.isActive}
//                   onChange={handleChange}
//                   className="w-4 h-4 rounded border-gray-600 text-emerald-500 focus:ring-emerald-500"
//                 />
//                 Active
//               </label>
//               <label className="flex items-center gap-2 text-gray-300">
//                 <input
//                   type="checkbox"
//                   name="isFeatured"
//                   checked={formData.isFeatured}
//                   onChange={handleChange}
//                   className="w-4 h-4 rounded border-gray-600 text-emerald-500 focus:ring-emerald-500"
//                 />
//                 Featured
//               </label>
//             </div>

//             <div className="flex gap-3 pt-2">
//               <button
//                 type="submit"
//                 className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition"
//               >
//                 {editing ? "Update Service" : "Create Service"}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowForm(false);
//                   setEditing(null);
//                 }}
//                 className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition"
//               >
//                 Cancel
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Services List */}
//       <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-slate-700/50 border-b border-slate-700">
//               <tr>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
//                   Service
//                 </th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
//                   Category
//                 </th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
//                   Technician
//                 </th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
//                   Status
//                 </th>
//                 <th className="px-4 py-3 text-center text-sm font-semibold text-gray-300">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {services.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan="5"
//                     className="px-4 py-8 text-center text-gray-400"
//                   >
//                     No services found
//                   </td>
//                 </tr>
//               ) : (
//                 services.map((service) => (
//                   <tr
//                     key={service._id}
//                     className="border-t border-slate-700/50 hover:bg-slate-700/30 transition"
//                   >
//                     <td className="px-4 py-3">
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">
//                           {service.category === "Laptop Repair"
//                             ? "💻"
//                             : service.category === "CCTV Installation"
//                               ? "📹"
//                               : service.category === "Printer Service"
//                                 ? "🖨️"
//                                 : service.category === "TV Wall Mount"
//                                   ? "📺"
//                                   : service.category === "Networking"
//                                     ? "🌐"
//                                     : "🔧"}
//                         </div>
//                         <div>
//                           <div className="font-medium text-white">
//                             {service.name}
//                           </div>
//                           <div className="text-xs text-gray-400">
//                             {service.duration}
//                           </div>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-4 py-3 text-gray-300">
//                       {service.category}
//                     </td>
//                     <td className="px-4 py-3 text-gray-300">
//                       {service.technician?.name || "Not assigned"}
//                     </td>
//                     <td className="px-4 py-3">
//                       <span
//                         className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           service.isActive
//                             ? "bg-emerald-500/20 text-emerald-400"
//                             : "bg-red-500/20 text-red-400"
//                         }`}
//                       >
//                         {service.isActive ? "Active" : "Inactive"}
//                       </span>
//                       {service.isFeatured && (
//                         <span className="ml-2 px-2 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-400">
//                           ⭐ Featured
//                         </span>
//                       )}
//                     </td>
//                     <td className="px-4 py-3">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           onClick={() => handleEdit(service)}
//                           className="p-2 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 rounded-lg transition"
//                         >
//                           <FaEdit />
//                         </button>
//                         <button
//                           onClick={() => handleDelete(service._id)}
//                           className="p-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg transition"
//                         >
//                           <FaTrash />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import {
  FaEdit,
  FaTrash,
  FaPlus,
  FaCheck,
  FaTimes,
  FaEye,
} from "react-icons/fa";

const SERVICE_CATEGORIES = [
  "Laptop Repair",
  "CCTV Installation",
  "Printer Service",
  "TV Wall Mount",
  "Networking",
  "PC Setup",
  "Data Recovery",
];

export default function ServiceManagement() {
  const { token } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  // ✅ Add state for image upload
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    shortDesc: "",
    price: "",
    duration: "1 hour",
    images: [],
    technician: {
      name: "",
      title: "",
      avatar: "",
      experience: "",
      bio: "",
    },
    isActive: true,
    isFeatured: false,
  });

  useEffect(() => {
    fetchServices();
  }, [token]);

  async function fetchServices() {
    try {
      setLoading(true);
      const res = await fetch("/api/services", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch services");
      const data = await res.json();
      setServices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // ✅ Add image upload handler
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    const formDataUpload = new FormData();
    formDataUpload.append("image", file);

    try {
      const res = await fetch("/api/products/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataUpload,
      });

      if (!res.ok) throw new Error("Failed to upload image");
      const data = await res.json();

      setFormData((prev) => ({
        ...prev,
        images: [data.url, ...(prev.images || [])],
      }));
      setImagePreview(data.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploadingImage(false);
    }
  };

  // ✅ Remove image
  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const url = editing ? `/api/services/${editing._id}` : "/api/services";
      const method = editing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to save service");
      }

      setSuccess(
        editing
          ? "Service updated successfully!"
          : "Service created successfully!",
      );
      setTimeout(() => setSuccess(""), 3000);
      setShowForm(false);
      setEditing(null);
      setFormData({
        name: "",
        category: "",
        description: "",
        shortDesc: "",
        price: "",
        duration: "1 hour",
        images: [],
        technician: {
          name: "",
          title: "",
          avatar: "",
          experience: "",
          bio: "",
        },
        isActive: true,
        isFeatured: false,
      });
      fetchServices();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (service) => {
    setEditing(service);
    setFormData({
      name: service.name || "",
      category: service.category || "",
      description: service.description || "",
      shortDesc: service.shortDesc || "",
      price: service.price || "",
      duration: service.duration || "1 hour",
      images: service.images || [],
      technician: {
        name: service.technician?.name || "",
        title: service.technician?.title || "",
        avatar: service.technician?.avatar || "",
        experience: service.technician?.experience || "",
        bio: service.technician?.bio || "",
      },
      isActive: service.isActive !== undefined ? service.isActive : true,
      isFeatured: service.isFeatured || false,
    });
    setShowForm(true);
  };

  const handleDelete = async (serviceId) => {
    if (!window.confirm("Are you sure you want to delete this service?"))
      return;
    try {
      const res = await fetch(`/api/services/${serviceId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete service");
      setSuccess("Service deleted successfully!");
      setTimeout(() => setSuccess(""), 3000);
      fetchServices();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8 text-gray-400">Loading services...</div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            🔧 Service Management
          </h2>
          <p className="text-gray-400 text-sm mt-1">Manage your IT services</p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setFormData({
              name: "",
              category: "",
              description: "",
              shortDesc: "",
              price: "",
              duration: "1 hour",
              images: [],
              technician: {
                name: "",
                title: "",
                avatar: "",
                experience: "",
                bio: "",
              },
              isActive: true,
              isFeatured: false,
            });
            setShowForm(!showForm);
          }}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition flex items-center gap-2"
        >
          <FaPlus /> Add Service
        </button>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-xl">
          <FaTimes className="inline mr-2" /> {error}
        </div>
      )}
      {success && (
        <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-200 px-4 py-3 rounded-xl">
          <FaCheck className="inline mr-2" /> {success}
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
          <h3 className="text-lg font-bold text-white mb-4">
            {editing ? "Edit Service" : "Create New Service"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Service Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                  required
                >
                  <option value="">Select Category</option>
                  {SERVICE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Short Description
              </label>
              <input
                type="text"
                name="shortDesc"
                value={formData.shortDesc}
                onChange={handleChange}
                placeholder="Brief description for listing"
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Full Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                placeholder="Detailed service description"
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            {/* ✅ Image Upload Section */}
            <div className="border-t border-slate-700 pt-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Service Images
              </label>
              <div className="flex items-center gap-4">
                <label className="cursor-pointer">
                  <div className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition flex items-center gap-2">
                    {uploadingImage ? "⏳ Uploading..." : "📤 Upload Image"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                      className="hidden"
                    />
                  </div>
                </label>
                <span className="text-xs text-gray-400">
                  PNG, JPG up to 5MB
                </span>
              </div>

              {/* Image Preview */}
              {formData.images?.length > 0 && (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {formData.images.map((url, idx) => (
                    <div key={idx} className="relative group">
                      <img
                        src={url}
                        alt={`Service ${idx + 1}`}
                        className="w-full h-24 object-cover rounded-lg border border-slate-700"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Price (Rs.)
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0"
                  className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Duration
                </label>
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="30 mins">30 mins</option>
                  <option value="1 hour">1 hour</option>
                  <option value="1.5 hours">1.5 hours</option>
                  <option value="2 hours">2 hours</option>
                  <option value="3 hours">3 hours</option>
                  <option value="4+ hours">4+ hours</option>
                </select>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-4">
              <h4 className="text-md font-semibold text-white mb-3">
                Technician Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Technician Name
                  </label>
                  <input
                    type="text"
                    name="technician.name"
                    value={formData.technician.name}
                    onChange={handleChange}
                    placeholder="Expert name"
                    className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    name="technician.title"
                    value={formData.technician.title}
                    onChange={handleChange}
                    placeholder="e.g., Senior Technician"
                    className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Experience
                  </label>
                  <input
                    type="text"
                    name="technician.experience"
                    value={formData.technician.experience}
                    onChange={handleChange}
                    placeholder="e.g., 5 years"
                    className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Bio
                  </label>
                  <input
                    type="text"
                    name="technician.bio"
                    value={formData.technician.bio}
                    onChange={handleChange}
                    placeholder="Short bio"
                    className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-gray-300">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-gray-600 text-emerald-500 focus:ring-emerald-500"
                />
                Active
              </label>
              <label className="flex items-center gap-2 text-gray-300">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={formData.isFeatured}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-gray-600 text-emerald-500 focus:ring-emerald-500"
                />
                Featured
              </label>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition"
              >
                {editing ? "Update Service" : "Create Service"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditing(null);
                }}
                className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Services List */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50 border-b border-slate-700">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                  Service
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                  Technician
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
              {services.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-4 py-8 text-center text-gray-400"
                  >
                    No services found
                  </td>
                </tr>
              ) : (
                services.map((service) => (
                  <tr
                    key={service._id}
                    className="border-t border-slate-700/50 hover:bg-slate-700/30 transition"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">
                          {service.category === "Laptop Repair"
                            ? "💻"
                            : service.category === "CCTV Installation"
                              ? "📹"
                              : service.category === "Printer Service"
                                ? "🖨️"
                                : service.category === "TV Wall Mount"
                                  ? "📺"
                                  : service.category === "Networking"
                                    ? "🌐"
                                    : "🔧"}
                        </div>
                        <div>
                          <div className="font-medium text-white">
                            {service.name}
                          </div>
                          <div className="text-xs text-gray-400">
                            {service.duration}
                          </div>
                          {/* ✅ Show image count if available */}
                          {service.images?.length > 0 && (
                            <div className="text-xs text-gray-500 mt-1">
                              📷 {service.images.length} image
                              {service.images.length > 1 ? "s" : ""}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {service.category}
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {service.technician?.name || "Not assigned"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          service.isActive
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {service.isActive ? "Active" : "Inactive"}
                      </span>
                      {service.isFeatured && (
                        <span className="ml-2 px-2 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-400">
                          ⭐ Featured
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(service)}
                          className="p-2 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 rounded-lg transition"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(service._id)}
                          className="p-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg transition"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
