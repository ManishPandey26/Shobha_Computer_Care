// import React, { useEffect, useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import {
//   FaSpinner,
//   FaCheckCircle,
//   FaTimesCircle,
//   FaArrowLeft,
//   FaCreditCard,
// } from "react-icons/fa";
// import { useAuth } from "../contexts/AuthContext";
// import { useToast } from "../contexts/ToastContext";

// export default function KhaltiPayment() {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const { token, user } = useAuth();
//   const { addToast } = useToast();

//   const [paymentStatus, setPaymentStatus] = useState("processing");
//   const [error, setError] = useState("");
//   const [bookingId, setBookingId] = useState(null);
//   const [amount, setAmount] = useState(0);
//   const [serviceName, setServiceName] = useState("");

//   useEffect(() => {
//     // ✅ Check URL params from Khalti callback
//     const pidx = searchParams.get("pidx");
//     const bookingIdFromUrl = searchParams.get("bookingId");
//     const status = searchParams.get("status");
//     const transactionId = searchParams.get("transaction_id");
//     const amountParam = searchParams.get("amount");
//     const purchaseOrderName = searchParams.get("purchase_order_name");

//     console.log("🔍 Khalti Callback Params:", {
//       pidx,
//       bookingId: bookingIdFromUrl,
//       status,
//       transactionId,
//       amount: amountParam,
//       purchaseOrderName,
//     });

//     // ✅ If we have pidx and status from Khalti callback
//     if (pidx && bookingIdFromUrl) {
//       setBookingId(bookingIdFromUrl);
//       setAmount(amountParam ? parseInt(amountParam) / 100 : 500);
//       setServiceName(purchaseOrderName || "IT Service");

//       // ✅ If status is Completed, verify the payment
//       if (status === "Completed") {
//         verifyPayment(pidx, bookingIdFromUrl);
//       } else {
//         setPaymentStatus("failed");
//         setError(`Payment status: ${status || "Unknown"}`);
//       }
//       return;
//     }

//     // ✅ Check for success/failed flags from our redirect
//     const success = searchParams.get("success");
//     const failed = searchParams.get("failed");
//     const errorMsg = searchParams.get("error");

//     if (success === "true" && bookingIdFromUrl) {
//       setPaymentStatus("success");
//       setBookingId(bookingIdFromUrl);
//       addToast({
//         type: "success",
//         text: "🎉 Payment successful! Booking confirmed.",
//       });
//       sessionStorage.removeItem("pendingBooking");
//       setTimeout(() => navigate("/my-bookings"), 3000);
//       return;
//     }

//     if (failed === "true") {
//       setPaymentStatus("failed");
//       setError(errorMsg || "Payment failed. Please try again.");
//       addToast({ type: "error", text: errorMsg || "Payment failed" });
//       return;
//     }

//     // ✅ If no callback params, check session for pending booking
//     const savedData = sessionStorage.getItem("pendingBooking");
//     if (savedData && !pidx) {
//       try {
//         const data = JSON.parse(savedData);
//         setBookingId(data.booking?._id);
//         setAmount(data.amount || 500);
//         setServiceName(data.serviceName || "IT Service");

//         if (
//           token &&
//           data.booking &&
//           !sessionStorage.getItem("paymentInitiated")
//         ) {
//           sessionStorage.setItem("paymentInitiated", "true");
//           initiatePayment(data.booking, data.amount || 500);
//         } else if (!token) {
//           setPaymentStatus("failed");
//           setError("Please login to complete payment");
//           addToast({ type: "error", text: "Please login first" });
//         }
//       } catch (err) {
//         console.error("Error parsing saved booking:", err);
//         setPaymentStatus("failed");
//         setError("Booking data not found. Please try again.");
//       }
//     } else if (!pidx && !success && !failed) {
//       setPaymentStatus("failed");
//       setError("No booking found. Please book a service first.");
//     }
//   }, [searchParams, token]);

