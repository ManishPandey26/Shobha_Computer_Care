// import React, { useState, useEffect } from "react";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   FaCheck,
//   FaTimes,
//   FaClock,
//   FaEye,
//   FaCalendar,
//   FaPhone,
//   FaMapMarker,
// } from "react-icons/fa";

// export default function BookingManagement() {
//   const { token } = useAuth();
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [page, setPage] = useState(1);
//   const [total, setTotal] = useState(0);
//   const limit = 10;

//   useEffect(() => {
//     fetchBookings();
//   }, [token, page, statusFilter]);

//   async function fetchBookings() {
//     try {
//       setLoading(true);
//       const res = await fetch(
//         `/api/bookings/admin/all?status=${statusFilter}&page=${page}&limit=${limit}`,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         },
//       );
//       if (!res.ok) throw new Error("Failed to fetch bookings");
//       const data = await res.json();
//       setBookings(data.bookings || []);
//       setTotal(data.total || 0);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function updateBookingStatus(bookingId, status) {
//     try {
//       const res = await fetch(`/api/bookings/admin/${bookingId}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ status }),
//       });
//       if (!res.ok) throw new Error("Failed to update booking");
//       setSuccess("Booking updated successfully!");
//       setTimeout(() => setSuccess(""), 3000);
//       fetchBookings();
//     } catch (err) {
//       setError(err.message);
//     }
//   }

//   const getStatusBadge = (status) => {
//     const styles = {
//       pending: "bg-yellow-500/20 text-yellow-400",
//       confirmed: "bg-blue-500/20 text-blue-400",
//       completed: "bg-emerald-500/20 text-emerald-400",
//       cancelled: "bg-red-500/20 text-red-400",
//     };
//     const icons = {
//       pending: <FaClock className="inline mr-1" size={12} />,
//       confirmed: <FaCheck className="inline mr-1" size={12} />,
//       completed: <FaCheck className="inline mr-1" size={12} />,
//       cancelled: <FaTimes className="inline mr-1" size={12} />,
//     };
//     return (
//       <span
//         className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] || styles.pending}`}
//       >
//         {icons[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
//       </span>
//     );
//   };

//   const totalPages = Math.ceil(total / limit);

//   if (loading) {
//     return (
//       <div className="text-center py-8 text-gray-400">Loading bookings...</div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h2 className="text-2xl font-bold text-white">
//             📅 Booking Management
//           </h2>
//           <p className="text-gray-400 text-sm mt-1">
//             Manage customer service bookings
//           </p>
//         </div>
//         <div className="text-sm text-gray-400">
//           Total: <span className="text-white font-bold">{total}</span>
//         </div>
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

//       {/* Filters */}
//       <div className="flex flex-wrap gap-2">
//         {["all", "pending", "confirmed", "completed", "cancelled"].map(
//           (status) => (
//             <button
//               key={status}
//               onClick={() => setStatusFilter(status)}
//               className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
//                 statusFilter === status
//                   ? "bg-emerald-600 text-white"
//                   : "bg-slate-800/50 text-gray-300 hover:bg-slate-700/50 border border-slate-700"
//               }`}
//             >
//               {status.charAt(0).toUpperCase() + status.slice(1)}
//             </button>
//           ),
//         )}
//       </div>

