// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { FaSearch, FaClock, FaUser, FaStar, FaWhatsapp } from "react-icons/fa";
// import { motion } from "framer-motion";

// const SERVICE_CATEGORIES = [
//   "All",
//   "Laptop Repair",
//   "CCTV Installation",
//   "Printer Service",
//   "TV Wall Mount",
//   "Networking",
//   "PC Setup",
//   "Data Recovery",
// ];

// export default function Services() {
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [searchQuery, setSearchQuery] = useState("");

//   useEffect(() => {
//     fetchServices();
//   }, []);

//   async function fetchServices() {
//     try {
//       setLoading(true);
//       const res = await fetch("/api/services");
//       if (!res.ok) throw new Error("Failed to fetch services");
//       const data = await res.json();
//       setServices(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   const filteredServices = services.filter((service) => {
//     const matchCategory =
//       selectedCategory === "All" || service.category === selectedCategory;
//     const matchSearch =
//       service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       service.description.toLowerCase().includes(searchQuery.toLowerCase());
//     return matchCategory && matchSearch;
//   });

//   const getCategoryIcon = (category) => {
//     const icons = {
//       "Laptop Repair": "💻",
//       "CCTV Installation": "📹",
//       "Printer Service": "🖨️",
//       "TV Wall Mount": "📺",
//       Networking: "🌐",
//       "PC Setup": "🖥️",
//       "Data Recovery": "💾",
//     };
//     return icons[category] || "🔧";
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
//           <p className="mt-4 text-gray-500">Loading services...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero Section */}
//       <div className="bg-gradient-to-r from-green-700 to-green-600 py-16">
//         <div className="max-w-7xl mx-auto px-4 text-center text-white">
//           <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
//           <p className="text-lg text-green-100 max-w-2xl mx-auto">
//             Professional IT services at your doorstep. Book an appointment with
//             our expert technicians.
//           </p>
//         </div>
//       </div>

//       {/* Search & Filter */}
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         <div className="flex flex-col md:flex-row gap-4 mb-8">
//           <div className="flex-1 relative">
//             <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search services..."
//               className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
//             />
//           </div>
//           <div className="flex flex-wrap gap-2">
//             {SERVICE_CATEGORIES.map((cat) => (
//               <button
//                 key={cat}
//                 onClick={() => setSelectedCategory(cat)}
//                 className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
//                   selectedCategory === cat
//                     ? "bg-green-600 text-white"
//                     : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
//                 }`}
//               >
//                 {cat}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Services Grid */}
//         {filteredServices.length === 0 ? (
//           <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
//             <p className="text-6xl mb-4">🔧</p>
//             <p className="text-xl text-gray-500 font-medium">
//               No services found
//             </p>
//             <p className="text-gray-400 mt-2">
//               Try adjusting your search or filters
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredServices.map((service, index) => (
//               <motion.div
//                 key={service._id}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.05 }}
//                 className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
//               >
//                 {/* Image */}
//                 <div className="relative h-48 bg-gray-100 overflow-hidden">
//                   {service.images?.[0] ? (
//                     <img
//                       src={service.images[0]}
//                       alt={service.name}
//                       className="w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-green-50 to-blue-50">
//                       {getCategoryIcon(service.category)}
//                     </div>
//                   )}
//                   <span className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
//                     {service.duration || "1 hour"}
//                   </span>
//                   {service.isFeatured && (
//                     <span className="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full">
//                       ⭐ Featured
//                     </span>
//                   )}
//                 </div>

//                 {/* Content */}
//                 <div className="p-5">
//                   <div className="flex items-center gap-2 mb-2">
//                     <span className="text-sm text-green-600 font-medium">
//                       {service.category}
//                     </span>
//                   </div>
//                   <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
//                     {service.name}
//                   </h3>
//                   <p className="text-sm text-gray-500 mb-3 line-clamp-2">
//                     {service.shortDesc || service.description}
//                   </p>

//                   {/* Technician */}
//                   <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
//                     <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-sm">
//                       {service.technician?.name?.charAt(0) || "T"}
//                     </div>
//                     <div>
//                       <p className="text-sm font-medium text-gray-800">
//                         {service.technician?.name || "Expert Technician"}
//                       </p>
//                       <p className="text-xs text-gray-500">
//                         {service.technician?.title || "Certified Professional"}
//                       </p>
//                     </div>
//                   </div>

//                   <Link to={`/service/${service._id}`}>
//                     <button className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition">
//                       Book Now →
//                     </button>
//                   </Link>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Floating WhatsApp */}
//       <motion.a
//         href="https://wa.me/9864400400"
//         target="_blank"
//         rel="noreferrer"
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.95 }}
//         animate={{
//           boxShadow: [
//             "0 0 0px rgba(34,197,94,0)",
//             "0 0 22px rgba(34,197,94,0.6)",
//             "0 0 0px rgba(34,197,94,0)",
//           ],
//         }}
//         transition={{ duration: 2, repeat: Infinity }}
//         className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-xl hover:bg-green-600 transition-all"
//       >
//         <FaWhatsapp className="text-white text-2xl" />
//       </motion.a>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaClock,
  FaUser,
  FaStar,
  FaWhatsapp,
  FaArrowRight,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

const SERVICE_CATEGORIES = [
  "All",
  "Laptop Repair",
  "CCTV Installation",
  "Printer Service",
  "TV Wall Mount",
  "Networking",
  "PC Setup",
  "Data Recovery",
];