//   // ✅ Verify payment with backend
//   const verifyPayment = async (pidx, bookingId) => {
//     try {
//       setPaymentStatus("verifying");
//       console.log("🔍 Verifying payment with backend...");

//       const response = await fetch("/api/payment/verify", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           pidx: pidx,
//           bookingId: bookingId,
//         }),
//       });

//       const data = await response.json();
//       console.log("📥 Verification response:", data);

//       if (!response.ok) {
//         throw new Error(data.message || "Payment verification failed");
//       }

//       if (data.success) {
//         setPaymentStatus("success");
//         addToast({
//           type: "success",
//           text: "✅ Payment successful! Booking confirmed.",
//         });
//         sessionStorage.removeItem("pendingBooking");
//         sessionStorage.removeItem("paymentInitiated");
//         setTimeout(() => navigate("/my-bookings"), 3000);
//       } else {
//         throw new Error(data.message || "Payment verification failed");
//       }
//     } catch (err) {
//       console.error("❌ Payment verification error:", err);
//       setPaymentStatus("failed");
//       setError(err.message);
//       addToast({ type: "error", text: err.message });
//     }
//   };

//   // ✅ Initiate new payment
//   const initiatePayment = async (bookingData, amount) => {
//     try {
//       setPaymentStatus("processing");
//       console.log("📤 Initiating payment...");

//       const response = await fetch("/api/payment/initiate", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           bookingId: bookingData._id,
//           amount: amount,
//         }),
//       });

//       const data = await response.json();
//       console.log("📥 Payment initiation response:", data);

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to initiate payment");
//       }

//       if (data.success && data.payment_url) {
//         window.location.href = data.payment_url;
//       } else {
//         throw new Error("Payment initiation failed");
//       }
//     } catch (err) {
//       console.error("❌ Payment initiation error:", err);
//       setPaymentStatus("failed");
//       setError(err.message);
//       addToast({ type: "error", text: err.message });
//       sessionStorage.removeItem("paymentInitiated");
//     }
//   };

//   const handleRetry = () => {
//     const savedData = sessionStorage.getItem("pendingBooking");
//     if (savedData) {
//       try {
//         const data = JSON.parse(savedData);
//         sessionStorage.removeItem("paymentInitiated");
//         setPaymentStatus("processing");
//         setError("");
//         if (token) {
//           initiatePayment(data.booking, data.amount || 500);
//         } else {
//           setPaymentStatus("failed");
//           setError("Please login first");
//         }
//       } catch (err) {
//         setPaymentStatus("failed");
//         setError("Failed to retry payment. Please book again.");
//       }
//     } else {
//       navigate("/services");
//     }
//   };

//   const handleGoBack = () => {
//     sessionStorage.removeItem("pendingBooking");
//     sessionStorage.removeItem("paymentInitiated");
//     navigate("/services");
//   };