//       {bookings.length === 0 ? (
//         <div className="text-center py-16 bg-slate-800/30 rounded-xl border border-slate-700">
//           <p className="text-6xl mb-4">📅</p>
//           <p className="text-xl text-gray-400 font-medium">No bookings found</p>
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {bookings.map((booking) => (
//             <div
//               key={booking._id}
//               className="bg-slate-800/50 rounded-xl border border-slate-700 p-5 hover:border-slate-500 transition"
//             >
//               <div className="flex flex-wrap items-start justify-between gap-4">
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-3 mb-2">
//                     <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">
//                       {booking.service?.category === "Laptop Repair"
//                         ? "💻"
//                         : booking.service?.category === "CCTV Installation"
//                           ? "📹"
//                           : booking.service?.category === "Printer Service"
//                             ? "🖨️"
//                             : booking.service?.category === "TV Wall Mount"
//                               ? "📺"
//                               : booking.service?.category === "Networking"
//                                 ? "🌐"
//                                 : "🔧"}
//                     </div>
//                     <div className="min-w-0">
//                       <div className="font-semibold text-white">
//                         {booking.service?.name || "Unknown Service"}
//                       </div>
//                       <div className="text-sm text-gray-400">
//                         {booking.service?.category}
//                       </div>
//                     </div>
//                   </div>
//                   <div className="flex flex-wrap gap-4 text-sm text-gray-300">
//                     <span className="flex items-center gap-1">
//                       <FaCalendar size={14} />{" "}
//                       {new Date(booking.date).toLocaleDateString()}
//                     </span>
//                     <span className="flex items-center gap-1">
//                       <FaClock size={14} /> {booking.time}
//                     </span>
//                     <span className="flex items-center gap-1">
//                       <FaPhone size={14} /> {booking.customerPhone || "N/A"}
//                     </span>
//                     {booking.customerAddress && (
//                       <span className="flex items-center gap-1">
//                         <FaMapMarker size={14} /> {booking.customerAddress}
//                       </span>
//                     )}
//                   </div>
//                   <div className="text-sm text-gray-400 mt-1">
//                     Customer: {booking.customerName} ({booking.customerEmail})
//                   </div>
//                   {booking.notes && (
//                     <p className="text-sm text-gray-500 mt-1">
//                       Note: {booking.notes}
//                     </p>
//                   )}
//                   <div className="text-xs text-gray-500 mt-1">
//                     Booking #: {booking.bookingNumber}
//                   </div>
//                 </div>
//                 <div className="flex flex-col items-end gap-3">
//                   {getStatusBadge(booking.status)}
//                   <div className="flex gap-2">
//                     {booking.status === "pending" && (
//                       <>
//                         <button
//                           onClick={() =>
//                             updateBookingStatus(booking._id, "confirmed")
//                           }
//                           className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-lg transition"
//                         >
//                           <FaCheck className="inline mr-1" size={12} /> Confirm
//                         </button>
//                         <button
//                           onClick={() =>
//                             updateBookingStatus(booking._id, "cancelled")
//                           }
//                           className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition"
//                         >
//                           <FaTimes className="inline mr-1" size={12} /> Cancel
//                         </button>
//                       </>
//                     )}
//                     {booking.status === "confirmed" && (
//                       <>
//                         <button
//                           onClick={() =>
//                             updateBookingStatus(booking._id, "completed")
//                           }
//                           className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-lg transition"
//                         >
//                           <FaCheck className="inline mr-1" size={12} /> Complete
//                         </button>
//                         <button
//                           onClick={() =>
//                             updateBookingStatus(booking._id, "cancelled")
//                           }
//                           className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition"
//                         >
//                           <FaTimes className="inline mr-1" size={12} /> Cancel
//                         </button>
//                       </>
//                     )}
//                     {booking.status === "completed" && (
//                       <span className="text-xs text-gray-400">Completed</span>
//                     )}
//                     {booking.status === "cancelled" && (
//                       <span className="text-xs text-gray-400">Cancelled</span>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}

//           {/* Pagination */}
//           {totalPages > 1 && (
//             <div className="flex items-center justify-between mt-4">
//               <div className="text-sm text-gray-400">
//                 Showing {Math.min((page - 1) * limit + 1, total)} to{" "}
//                 {Math.min(page * limit, total)} of {total} bookings
//               </div>
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => setPage(Math.max(1, page - 1))}
//                   disabled={page === 1}
//                   className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 hover:bg-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                 >
//                   Previous
//                 </button>
//                 <span className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 bg-slate-800/50">
//                   Page {page} of {totalPages}
//                 </span>
//                 <button
//                   onClick={() => setPage(Math.min(totalPages, page + 1))}
//                   disabled={page === totalPages}
//                   className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 hover:bg-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                 >
//                   Next
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import {
  FaCheck,
  FaTimes,
  FaClock,
  FaEye,
  FaCalendar,
  FaPhone,
  FaMapMarker,
  FaEnvelope,
} from "react-icons/fa";

export default function BookingManagement() {
  const { token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  // ✅ State for custom message
  const [customMessage, setCustomMessage] = useState("");
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, [token, page, statusFilter]);

  async function fetchBookings() {
    try {
      setLoading(true);
      const res = await fetch(
        `/api/bookings/admin/all?status=${statusFilter}&page=${page}&limit=${limit}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (!res.ok) throw new Error("Failed to fetch bookings");
      const data = await res.json();
      setBookings(data.bookings || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // ✅ Update booking function with custom message
  async function updateBookingStatus(bookingId, status, message = "") {
    try {
      const res = await fetch(`/api/bookings/admin/${bookingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, customMessage: message }),
      });
      if (!res.ok) throw new Error("Failed to update booking");
      const data = await res.json();
      setSuccess(data.message || "Booking updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
      setCustomMessage("");
      setSelectedBookingId(null);
      fetchBookings();
    } catch (err) {
      setError(err.message);
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      pending: "bg-yellow-500/20 text-yellow-400",
      confirmed: "bg-blue-500/20 text-blue-400",
      completed: "bg-emerald-500/20 text-emerald-400",
      cancelled: "bg-red-500/20 text-red-400",
    };
    const icons = {
      pending: <FaClock className="inline mr-1" size={12} />,
      confirmed: <FaCheck className="inline mr-1" size={12} />,
      completed: <FaCheck className="inline mr-1" size={12} />,
      cancelled: <FaTimes className="inline mr-1" size={12} />,
    };
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] || styles.pending}`}
      >
        {icons[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const totalPages = Math.ceil(total / limit);

  if (loading) {
    return (
      <div className="text-center py-8 text-gray-400">Loading bookings...</div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            📅 Booking Management
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Manage customer service bookings
          </p>
        </div>
        <div className="text-sm text-gray-400">
          Total: <span className="text-white font-bold">{total}</span>
        </div>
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

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {["all", "pending", "confirmed", "completed", "cancelled"].map(
          (status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                statusFilter === status
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-800/50 text-gray-300 hover:bg-slate-700/50 border border-slate-700"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ),
        )}
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16 bg-slate-800/30 rounded-xl border border-slate-700">
          <p className="text-6xl mb-4">📅</p>
          <p className="text-xl text-gray-400 font-medium">No bookings found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-slate-800/50 rounded-xl border border-slate-700 p-5 hover:border-slate-500 transition"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl">
                      {booking.service?.category === "Laptop Repair"
                        ? "💻"
                        : booking.service?.category === "CCTV Installation"
                          ? "📹"
                          : booking.service?.category === "Printer Service"
                            ? "🖨️"
                            : booking.service?.category === "TV Wall Mount"
                              ? "📺"
                              : booking.service?.category === "Networking"
                                ? "🌐"
                                : "🔧"}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-white">
                        {booking.service?.name || "Unknown Service"}
                      </div>
                      <div className="text-sm text-gray-400">
                        {booking.service?.category}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                    <span className="flex items-center gap-1">
                      <FaCalendar size={14} />{" "}
                      {new Date(booking.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaClock size={14} /> {booking.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaPhone size={14} /> {booking.customerPhone || "N/A"}
                    </span>
                    {booking.customerAddress && (
                      <span className="flex items-center gap-1">
                        <FaMapMarker size={14} /> {booking.customerAddress}
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">
                    Customer: {booking.customerName} ({booking.customerEmail})
                  </div>
                  {booking.notes && (
                    <p className="text-sm text-gray-500 mt-1">
                      Note: {booking.notes}
                    </p>
                  )}
                  <div className="text-xs text-gray-500 mt-1">
                    Booking #: {booking.bookingNumber}
                  </div>

                  {/* ✅ Custom Message Input */}
                  {(booking.status === "pending" ||
                    booking.status === "confirmed") && (
                    <div className="flex items-center gap-2 mt-3">
                      <FaEnvelope size={14} className="text-gray-500" />
                      <input
                        type="text"
                        value={
                          selectedBookingId === booking._id ? customMessage : ""
                        }
                        onChange={(e) => {
                          setSelectedBookingId(booking._id);
                          setCustomMessage(e.target.value);
                        }}
                        onFocus={() => setSelectedBookingId(booking._id)}
                        placeholder="Add a note for customer (optional)..."
                        className="flex-1 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                      />
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-3">
                  {getStatusBadge(booking.status)}
                  <div className="flex gap-2">
                    {booking.status === "pending" && (
                      <>
                        <button
                          onClick={() =>
                            updateBookingStatus(
                              booking._id,
                              "confirmed",
                              selectedBookingId === booking._id
                                ? customMessage
                                : "",
                            )
                          }
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-lg transition"
                        >
                          <FaCheck className="inline mr-1" size={12} /> Confirm
                        </button>
                        <button
                          onClick={() =>
                            updateBookingStatus(
                              booking._id,
                              "cancelled",
                              selectedBookingId === booking._id
                                ? customMessage
                                : "",
                            )
                          }
                          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition"
                        >
                          <FaTimes className="inline mr-1" size={12} /> Cancel
                        </button>
                      </>
                    )}
                    {booking.status === "confirmed" && (
                      <>
                        <button
                          onClick={() =>
                            updateBookingStatus(
                              booking._id,
                              "completed",
                              selectedBookingId === booking._id
                                ? customMessage
                                : "",
                            )
                          }
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-lg transition"
                        >
                          <FaCheck className="inline mr-1" size={12} /> Complete
                        </button>
                        <button
                          onClick={() =>
                            updateBookingStatus(
                              booking._id,
                              "cancelled",
                              selectedBookingId === booking._id
                                ? customMessage
                                : "",
                            )
                          }
                          className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition"
                        >
                          <FaTimes className="inline mr-1" size={12} /> Cancel
                        </button>
                      </>
                    )}
                    {booking.status === "completed" && (
                      <span className="text-xs text-gray-400">Completed</span>
                    )}
                    {booking.status === "cancelled" && (
                      <span className="text-xs text-gray-400">Cancelled</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-gray-400">
                Showing {Math.min((page - 1) * limit + 1, total)} to{" "}
                {Math.min(page * limit, total)} of {total} bookings
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 hover:bg-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <span className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 bg-slate-800/50">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-gray-300 hover:bg-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