// Category icons and colors
const CATEGORY_STYLES = {
  "Laptop Repair": {
    icon: "💻",
    color: "from-blue-500 to-blue-600",
    bg: "bg-blue-50",
  },
  "CCTV Installation": {
    icon: "📹",
    color: "from-red-500 to-red-600",
    bg: "bg-red-50",
  },
  "Printer Service": {
    icon: "🖨️",
    color: "from-purple-500 to-purple-600",
    bg: "bg-purple-50",
  },
  "TV Wall Mount": {
    icon: "📺",
    color: "from-indigo-500 to-indigo-600",
    bg: "bg-indigo-50",
  },
  Networking: {
    icon: "🌐",
    color: "from-cyan-500 to-cyan-600",
    bg: "bg-cyan-50",
  },
  "PC Setup": {
    icon: "🖥️",
    color: "from-emerald-500 to-emerald-600",
    bg: "bg-emerald-50",
  },
  "Data Recovery": {
    icon: "💾",
    color: "from-amber-500 to-amber-600",
    bg: "bg-amber-50",
  },
};

export default function Services() {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchServices();
  }, []);

  async function fetchServices() {
    try {
      setLoading(true);
      const res = await fetch("/api/services");
      if (!res.ok) throw new Error("Failed to fetch services");
      const data = await res.json();
      setServices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const filteredServices = services.filter((service) => {
    const matchCategory =
      selectedCategory === "All" || service.category === selectedCategory;
    const matchSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const getCategoryStyle = (category) => {
    return (
      CATEGORY_STYLES[category] || {
        icon: "🔧",
        color: "from-gray-500 to-gray-600",
        bg: "bg-gray-50",
      }
    );
  };

  // Featured services (first 3)
  const featuredServices = filteredServices
    .filter((s) => s.isFeatured)
    .slice(0, 3);
  const regularServices = filteredServices.filter((s) => !s.isFeatured);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - More Attractive */}
      <div className="relative bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-32 translate-y-32"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              🔧 IT Services
            </h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Professional IT services at your doorstep. Book an appointment
              with our expert technicians.
            </p>

            {/* Search Bar - Moved Here */}
            <div className="max-w-2xl mx-auto mt-8">
              <div className="relative bg-white rounded-full shadow-xl">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for services..."
                  className="w-full pl-6 pr-14 py-4 rounded-full text-gray-800 placeholder-gray-400 focus:outline-none text-base"
                />
                <FaSearch className="absolute right-5 top-1/2 -translate-y-1/2 text-green-600 text-xl" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Category Filters - Styled */}
      <div className="max-w-7xl mx-auto px-4 -mt-6 relative z-10">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-green-600 text-white shadow-lg shadow-green-600/30"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat === "All" ? "📋 All" : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <p className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-semibold text-gray-700">
            {filteredServices.length}
          </span>{" "}
          services
          {selectedCategory !== "All" && ` in ${selectedCategory}`}
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        {filteredServices.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
            <p className="text-7xl mb-4">🔧</p>
            <p className="text-xl text-gray-500 font-medium">
              No services found
            </p>
            <p className="text-gray-400 mt-2">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, index) => {
              const style = getCategoryStyle(service.category);
              const isFeatured = service.isFeatured;

              return (
                <motion.div
                  key={service._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-white rounded-xl border-2 overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 ${
                    isFeatured
                      ? "border-yellow-400 shadow-lg shadow-yellow-400/20"
                      : "border-gray-200"
                  }`}
                >
                  {/* Image */}
                  <div className="relative h-52 bg-gradient-to-r from-gray-100 to-gray-200 overflow-hidden">
                    {service.images?.[0] ? (
                      <img
                        src={service.images[0]}
                        alt={service.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div
                        className={`w-full h-full flex items-center justify-center text-7xl bg-gradient-to-r ${style.color}`}
                      >
                        <span className="text-white">{style.icon}</span>
                      </div>
                    )}

                    {isFeatured && (
                      <span className="absolute top-3 left-3 bg-yellow-400 text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        ⭐ Featured
                      </span>
                    )}

                    <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                      ⏱ {service.duration || "1 hour"}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-xs font-medium px-3 py-1 rounded-full ${style.bg} text-gray-700`}
                      >
                        {service.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
                      {service.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                      {service.shortDesc || service.description}
                    </p>

                    {/* Technician */}
                    {service.technician?.name && (
                      <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-xl">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center text-white font-bold text-sm">
                          {service.technician.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-800">
                            {service.technician.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {service.technician.title || "Expert Technician"}
                          </p>
                        </div>
                        {service.technician.experience && (
                          <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                            {service.technician.experience}
                          </span>
                        )}
                      </div>
                    )}

                    <Link to={`/service/${service._id}`}>
                      <button className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-xl transition flex items-center justify-center gap-2 group">
                        Book Now
                        <FaArrowRight className="group-hover:translate-x-1 transition" />
                      </button>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating WhatsApp */}
      <motion.a
        href="https://wa.me/9864400400"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 0px rgba(34,197,94,0)",
            "0 0 22px rgba(34,197,94,0.6)",
            "0 0 0px rgba(34,197,94,0)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-xl hover:bg-green-600 transition-all"
      >
        <FaWhatsapp className="text-white text-2xl" />
      </motion.a>
    </div>
  );
}
