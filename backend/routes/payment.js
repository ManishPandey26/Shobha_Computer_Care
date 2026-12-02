import express from "express";
import Booking from "../models/Booking.js";
import Order from "../models/Order.js"; // ✅ ADD THIS IMPORT
import Service from "../models/Service.js";
import { initiateKhaltiPayment, verifyKhaltiPayment } from "../utils/khalti.js";
import { sendBookingEmail } from "../services/emailService.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

// ✅ Initiate order payment
// router.post("/order-initiate", authMiddleware, async (req, res) => {
//   try {
//     const { orderId } = req.body;
//     const userId = req.userId;

//     const order = await Order.findById(orderId);
//     if (!order) {
//       return res.status(404).json({ message: "Order not found" });
//     }

//     if (order.customer.toString() !== userId) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }

//     if (order.paymentStatus === "paid") {
//       return res.status(400).json({ message: "Order is already paid" });
//     }

//     const totalAmount = order.total;

//     // Use the same initiate function
//     const result = await initiateKhaltiPayment(
//       { _id: order._id, bookingNumber: order.orderNumber },
//       { name: `Order #${order.orderNumber}` },
//       totalAmount,
//     );

//     if (!result.success) {
//       return res.status(500).json({
//         message: "Failed to initiate payment",
//         error: result.error,
//       });
//     }

//     order.pidx = result.pidx;
//     order.paymentStatus = "pending";
//     await order.save();

//     res.json({
//       success: true,
//       payment_url: result.payment_url,
//       pidx: result.pidx,
//       order: order,
//     });
//   } catch (err) {
//     console.error("❌ Order payment initiation error:", err);
//     res.status(500).json({ message: err.message });
//   }
// });