//   // ✅ Success state
//   if (paymentStatus === "success") {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
//         <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
//           <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//             <FaCheckCircle className="w-10 h-10 text-green-600" />
//           </div>
//           <h2 className="text-2xl font-bold text-green-700 mb-2">
//             ✅ Payment Successful!
//           </h2>
//           <p className="text-gray-600 mb-4">Your booking has been confirmed.</p>
//           <div className="bg-green-50 rounded-lg p-4 mb-4 text-left">
//             <p className="text-sm text-green-800">
//               <strong>Amount Paid:</strong> Rs. {amount || 500}
//             </p>
//             <p className="text-sm text-green-800">
//               <strong>Service:</strong> {serviceName || "IT Service"}
//             </p>
//             <p className="text-sm text-green-800">
//               <strong>Status:</strong> Confirmed ✓
//             </p>
//           </div>
//           <p className="text-sm text-gray-500">
//             Redirecting to your bookings...
//           </p>
//           <div className="flex justify-center mt-2">
//             <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Verifying state
//   if (paymentStatus === "verifying") {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
//         <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
//           <div className="flex justify-center mb-4">
//             <FaSpinner className="w-16 h-16 text-yellow-500 animate-spin" />
//           </div>
//           <h2 className="text-xl font-bold text-gray-800 mb-2">
//             Verifying Payment
//           </h2>
//           <p className="text-gray-600">
//             Please wait while we verify your payment...
//           </p>
//           <div className="mt-4 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
//             <div className="h-full bg-blue-600 animate-pulse w-1/2 rounded-full"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Processing state
//   if (paymentStatus === "processing") {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
//         <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
//           <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
//             <FaCreditCard className="w-10 h-10 text-blue-600 animate-pulse" />
//           </div>
//           <h2 className="text-xl font-bold text-gray-800 mb-2">
//             Processing Payment
//           </h2>
//           <p className="text-gray-600 mb-4">
//             Please wait while we initiate your payment...
//           </p>
//           <div className="flex justify-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//           </div>
//           <p className="text-sm text-gray-400 mt-4">
//             Amount: Rs. {amount || 500}
//           </p>
//           <p className="text-sm text-gray-400">
//             Service: {serviceName || "IT Service"}
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Failed state
//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
//         <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
//           <FaTimesCircle className="w-10 h-10 text-red-600" />
//         </div>
//         <h2 className="text-xl font-bold text-gray-800 mb-2">
//           ❌ Payment Failed
//         </h2>
//         <p className="text-gray-600 mb-4">
//           {error || "Something went wrong with your payment."}
//         </p>
//         <div className="space-y-3">
//           <button
//             onClick={handleRetry}
//             className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
//           >
//             🔄 Retry Payment
//           </button>
//           <button
//             onClick={handleGoBack}
//             className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-2"
//           >
//             <FaArrowLeft /> Browse Services
//           </button>
//           <button
//             onClick={() => navigate("/my-bookings")}
//             className="w-full text-gray-600 py-2 rounded-xl text-sm hover:text-gray-800 transition"
//           >
//             View My Bookings
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import {
//   FaSpinner,
//   FaCheckCircle,
//   FaTimesCircle,
//   FaArrowLeft,
//   FaCreditCard,
// } from "react-icons/fa";
// import { useAuth } from "../contexts/AuthContext";
// import { useToast } from "../contexts/ToastContext";
// import { useCart } from "../contexts/CartContext";

// export default function KhaltiPayment() {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const { token, user } = useAuth();
//   const { addToast } = useToast();
//   const { clearCart } = useCart();

//   const [paymentStatus, setPaymentStatus] = useState("processing");
//   const [error, setError] = useState("");
//   const [amount, setAmount] = useState(0);
//   const [serviceName, setServiceName] = useState("");
//   const [redirected, setRedirected] = useState(false);

//   // ✅ Initiate order payment
//   const initiateOrderPayment = async (orderId, amount) => {
//     try {
//       setPaymentStatus("processing");
//       console.log("📤 Initiating order payment for order:", orderId);

//       const response = await fetch("/api/payment/order-initiate", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ orderId }),
//       });

//       const data = await response.json();
//       console.log("📥 Order payment initiation response:", data);

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to initiate payment");
//       }

//       if (data.success && data.payment_url) {
//         console.log("✅ Redirecting to Khalti:", data.payment_url);
//         setRedirected(true);
//         window.location.href = data.payment_url;
//       } else {
//         throw new Error("Payment initiation failed");
//       }
//     } catch (err) {
//       console.error("❌ Order payment initiation error:", err);
//       setPaymentStatus("failed");
//       setError(err.message);
//       addToast({ type: "error", text: err.message });
//     }
//   };

//   // ✅ Initiate booking payment
//   const initiatePayment = async (bookingData, amount) => {
//     try {
//       setPaymentStatus("processing");
//       const response = await fetch("/api/payment/initiate", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           bookingId: bookingData._id,
//           amount: amount,
//         }),
//       });

//       const data = await response.json();
//       if (!response.ok)
//         throw new Error(data.message || "Failed to initiate payment");

//       if (data.success && data.payment_url) {
//         setRedirected(true);
//         window.location.href = data.payment_url;
//       } else {
//         throw new Error("Payment initiation failed");
//       }
//     } catch (err) {
//       console.error("❌ Payment initiation error:", err);
//       setPaymentStatus("failed");
//       setError(err.message);
//       addToast({ type: "error", text: err.message });
//     }
//   };

//   useEffect(() => {
//     const orderId = searchParams.get("orderId");
//     const bookingId = searchParams.get("bookingId");
//     const type = searchParams.get("type");
//     const success = searchParams.get("success");
//     const failed = searchParams.get("failed");
//     const errorMsg = searchParams.get("error");
//     const pidx = searchParams.get("pidx");
//     const status = searchParams.get("status");

//     console.log("🔍 Payment page loaded:", {
//       orderId,
//       bookingId,
//       type,
//       success,
//       failed,
//       pidx,
//       status,
//     });

//     // ✅ If already redirected, don't do anything
//     if (redirected) {
//       console.log("⏳ Already redirected to Khalti, waiting...");
//       return;
//     }

//     // ✅ CHECK FOR PAYMENT CALLBACK FIRST (pidx + orderId + status=Completed)
//     if (pidx && orderId && status === "Completed") {
//       console.log("📥 ORDER PAYMENT CALLBACK RECEIVED:", {
//         pidx,
//         orderId,
//         status,
//       });

//       const verifyOrderPayment = async () => {
//         try {
//           setPaymentStatus("verifying");
//           const response = await fetch("/api/payment/verify-order", {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//               pidx: pidx,
//               orderId: orderId,
//             }),
//           });

//           const data = await response.json();
//           console.log("📥 Order verification response:", data);

//           if (!response.ok) {
//             throw new Error(data.message || "Payment verification failed");
//           }

//           if (data.success) {
//             // ✅ Get order details from response
//             const orderData = data.order;
//             const amountFromOrder = orderData?.total || 0;
//             const orderNumber = orderData?.orderNumber || "Order";

//             setAmount(amountFromOrder);
//             setServiceName(`Order #${orderNumber}`);

//             setPaymentStatus("success");
//             addToast({
//               type: "success",
//               text: "✅ Payment successful! Order confirmed.",
//             });
//             clearCart();
//             sessionStorage.removeItem("pendingOrder");
//             setTimeout(() => navigate("/my-orders"), 3000);
//           } else {
//             throw new Error(data.message || "Payment verification failed");
//           }
//         } catch (err) {
//           console.error("❌ Order verification error:", err);
//           setPaymentStatus("failed");
//           setError(err.message);
//           addToast({ type: "error", text: err.message });
//         }
//       };

//       verifyOrderPayment();
//       return;
//     }

//     // ✅ Check for booking callback
//     if (pidx && bookingId && status === "Completed") {
//       console.log("📅 BOOKING PAYMENT CALLBACK:", { pidx, bookingId });
//       // Handle booking verification here
//       return;
//     }

//     // ✅ If success from callback
//     if (success === "true" && (bookingId || orderId)) {
//       setPaymentStatus("success");
//       addToast({ type: "success", text: "🎉 Payment successful!" });
//       if (orderId) {
//         clearCart();
//         sessionStorage.removeItem("pendingOrder");
//         setTimeout(() => navigate("/my-orders"), 3000);
//       } else {
//         sessionStorage.removeItem("pendingBooking");
//         setTimeout(() => navigate("/my-bookings"), 3000);
//       }
//       return;
//     }

//     // ✅ If failed from callback
//     if (failed === "true") {
//       setPaymentStatus("failed");
//       setError(errorMsg || "Payment failed. Please try again.");
//       addToast({ type: "error", text: errorMsg || "Payment failed" });
//       return;
//     }

//     // ✅ Check if this is an ORDER payment (orderId in URL, no callback)
//     if (orderId) {
//       console.log("📦 ORDER PAYMENT DETECTED:", { orderId, type });
//       const savedOrderData = sessionStorage.getItem("pendingOrder");

//       if (savedOrderData) {
//         try {
//           const data = JSON.parse(savedOrderData);
//           setAmount(data.amount || 0);
//           setServiceName(`Order #${data.order?.orderNumber || "N/A"}`);
//           console.log("📦 Order amount set to:", data.amount);

//           if (token) {
//             initiateOrderPayment(orderId, data.amount || 0);
//           } else {
//             setPaymentStatus("failed");
//             setError("Please login to complete payment");
//             addToast({ type: "error", text: "Please login first" });
//           }
//           return;
//         } catch (err) {
//           console.error("Error parsing order data:", err);
//           setPaymentStatus("failed");
//           setError("Order data not found. Please try again.");
//           return;
//         }
//       } else if (token) {
//         initiateOrderPayment(orderId, 0);
//         return;
//       }
//     }

//     // ✅ If no params, check session for pending booking
//     const savedData = sessionStorage.getItem("pendingBooking");
//     if (savedData && !pidx && !orderId) {
//       try {
//         const data = JSON.parse(savedData);
//         setAmount(data.amount || 500);
//         setServiceName(data.serviceName || "IT Service");
//         if (token && data.booking) {
//           initiatePayment(data.booking, data.amount || 500);
//         } else {
//           setPaymentStatus("failed");
//           setError("Please login to complete payment");
//           addToast({ type: "error", text: "Please login first" });
//         }
//       } catch (err) {
//         console.error("Error parsing saved booking:", err);
//         setPaymentStatus("failed");
//         setError("Booking data not found. Please try again.");
//       }
//       return;
//     }

//     // ✅ If nothing matches
//     if (!pidx && !success && !failed && !orderId && !bookingId) {
//       setTimeout(() => {
//         if (paymentStatus === "processing" && !redirected) {
//           setPaymentStatus("failed");
//           setError("No booking or order found. Please try again.");
//         }
//       }, 3000);
//     }
//   }, [searchParams, token, redirected]);

//   // ✅ Success state
//   if (paymentStatus === "success") {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
//         <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
//           <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//             <FaCheckCircle className="w-10 h-10 text-green-600" />
//           </div>
//           <h2 className="text-2xl font-bold text-green-700 mb-2">
//             ✅ Payment Successful!
//           </h2>
//           <p className="text-gray-600 mb-4">Your order has been confirmed.</p>
//           <div className="bg-green-50 rounded-lg p-4 mb-4 text-left">
//             <p className="text-sm text-green-800">
//               <strong>Amount Paid:</strong> Rs. {amount || 0}
//             </p>
//             <p className="text-sm text-green-800">
//               <strong>Order:</strong> {serviceName || "Order"}
//             </p>
//             <p className="text-sm text-green-800">
//               <strong>Status:</strong> Confirmed ✓
//             </p>
//           </div>
//           <p className="text-sm text-gray-500">Redirecting to your orders...</p>
//           <div className="flex justify-center mt-2">
//             <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Verifying state
//   if (paymentStatus === "verifying") {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
//         <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
//           <div className="flex justify-center mb-4">
//             <FaSpinner className="w-16 h-16 text-yellow-500 animate-spin" />
//           </div>
//           <h2 className="text-xl font-bold text-gray-800 mb-2">
//             Verifying Payment
//           </h2>
//           <p className="text-gray-600">
//             Please wait while we verify your payment...
//           </p>
//           <div className="mt-4 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
//             <div className="h-full bg-blue-600 animate-pulse w-1/2 rounded-full"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Processing state
//   if (paymentStatus === "processing") {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
//         <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
//           <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
//             <FaCreditCard className="w-10 h-10 text-blue-600 animate-pulse" />
//           </div>
//           <h2 className="text-xl font-bold text-gray-800 mb-2">
//             Processing Payment
//           </h2>
//           <p className="text-gray-600 mb-4">
//             Please wait while we initiate your payment...
//           </p>
//           <div className="flex justify-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//           </div>
//           <p className="text-sm text-gray-400 mt-4">
//             Amount: Rs. {amount || 0}
//           </p>
//           <p className="text-sm text-gray-400">
//             {serviceName || "Processing..."}
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Failed state
//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
//         <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
//           <FaTimesCircle className="w-10 h-10 text-red-600" />
//         </div>
//         <h2 className="text-xl font-bold text-gray-800 mb-2">
//           ❌ Payment Failed
//         </h2>
//         <p className="text-gray-600 mb-4">
//           {error || "Something went wrong with your payment."}
//         </p>
//         <div className="space-y-3">
//           <button
//             onClick={() => window.location.reload()}
//             className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
//           >
//             🔄 Retry Payment
//           </button>
//           <button
//             onClick={() => navigate("/services")}
//             className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-2"
//           >
//             <FaArrowLeft /> Browse Services
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  FaSpinner,
  FaCheckCircle,
  FaTimesCircle,
  FaArrowLeft,
  FaCreditCard,
} from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { useCart } from "../contexts/CartContext";

