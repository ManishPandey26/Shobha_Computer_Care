// import React, { useState, useEffect } from "react";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   FaEnvelope,
//   FaEnvelopeOpen,
//   FaReply,
//   FaTrash,
//   FaCheck,
//   FaTimes,
//   FaClock,
//   FaSearch,
//   FaFilter,
//   FaPaperPlane,
//   FaArchive,
// } from "react-icons/fa";

// export default function ContactMessages() {
//   const { token } = useAuth();
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [page, setPage] = useState(1);
//   const [total, setTotal] = useState(0);
//   const [status, setStatus] = useState("all");
//   const [search, setSearch] = useState("");
//   const [stats, setStats] = useState({});
//   const [selectedMessage, setSelectedMessage] = useState(null);
//   const [showReplyModal, setShowReplyModal] = useState(false);
//   const [replyText, setReplyText] = useState("");
//   const [sendingReply, setSendingReply] = useState(false);
//   const limit = 10;

//   useEffect(() => {
//     fetchMessages();
//   }, [token, page, status, search]);

//   async function fetchMessages() {
//     try {
//       setLoading(true);
//       setError("");
//       const url = `/api/contact/admin?status=${status}&page=${page}&limit=${limit}${search ? `&search=${search}` : ""}`;
//       const res = await fetch(url, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (!res.ok) throw new Error("Failed to fetch messages");
//       const data = await res.json();
//       setMessages(data.messages || []);
//       setTotal(data.total || 0);
//       setStats(data.stats || {});
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function handleViewMessage(id) {
//     try {
//       const res = await fetch(`/api/contact/admin/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!res.ok) throw new Error("Failed to fetch message");
//       const data = await res.json();
//       setSelectedMessage(data);
//       fetchMessages(); // Refresh to update status
//     } catch (err) {
//       setError(err.message);
//     }
//   }

//   async function handleReply(e) {
//     e.preventDefault();
//     if (!replyText.trim()) {
//       setError("Please enter a reply message");
//       return;
//     }

//     try {
//       setSendingReply(true);
//       const res = await fetch(
//         `/api/contact/admin/${selectedMessage._id}/reply`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({ replyMessage: replyText }),
//         },
//       );

//       if (!res.ok) throw new Error("Failed to send reply");
//       const data = await res.json();
//       setSuccess("Reply sent successfully!");
//       setTimeout(() => setSuccess(""), 3000);
//       setShowReplyModal(false);
//       setReplyText("");
//       fetchMessages();
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setSendingReply(false);
//     }
//   }

//   async function handleUpdateStatus(id, newStatus) {
//     try {
//       const res = await fetch(`/api/contact/admin/${id}/status`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ status: newStatus }),
//       });
//       if (!res.ok) throw new Error("Failed to update status");
//       fetchMessages();
//     } catch (err) {
//       setError(err.message);
//     }
//   }

//   async function handleDelete(id) {
//     if (!window.confirm("Are you sure you want to delete this message?"))
//       return;
//     try {
//       const res = await fetch(`/api/contact/admin/${id}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!res.ok) throw new Error("Failed to delete message");
//       fetchMessages();
//     } catch (err) {
//       setError(err.message);
//     }
//   }

//   const getStatusBadge = (status) => {
//     const styles = {
//       unread: "bg-yellow-500/20 text-yellow-400",
//       read: "bg-blue-500/20 text-blue-400",
//       replied: "bg-emerald-500/20 text-emerald-400",
//       archived: "bg-gray-500/20 text-gray-400",
//     };
//     const icons = {
//       unread: <FaClock className="inline mr-1" size={12} />,
//       read: <FaEnvelopeOpen className="inline mr-1" size={12} />,
//       replied: <FaReply className="inline mr-1" size={12} />,
//       archived: <FaArchive className="inline mr-1" size={12} />,
//     };
//     return (
//       <span
//         className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] || styles.unread}`}
//       >
//         {icons[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
//       </span>
//     );
//   };

//   const totalPages = Math.ceil(total / limit);

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between flex-wrap gap-4">
//         <div>
//           <h2 className="text-2xl font-bold text-white">💬 Contact Messages</h2>
//           <p className="text-gray-400 text-sm mt-1">
//             Manage customer inquiries
//           </p>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="flex gap-2 text-sm text-gray-400">
//             <span>📬 {stats.unread || 0} Unread</span>
//             <span>📨 {stats.replied || 0} Replied</span>
//             <span>📦 {stats.total || 0} Total</span>
//           </div>
//         </div>
//       </div>

//       {/* Alerts */}
//       {error && (
//         <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-xl flex items-center gap-2">
//           <FaTimes /> {error}
//         </div>
//       )}
//       {success && (
//         <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-200 px-4 py-3 rounded-xl flex items-center gap-2">
//           <FaCheck /> {success}
//         </div>
//       )}

//       {/* Filters */}
//       <div className="flex flex-wrap gap-4 bg-slate-800/50 rounded-xl border border-slate-700 p-4">
//         <div className="flex items-center gap-2">
//           <FaFilter className="text-gray-400" />
//           <span className="text-sm text-gray-400">Status:</span>
//           <select
//             value={status}
//             onChange={(e) => setStatus(e.target.value)}
//             className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
//           >
//             <option value="all">All</option>
//             <option value="unread">Unread</option>
//             <option value="read">Read</option>
//             <option value="replied">Replied</option>
//             <option value="archived">Archived</option>
//           </select>
//         </div>
//         <div className="flex-1 min-w-[200px]">
//           <div className="relative">
//             <FaSearch
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//               size={14}
//             />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search by name, email, or message..."
//               className="w-full pl-9 pr-4 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Messages List */}
//       {loading ? (
//         <div className="text-center py-12">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto"></div>
//           <p className="mt-4 text-gray-400">Loading messages...</p>
//         </div>
//       ) : messages.length === 0 ? (
//         <div className="text-center py-16 bg-slate-800/30 rounded-xl border border-slate-700">
//           <div className="text-6xl mb-4">📭</div>
//           <p className="text-xl text-gray-400 font-medium">No messages found</p>
//           <p className="text-gray-500 mt-2">
//             Customer inquiries will appear here
//           </p>
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {messages.map((message) => (
//             <div
//               key={message._id}
//               className={`bg-slate-800/50 rounded-xl border p-4 hover:border-slate-500 transition ${
//                 message.status === "unread"
//                   ? "border-yellow-500/30"
//                   : "border-slate-700"
//               }`}
//             >
//               <div className="flex flex-wrap items-start justify-between gap-4">
//                 <div
//                   className="flex-1 min-w-0"
//                   onClick={() => handleViewMessage(message._id)}
//                 >
//                   <div className="flex items-center gap-3 mb-1">
//                     <div className="w-10 h-10 rounded-full bg-emerald-600/20 flex items-center justify-center text-emerald-400 font-bold text-sm">
//                       {message.name?.charAt(0) || "U"}
//                     </div>
//                     <div>
//                       <div className="font-semibold text-white">
//                         {message.name}
//                       </div>
//                       <div className="text-sm text-gray-400">
//                         {message.email}
//                       </div>
//                     </div>
//                   </div>
//                   <div className="ml-13">
//                     {message.subject && (
//                       <div className="text-sm font-medium text-gray-300">
//                         {message.subject}
//                       </div>
//                     )}
//                     <div className="text-sm text-gray-400 line-clamp-2 mt-1">
//                       {message.message}
//                     </div>
//                     <div className="text-xs text-gray-500 mt-1">
//                       {new Date(message.createdAt).toLocaleString()}
//                       {message.phone && ` • ${message.phone}`}
//                     </div>
//                   </div>
//                 </div>
//                 <div className="flex flex-col items-end gap-2">
//                   {getStatusBadge(message.status)}
//                   <div className="flex gap-2">
//                     <button
//                       onClick={() => {
//                         setSelectedMessage(message);
//                         setShowReplyModal(true);
//                       }}
//                       className="p-2 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 rounded-lg transition"
//                       title="Reply"
//                     >
//                       <FaReply />
//                     </button>
//                     {message.status !== "archived" && (
//                       <button
//                         onClick={() =>
//                           handleUpdateStatus(message._id, "archived")
//                         }
//                         className="p-2 bg-gray-600/20 hover:bg-gray-600/40 text-gray-400 rounded-lg transition"
//                         title="Archive"
//                       >
//                         <FaArchive />
//                       </button>
//                     )}
//                     <button
//                       onClick={() => handleDelete(message._id)}
//                       className="p-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg transition"
//                       title="Delete"
//                     >
//                       <FaTrash />
//                     </button>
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
//                 {Math.min(page * limit, total)} of {total} messages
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

//       {/* Reply Modal */}
//       {showReplyModal && selectedMessage && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
//           <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="p-6">
//               <div className="flex items-center justify-between mb-6">
//                 <h3 className="text-xl font-bold text-white">
//                   💬 Reply to {selectedMessage.name}
//                 </h3>
//                 <button
//                   onClick={() => {
//                     setShowReplyModal(false);
//                     setReplyText("");
//                   }}
//                   className="text-gray-400 hover:text-white transition-colors text-2xl"
//                 >
//                   ✕
//                 </button>
//               </div>

//               <div className="mb-4 p-4 bg-slate-700/30 rounded-lg">
//                 <p className="text-sm text-gray-400">Original Message:</p>
//                 <p className="text-white mt-1">{selectedMessage.message}</p>
//                 <div className="flex gap-4 mt-2 text-xs text-gray-500">
//                   <span>
//                     From: {selectedMessage.name} ({selectedMessage.email})
//                   </span>
//                   {selectedMessage.phone && (
//                     <span>Phone: {selectedMessage.phone}</span>
//                   )}
//                 </div>
//               </div>

//               <form onSubmit={handleReply}>
//                 <div className="mb-4">
//                   <label className="block text-sm font-medium text-gray-300 mb-1">
//                     Your Reply *
//                   </label>
//                   <textarea
//                     value={replyText}
//                     onChange={(e) => setReplyText(e.target.value)}
//                     rows="5"
//                     placeholder="Type your response here..."
//                     className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
//                     required
//                   />
//                 </div>
//                 <div className="flex gap-3">
//                   <button
//                     type="submit"
//                     disabled={sendingReply}
//                     className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition flex items-center gap-2 disabled:opacity-50"
//                   >
//                     <FaPaperPlane />{" "}
//                     {sendingReply ? "Sending..." : "Send Reply"}
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setShowReplyModal(false);
//                       setReplyText("");
//                     }}
//                     className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import {
  FaEnvelope,
  FaEnvelopeOpen,
  FaReply,
  FaTrash,
  FaCheck,
  FaTimes,
  FaClock,
  FaSearch,
  FaFilter,
  FaPaperPlane,
  FaArchive,
  FaInbox,
  FaUser,
  FaPhone,
  FaCalendar,
} from "react-icons/fa";

export default function ContactMessages() {
  const { token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [stats, setStats] = useState({});
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const limit = 10;

  useEffect(() => {
    fetchMessages();
  }, [token, page, status, search]);

  async function fetchMessages() {
    try {
      setLoading(true);
      setError("");
      const url = `/api/contact/admin?status=${status}&page=${page}&limit=${limit}${search ? `&search=${search}` : ""}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to fetch messages");
      const data = await res.json();
      setMessages(data.messages || []);
      setTotal(data.total || 0);
      setStats(data.stats || {});
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleViewMessage(id) {
    try {
      const res = await fetch(`/api/contact/admin/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch message");
      const data = await res.json();
      setSelectedMessage(data);
      fetchMessages(); // Refresh to update status
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleReply(e) {
    e.preventDefault();
    if (!replyText.trim()) {
      setError("Please enter a reply message");
      return;
    }

    try {
      setSendingReply(true);
      setError("");

      const res = await fetch(
        `/api/contact/admin/${selectedMessage._id}/reply`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ replyMessage: replyText }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        console.error("Reply error response:", data);
        throw new Error(data.message || "Failed to send reply");
      }

      setSuccess("Reply sent successfully!");
      setTimeout(() => setSuccess(""), 3000);
      setShowReplyModal(false);
      setReplyText("");
      fetchMessages();
    } catch (err) {
      console.error("Reply error:", err);
      setError(err.message);
    } finally {
      setSendingReply(false);
    }
  }

  async function handleUpdateStatus(id, newStatus) {
    try {
      const res = await fetch(`/api/contact/admin/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      setSuccess(
        `Message ${newStatus === "archived" ? "archived" : "unarchived"} successfully!`,
      );
      setTimeout(() => setSuccess(""), 3000);
      fetchMessages();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this message?"))
      return;
    try {
      const res = await fetch(`/api/contact/admin/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete message");
      setSuccess("Message deleted successfully!");
      setTimeout(() => setSuccess(""), 3000);
      fetchMessages();
    } catch (err) {
      setError(err.message);
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      unread: "bg-yellow-500/20 text-yellow-400",
      read: "bg-blue-500/20 text-blue-400",
      replied: "bg-emerald-500/20 text-emerald-400",
      archived: "bg-gray-500/20 text-gray-400",
    };
    const icons = {
      unread: <FaClock className="inline mr-1" size={12} />,
      read: <FaEnvelopeOpen className="inline mr-1" size={12} />,
      replied: <FaReply className="inline mr-1" size={12} />,
      archived: <FaArchive className="inline mr-1" size={12} />,
    };
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] || styles.unread}`}
      >
        {icons[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">💬 Contact Messages</h2>
          <p className="text-gray-400 text-sm mt-1">
            Manage customer inquiries
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex gap-3 text-sm text-gray-400">
            <span className="flex items-center gap-1">
              📬{" "}
              <span className="text-yellow-400 font-bold">
                {stats.unread || 0}
              </span>{" "}
              Unread
            </span>
            <span className="flex items-center gap-1">
              📨{" "}
              <span className="text-emerald-400 font-bold">
                {stats.replied || 0}
              </span>{" "}
              Replied
            </span>
            <span className="flex items-center gap-1">
              📦{" "}
              <span className="text-white font-bold">{stats.total || 0}</span>{" "}
              Total
            </span>
          </div>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-xl flex items-center gap-2">
          <FaTimes /> {error}
        </div>
      )}
      {success && (
        <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-200 px-4 py-3 rounded-xl flex items-center gap-2">
          <FaCheck /> {success}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-4 bg-slate-800/50 rounded-xl border border-slate-700 p-4">
        <div className="flex items-center gap-2">
          <FaFilter className="text-gray-400" />
          <span className="text-sm text-gray-400">Status:</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
            <option value="replied">Replied</option>
            <option value="archived">Archived</option>
          </select>
        </div>
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <FaSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={14}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, or message..."
              className="w-full pl-9 pr-4 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Messages List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading messages...</p>
        </div>
      ) : messages.length === 0 ? (
        <div className="text-center py-16 bg-slate-800/30 rounded-xl border border-slate-700">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-xl text-gray-400 font-medium">No messages found</p>
          <p className="text-gray-500 mt-2">
            Customer inquiries will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message._id}
              className={`bg-slate-800/50 rounded-xl border p-4 hover:border-slate-500 transition cursor-pointer ${
                message.status === "unread"
                  ? "border-yellow-500/30"
                  : "border-slate-700"
              }`}
              onClick={() => handleViewMessage(message._id)}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-10 h-10 rounded-full bg-emerald-600/20 flex items-center justify-center text-emerald-400 font-bold text-sm flex-shrink-0">
                      {message.name?.charAt(0) || "U"}
                    </div>
                    <div>
                      <div className="font-semibold text-white">
                        {message.name}
                      </div>
                      <div className="text-sm text-gray-400">
                        {message.email}
                      </div>
                    </div>
                  </div>
                  <div className="ml-13">
                    {message.subject && (
                      <div className="text-sm font-medium text-gray-300">
                        {message.subject}
                      </div>
                    )}
                    <div className="text-sm text-gray-400 line-clamp-2 mt-1">
                      {message.message}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-1">
                      <span className="flex items-center gap-1">
                        <FaCalendar size={10} />{" "}
                        {new Date(message.createdAt).toLocaleString()}
                      </span>
                      {message.phone && (
                        <span className="flex items-center gap-1">
                          <FaPhone size={10} /> {message.phone}
                        </span>
                      )}
                    </div>
                    {/* ✅ Show reply if exists */}
                    {message.replied && message.reply?.message && (
                      <div className="mt-2 p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                        <div className="flex items-center gap-2">
                          <FaReply className="text-emerald-400 text-xs" />
                          <span className="text-xs text-emerald-300 font-medium">
                            Admin replied:
                          </span>
                        </div>
                        <p className="text-xs text-gray-300 mt-1">
                          {message.reply.message}
                        </p>
                        <div className="text-xs text-gray-500 mt-1">
                          Sent:{" "}
                          {new Date(message.reply.sentAt).toLocaleString()} by{" "}
                          {message.reply.sentBy || "Admin"}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  {getStatusBadge(message.status)}
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMessage(message);
                        setShowReplyModal(true);
                      }}
                      className="p-2 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 rounded-lg transition"
                      title="Reply"
                    >
                      <FaReply />
                    </button>
                    {message.status === "archived" ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUpdateStatus(message._id, "read");
                        }}
                        className="p-2 bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-400 rounded-lg transition"
                        title="Unarchive"
                      >
                        <FaInbox />
                      </button>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUpdateStatus(message._id, "archived");
                        }}
                        className="p-2 bg-gray-600/20 hover:bg-gray-600/40 text-gray-400 rounded-lg transition"
                        title="Archive"
                      >
                        <FaArchive />
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(message._id);
                      }}
                      className="p-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg transition"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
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
                {Math.min(page * limit, total)} of {total} messages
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

      {/* Reply Modal */}
      {showReplyModal && selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">
                  💬 Reply to {selectedMessage.name}
                </h3>
                <button
                  onClick={() => {
                    setShowReplyModal(false);
                    setReplyText("");
                  }}
                  className="text-gray-400 hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Original Message */}
              <div className="mb-4 p-4 bg-slate-700/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <FaUser className="text-gray-400 text-sm" />
                  <span className="text-sm text-gray-400">From:</span>
                  <span className="text-white font-medium">
                    {selectedMessage.name}
                  </span>
                  <span className="text-sm text-gray-500">
                    ({selectedMessage.email})
                  </span>
                </div>
                {selectedMessage.phone && (
                  <div className="flex items-center gap-2 mb-2">
                    <FaPhone className="text-gray-400 text-sm" />
                    <span className="text-sm text-gray-400">Phone:</span>
                    <span className="text-white">{selectedMessage.phone}</span>
                  </div>
                )}
                <div className="mt-2 p-3 bg-slate-800/50 rounded-lg">
                  <p className="text-sm text-gray-400">Message:</p>
                  <p className="text-white mt-1">{selectedMessage.message}</p>
                </div>
                {selectedMessage.replied && selectedMessage.reply?.message && (
                  <div className="mt-3 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                    <p className="text-sm text-emerald-400">Previous Reply:</p>
                    <p className="text-white mt-1 text-sm">
                      {selectedMessage.reply.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Sent:{" "}
                      {new Date(selectedMessage.reply.sentAt).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>

              <form onSubmit={handleReply}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Your Reply *
                  </label>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows="5"
                    placeholder="Type your response here..."
                    className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={sendingReply}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition flex items-center gap-2 disabled:opacity-50"
                  >
                    <FaPaperPlane />{" "}
                    {sendingReply ? "Sending..." : "Send Reply"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowReplyModal(false);
                      setReplyText("");
                    }}
                    className="px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