// ✅ Initiate order payment (requires auth)
router.post("/order-initiate", authMiddleware, async (req, res) => {
  try {
    const { orderId } = req.body;
    const userId = req.userId;

    console.log("📤 Initiate order payment request:", { orderId, userId });

    if (!orderId) {
      return res.status(400).json({ message: "Order ID is required" });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Check if user owns this order
    if (order.customer.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    if (order.paymentStatus === "paid") {
      return res.status(400).json({ message: "Order is already paid" });
    }

    const totalAmount = order.total;

    console.log("📤 Order details:", {
      orderNumber: order.orderNumber,
      total: totalAmount,
      customer: order.customerName,
      email: order.customerEmail,
    });

    // ✅ Pass the order object directly - it has customerName, customerEmail, etc.
    const result = await initiateKhaltiPayment(
      order, // Pass the whole order object
      { name: `Order #${order.orderNumber}` },
      totalAmount,
    );

    if (!result.success) {
      return res.status(500).json({
        message: "Failed to initiate payment",
        error: result.error,
      });
    }

    order.pidx = result.pidx;
    order.paymentStatus = "pending";
    await order.save();

    res.json({
      success: true,
      payment_url: result.payment_url,
      pidx: result.pidx,
      order: order,
    });
  } catch (err) {
    console.error("❌ Order payment initiation error:", err);
    res.status(500).json({ message: err.message });
  }
});

// ✅ Verify order payment (NO auth required - called from Khalti callback)
// router.post("/verify-order", async (req, res) => {
//   try {
//     const { pidx, orderId } = req.body;

//     console.log("🔍 Verifying order payment:", { pidx, orderId });

//     if (!pidx || !orderId) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields",
//       });
//     }

//     const result = await verifyKhaltiPayment(pidx);
//     if (!result.success) {
//       return res.status(400).json({
//         success: false,
//         message: "Payment verification failed",
//         error: result.error,
//       });
//     }

//     const paymentData = result.data;
//     const order = await Order.findById(orderId);
//     if (!order) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Order not found" });
//     }

//     if (paymentData.status === "Completed") {
//       order.paymentStatus = "paid";
//       order.paymentId = pidx;
//       order.paymentDetails = {
//         pidx: pidx,
//         amount: paymentData.total_amount / 100,
//         transactionId: paymentData.transaction_id,
//         paidAt: new Date(),
//       };
//       order.status = "confirmed";
//       await order.save();

//       console.log(`✅ Order payment verified: ${order._id}`);

//       return res.json({
//         success: true,
//         message: "Payment verified successfully!",
//         order: order,
//         paymentDetails: paymentData,
//       });
//     } else {
//       order.paymentStatus = "failed";
//       await order.save();

//       return res.status(400).json({
//         success: false,
//         message: "Payment not completed",
//         status: paymentData.status,
//       });
//     }
//   } catch (err) {
//     console.error("❌ Order payment verification error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// ✅ Verify order payment (NO auth required - called from Khalti callback)
router.post("/verify-order", async (req, res) => {
  try {
    const { pidx, orderId } = req.body;

    console.log("🔍 Verifying order payment:", { pidx, orderId });

    if (!pidx || !orderId) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const result = await verifyKhaltiPayment(pidx);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
        error: result.error,
      });
    }

    const paymentData = result.data;
    const order = await Order.findById(orderId);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    if (paymentData.status === "Completed") {
      order.paymentStatus = "paid";
      order.paymentId = pidx;
      order.paymentDetails = {
        pidx: pidx,
        amount: paymentData.total_amount / 100,
        transactionId: paymentData.transaction_id,
        paidAt: new Date(),
      };
      order.status = "confirmed";
      await order.save();

      console.log(`✅ Order payment verified: ${order._id}`);

      // ✅ Return the order with all details
      return res.json({
        success: true,
        message: "Payment verified successfully!",
        order: {
          _id: order._id,
          orderNumber: order.orderNumber,
          total: order.total,
          customerName: order.customerName,
          items: order.items,
          status: order.status,
          paymentStatus: order.paymentStatus,
        },
        paymentDetails: paymentData,
      });
    } else {
      order.paymentStatus = "failed";
      await order.save();

      return res.status(400).json({
        success: false,
        message: "Payment not completed",
        status: paymentData.status,
      });
    }
  } catch (err) {
    console.error("❌ Order payment verification error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Initiate payment for booking (requires auth)
router.post("/initiate", authMiddleware, async (req, res) => {
  try {
    const { bookingId, amount } = req.body;
    const userId = req.userId;

    console.log("📤 Initiate payment request:", { bookingId, amount, userId });

    if (!bookingId) {
      return res.status(400).json({ message: "Booking ID is required" });
    }

    const booking = await Booking.findById(bookingId).populate("service");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    if (booking.paymentStatus === "paid") {
      return res.status(400).json({ message: "Booking is already paid" });
    }

    const service = booking.service;
    const totalAmount = amount || service?.price || 500;

    const result = await initiateKhaltiPayment(booking, service, totalAmount);

    if (!result.success) {
      return res.status(500).json({
        message: "Failed to initiate payment",
        error: result.error,
      });
    }

    booking.pidx = result.pidx;
    booking.paymentStatus = "pending";
    await booking.save();

    res.json({
      success: true,
      payment_url: result.payment_url,
      pidx: result.pidx,
      booking: booking,
    });
  } catch (err) {
    console.error("❌ Payment initiation error:", err);
    res.status(500).json({ message: err.message });
  }
});

// ✅ FRONTEND CALLS THIS AFTER KHALTI REDIRECT
router.post("/verify", async (req, res) => {
  try {
    const { pidx, bookingId } = req.body;

    console.log("🔍 Verifying payment:", { pidx, bookingId });

    if (!pidx || !bookingId) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    // Verify with Khalti
    const result = await verifyKhaltiPayment(pidx);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
        error: result.error,
      });
    }

    const paymentData = result.data;
    console.log("📊 Khalti payment data:", paymentData);

    // Find booking
    const booking = await Booking.findById(bookingId).populate("service");
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Check if payment is completed
    if (paymentData.status === "Completed") {
      // Update booking
      booking.paymentStatus = "paid";
      booking.paymentId = pidx;
      booking.paymentDetails = {
        pidx: pidx,
        amount: paymentData.total_amount / 100,
        transactionId: paymentData.transaction_id,
        paidAt: new Date(),
      };
      booking.status = "confirmed";
      await booking.save();

      // Send confirmation email
      await sendBookingEmail(
        booking,
        booking.service,
        "confirmed",
        "Payment received! Your booking is confirmed! 🎉",
      );

      console.log(`✅ Payment verified for booking: ${booking._id}`);

      return res.json({
        success: true,
        message: "Payment verified successfully!",
        booking: booking,
        paymentDetails: paymentData,
      });
    } else {
      booking.paymentStatus = "failed";
      await booking.save();

      return res.status(400).json({
        success: false,
        message: "Payment not completed",
        status: paymentData.status,
      });
    }
  } catch (err) {
    console.error("❌ Payment verification error:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// ✅ GET endpoint for Khalti redirect (backend callback)
router.get("/callback", async (req, res) => {
  try {
    const { pidx, bookingId, transaction_id, purchase_order_id } = req.query;

    console.log("🔍 Khalti callback received:", {
      pidx,
      bookingId,
      transaction_id,
      purchase_order_id,
    });

    if (!pidx || !bookingId) {
      return res.redirect(
        `${FRONTEND_URL}/payment?failed=true&error=Missing payment information`,
      );
    }

    // Verify with Khalti
    const result = await verifyKhaltiPayment(pidx);

    if (!result.success) {
      return res.redirect(
        `${FRONTEND_URL}/payment?failed=true&error=${encodeURIComponent(
          result.error || "Verification failed",
        )}`,
      );
    }

    const paymentData = result.data;
    const booking = await Booking.findById(bookingId).populate("service");

    if (!booking) {
      return res.redirect(
        `${FRONTEND_URL}/payment?failed=true&error=Booking not found`,
      );
    }

    if (paymentData.status === "Completed") {
      // Update booking
      booking.paymentStatus = "paid";
      booking.paymentId = pidx;
      booking.paymentDetails = {
        pidx: pidx,
        amount: paymentData.total_amount / 100,
        transactionId: paymentData.transaction_id || transaction_id,
        paidAt: new Date(),
      };
      booking.status = "confirmed";
      await booking.save();

      // Send confirmation email
      await sendBookingEmail(
        booking,
        booking.service,
        "confirmed",
        "Payment received! Your booking is confirmed! 🎉",
      );

      console.log(`✅ Payment verified for booking: ${booking._id}`);

      return res.redirect(
        `${FRONTEND_URL}/payment?success=true&bookingId=${booking._id}`,
      );
    } else {
      booking.paymentStatus = "failed";
      await booking.save();

      return res.redirect(
        `${FRONTEND_URL}/payment?failed=true&error=${paymentData.status}`,
      );
    }
  } catch (err) {
    console.error("❌ Khalti callback error:", err);
    return res.redirect(
      `${FRONTEND_URL}/payment?failed=true&error=${encodeURIComponent(err.message)}`,
    );
  }
});

// ✅ Check payment status (requires auth)
router.get("/status/:bookingId", authMiddleware, async (req, res) => {
  try {
    const { bookingId } = req.params;
    const userId = req.userId;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    res.json({
      paymentStatus: booking.paymentStatus || "pending",
      bookingId: booking._id,
    });
  } catch (err) {
    console.error("❌ Payment status error:", err);
    res.status(500).json({ message: err.message });
  }
});

export default router;
