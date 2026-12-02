// import axios from "axios";

// const KHALTI_SECRET_KEY =
//   process.env.KHALTI_SECRET_KEY || "f94622283fcf4a6ca7c2a11c1e52bf67";
// const KHALTI_API_URL =
//   process.env.KHALTI_API_URL || "https://dev.khalti.com/api/v2";
// const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
// const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

// // Initiate Khalti payment
// export async function initiateKhaltiPayment(booking, service, amount) {
//   try {
//     // ✅ IMPORTANT: Return URL should go to FRONTEND, not BACKEND
//     const returnUrl = `${FRONTEND_URL}/payment-callback?bookingId=${booking._id}`;

//     console.log("📤 Return URL:", returnUrl);
//     console.log("📤 Frontend URL:", FRONTEND_URL);

//     const data = {
//       return_url: returnUrl,
//       website_url: FRONTEND_URL,
//       amount: Math.round(amount * 100),
//       purchase_order_id: booking.bookingNumber || `BK-${Date.now()}`,
//       purchase_order_name: `Service: ${service?.name || "IT Service"}`,
//       customer_info: {
//         name: booking.customerName || "Customer",
//         email: booking.customerEmail || "customer@example.com",
//         phone: booking.customerPhone || "9800000000",
//       },
//     };

//     console.log("📤 Initiating Khalti payment:", JSON.stringify(data, null, 2));

//     const response = await axios.post(
//       `${KHALTI_API_URL}/epayment/initiate/`,
//       data,
//       {
//         headers: {
//           Authorization: `Key ${KHALTI_SECRET_KEY}`,
//           "Content-Type": "application/json",
//         },
//       },
//     );

//     console.log("✅ Khalti response:", response.data);

//     return {
//       success: true,
//       payment_url: response.data.payment_url,
//       pidx: response.data.pidx,
//     };
//   } catch (error) {
//     console.error(
//       "❌ Khalti initiation error:",
//       error.response?.data || error.message,
//     );
//     return {
//       success: false,
//       message: "Failed to initiate payment",
//       error: error.response?.data || error.message,
//     };
//   }
// }

// // Verify Khalti payment
// export async function verifyKhaltiPayment(pidx) {
//   try {
//     const response = await axios.post(
//       `${KHALTI_API_URL}/epayment/lookup/`,
//       { pidx },
//       {
//         headers: {
//           Authorization: `Key ${KHALTI_SECRET_KEY}`,
//           "Content-Type": "application/json",
//         },
//       },
//     );

//     console.log("✅ Khalti verification response:", response.data);

//     return {
//       success: true,
//       data: response.data,
//     };
//   } catch (error) {
//     console.error(
//       "❌ Khalti verification error:",
//       error.response?.data || error.message,
//     );
//     return {
//       success: false,
//       message: "Failed to verify payment",
//       error: error.response?.data || error.message,
//     };
//   }
// }

import axios from "axios";

const KHALTI_SECRET_KEY =
  process.env.KHALTI_SECRET_KEY || "f94622283fcf4a6ca7c2a11c1e52bf67";
const KHALTI_API_URL =
  process.env.KHALTI_API_URL || "https://dev.khalti.com/api/v2";
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

// Initiate Khalti payment (works for both booking and order)
export async function initiateKhaltiPayment(item, serviceInfo, amount) {
  try {
    // ✅ Get customer info from item (works for booking or order)
    const customerName = item.customerName || "Customer";
    const customerEmail = item.customerEmail || "customer@example.com";
    const customerPhone = item.customerPhone || "9800000000";

    // ✅ Get order/booking ID
    const itemId = item._id || item.id;
    const itemNumber =
      item.orderNumber || item.bookingNumber || `BK-${Date.now()}`;
    const itemName = serviceInfo?.name || "Service";

    const returnUrl = `${FRONTEND_URL}/payment-callback?${item.orderNumber ? "orderId" : "bookingId"}=${itemId}`;

    console.log("📤 Return URL:", returnUrl);
    console.log("📤 Customer:", customerName, customerEmail);

    const data = {
      return_url: returnUrl,
      website_url: FRONTEND_URL,
      amount: Math.round(amount * 100),
      purchase_order_id: itemNumber,
      purchase_order_name: itemName,
      customer_info: {
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
      },
    };

    console.log("📤 Initiating Khalti payment:", JSON.stringify(data, null, 2));

    const response = await axios.post(
      `${KHALTI_API_URL}/epayment/initiate/`,
      data,
      {
        headers: {
          Authorization: `Key ${KHALTI_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    console.log("✅ Khalti response:", response.data);

    return {
      success: true,
      payment_url: response.data.payment_url,
      pidx: response.data.pidx,
    };
  } catch (error) {
    console.error(
      "❌ Khalti initiation error:",
      error.response?.data || error.message,
    );
    return {
      success: false,
      message: "Failed to initiate payment",
      error: error.response?.data || error.message,
    };
  }
}

// Verify Khalti payment
export async function verifyKhaltiPayment(pidx) {
  try {
    const response = await axios.post(
      `${KHALTI_API_URL}/epayment/lookup/`,
      { pidx },
      {
        headers: {
          Authorization: `Key ${KHALTI_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    console.log("✅ Khalti verification response:", response.data);

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error(
      "❌ Khalti verification error:",
      error.response?.data || error.message,
    );
    return {
      success: false,
      message: "Failed to verify payment",
      error: error.response?.data || error.message,
    };
  }
}