export default function KhaltiPayment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const { addToast } = useToast();
  const { clearCart } = useCart();

  const [paymentStatus, setPaymentStatus] = useState("processing");
  const [error, setError] = useState("");
  const [amount, setAmount] = useState(0);
  const [serviceName, setServiceName] = useState("");
  const [redirected, setRedirected] = useState(false);

  // ✅ Initiate order payment
  const initiateOrderPayment = async (orderId, amount) => {
    try {
      setPaymentStatus("processing");
      console.log("📤 Initiating order payment for order:", orderId);

      const response = await fetch("/api/payment/order-initiate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderId }),
      });

      const data = await response.json();
      console.log("📥 Order payment initiation response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to initiate payment");
      }

      if (data.success && data.payment_url) {
        console.log("✅ Redirecting to Khalti:", data.payment_url);
        setRedirected(true);
        window.location.href = data.payment_url;
      } else {
        throw new Error("Payment initiation failed");
      }
    } catch (err) {
      console.error("❌ Order payment initiation error:", err);
      setPaymentStatus("failed");
      setError(err.message);
      addToast({ type: "error", text: err.message });
    }
  };

  // ✅ Initiate booking payment
  const initiateBookingPayment = async (bookingData, amount) => {
    try {
      setPaymentStatus("processing");
      console.log("📤 Initiating booking payment...");

      const response = await fetch("/api/payment/initiate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          bookingId: bookingData._id,
          amount: amount,
        }),
      });

      const data = await response.json();
      console.log("📥 Booking payment initiation response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to initiate payment");
      }

      if (data.success && data.payment_url) {
        console.log("✅ Redirecting to Khalti:", data.payment_url);
        setRedirected(true);
        window.location.href = data.payment_url;
      } else {
        throw new Error("Payment initiation failed");
      }
    } catch (err) {
      console.error("❌ Booking payment initiation error:", err);
      setPaymentStatus("failed");
      setError(err.message);
      addToast({ type: "error", text: err.message });
    }
  };

  // ✅ Verify booking payment
  const verifyBookingPayment = async (pidx, bookingId) => {
    try {
      setPaymentStatus("verifying");
      const response = await fetch("/api/payment/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pidx: pidx,
          bookingId: bookingId,
        }),
      });

      const data = await response.json();
      console.log("📥 Booking verification response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Payment verification failed");
      }

      if (data.success) {
        const bookingData = data.booking;
        setAmount(
          bookingData?.paymentDetails?.amount || bookingData?.bookingFee || 500,
        );
        setServiceName(bookingData?.service?.name || "Booking");

        setPaymentStatus("success");
        addToast({
          type: "success",
          text: "✅ Payment successful! Booking confirmed.",
        });
        sessionStorage.removeItem("pendingBooking");
        setTimeout(() => navigate("/my-bookings"), 3000);
      } else {
        throw new Error(data.message || "Payment verification failed");
      }
    } catch (err) {
      console.error("❌ Booking verification error:", err);
      setPaymentStatus("failed");
      setError(err.message);
      addToast({ type: "error", text: err.message });
    }
  };

  // ✅ Verify order payment
  const verifyOrderPayment = async (pidx, orderId) => {
    try {
      setPaymentStatus("verifying");
      const response = await fetch("/api/payment/verify-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pidx: pidx,
          orderId: orderId,
        }),
      });

      const data = await response.json();
      console.log("📥 Order verification response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Payment verification failed");
      }

      if (data.success) {
        const orderData = data.order;
        setAmount(orderData?.total || 0);
        setServiceName(`Order #${orderData?.orderNumber || ""}`);

        setPaymentStatus("success");
        addToast({
          type: "success",
          text: "✅ Payment successful! Order confirmed.",
        });
        clearCart();
        sessionStorage.removeItem("pendingOrder");
        setTimeout(() => navigate("/my-orders"), 3000);
      } else {
        throw new Error(data.message || "Payment verification failed");
      }
    } catch (err) {
      console.error("❌ Order verification error:", err);
      setPaymentStatus("failed");
      setError(err.message);
      addToast({ type: "error", text: err.message });
    }
  };

  useEffect(() => {
    const orderId = searchParams.get("orderId");
    const bookingId = searchParams.get("bookingId");
    const type = searchParams.get("type");
    const success = searchParams.get("success");
    const failed = searchParams.get("failed");
    const errorMsg = searchParams.get("error");
    const pidx = searchParams.get("pidx");
    const status = searchParams.get("status");

    console.log("🔍 Payment page loaded:", {
      orderId,
      bookingId,
      type,
      success,
      failed,
      pidx,
      status,
    });

    if (redirected) {
      console.log("⏳ Already redirected to Khalti, waiting...");
      return;
    }

    // ✅ ORDER PAYMENT CALLBACK
    if (pidx && orderId && status === "Completed") {
      console.log("📥 ORDER PAYMENT CALLBACK:", { pidx, orderId });
      verifyOrderPayment(pidx, orderId);
      return;
    }

    // ✅ BOOKING PAYMENT CALLBACK
    if (pidx && bookingId && status === "Completed") {
      console.log("📅 BOOKING PAYMENT CALLBACK:", { pidx, bookingId });
      verifyBookingPayment(pidx, bookingId);
      return;
    }

    // ✅ If success from callback
    if (success === "true" && (bookingId || orderId)) {
      setPaymentStatus("success");
      addToast({ type: "success", text: "🎉 Payment successful!" });
      if (orderId) {
        clearCart();
        sessionStorage.removeItem("pendingOrder");
        setTimeout(() => navigate("/my-orders"), 3000);
      } else {
        sessionStorage.removeItem("pendingBooking");
        setTimeout(() => navigate("/my-bookings"), 3000);
      }
      return;
    }

    // ✅ If failed from callback
    if (failed === "true") {
      setPaymentStatus("failed");
      setError(errorMsg || "Payment failed. Please try again.");
      addToast({ type: "error", text: errorMsg || "Payment failed" });
      return;
    }

    // ✅ ORDER PAYMENT INITIATION
    if (orderId) {
      console.log("📦 ORDER PAYMENT DETECTED:", { orderId });
      const savedOrderData = sessionStorage.getItem("pendingOrder");

      if (savedOrderData) {
        try {
          const data = JSON.parse(savedOrderData);
          setAmount(data.amount || 0);
          setServiceName(`Order #${data.order?.orderNumber || "N/A"}`);
          if (token) {
            initiateOrderPayment(orderId, data.amount || 0);
          } else {
            setPaymentStatus("failed");
            setError("Please login to complete payment");
            addToast({ type: "error", text: "Please login first" });
          }
          return;
        } catch (err) {
          console.error("Error parsing order data:", err);
          setPaymentStatus("failed");
          setError("Order data not found. Please try again.");
          return;
        }
      } else if (token) {
        initiateOrderPayment(orderId, 0);
        return;
      }
    }

    // ✅ BOOKING PAYMENT INITIATION
    const savedBookingData = sessionStorage.getItem("pendingBooking");
    if (savedBookingData && !pidx && !orderId) {
      try {
        const data = JSON.parse(savedBookingData);
        setAmount(data.amount || 500);
        setServiceName(data.serviceName || "Service Booking");
        if (token && data.booking) {
          initiateBookingPayment(data.booking, data.amount || 500);
        } else {
          setPaymentStatus("failed");
          setError("Please login to complete payment");
          addToast({ type: "error", text: "Please login first" });
        }
      } catch (err) {
        console.error("Error parsing booking data:", err);
        setPaymentStatus("failed");
        setError("Booking data not found. Please try again.");
      }
      return;
    }

    // ✅ If nothing matches
    if (!pidx && !success && !failed && !orderId && !bookingId) {
      setTimeout(() => {
        if (paymentStatus === "processing" && !redirected) {
          setPaymentStatus("failed");
          setError("No booking or order found. Please try again.");
        }
      }, 3000);
    }
  }, [searchParams, token, redirected]);

  // ✅ Success state
  if (paymentStatus === "success") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaCheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-green-700 mb-2">
            ✅ Payment Successful!
          </h2>
          <p className="text-gray-600 mb-4">
            Your {serviceName.includes("Order") ? "order" : "booking"} has been
            confirmed.
          </p>
          <div className="bg-green-50 rounded-lg p-4 mb-4 text-left">
            <p className="text-sm text-green-800">
              <strong>Amount Paid:</strong> Rs. {amount || 0}
            </p>
            <p className="text-sm text-green-800">
              <strong>
                {serviceName.includes("Order") ? "Order" : "Service"}:
              </strong>{" "}
              {serviceName || "N/A"}
            </p>
            <p className="text-sm text-green-800">
              <strong>Status:</strong> Confirmed ✓
            </p>
          </div>
          <p className="text-sm text-gray-500">Redirecting...</p>
          <div className="flex justify-center mt-2">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
          </div>
        </div>
      </div>
    );
  }

  // ✅ Verifying state
  if (paymentStatus === "verifying") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="flex justify-center mb-4">
            <FaSpinner className="w-16 h-16 text-yellow-500 animate-spin" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Verifying Payment
          </h2>
          <p className="text-gray-600">
            Please wait while we verify your payment...
          </p>
          <div className="mt-4 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 animate-pulse w-1/2 rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  // ✅ Processing state
  if (paymentStatus === "processing") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaCreditCard className="w-10 h-10 text-blue-600 animate-pulse" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Processing Payment
          </h2>
          <p className="text-gray-600 mb-4">
            Please wait while we initiate your payment...
          </p>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
          <p className="text-sm text-gray-400 mt-4">
            Amount: Rs. {amount || 0}
          </p>
          <p className="text-sm text-gray-400">
            {serviceName || "Processing..."}
          </p>
        </div>
      </div>
    );
  }

  // ✅ Failed state
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FaTimesCircle className="w-10 h-10 text-red-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          ❌ Payment Failed
        </h2>
        <p className="text-gray-600 mb-4">
          {error || "Something went wrong with your payment."}
        </p>
        <div className="space-y-3">
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            🔄 Retry Payment
          </button>
          <button
            onClick={() => navigate("/services")}
            className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-2"
          >
            <FaArrowLeft /> Browse Services
          </button>
        </div>
      </div>
    </div>
  );
}
