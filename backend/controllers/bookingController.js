// import Booking from "../models/Booking.js";
// import Service from "../models/Service.js";

// // ✅ Create a booking
// export const createBooking = async (req, res) => {
//   try {
//     const { serviceId, date, time, notes } = req.body;
//     const userId = req.userId;

//     // Check if service exists
//     const service = await Service.findById(serviceId);
//     if (!service) {
//       return res.status(404).json({ message: "Service not found" });
//     }

//     // Get user info
//     const User = req.userModel || (await import("../models/User.js")).default;
//     const user = await User.findById(userId);

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Check if already booked for this date/time
//     const existingBooking = await Booking.findOne({
//       service: serviceId,
//       date: new Date(date),
//       time,
//       status: { $in: ["pending", "confirmed"] },
//     });

//     if (existingBooking) {
//       return res
//         .status(400)
//         .json({ message: "This time slot is already booked" });
//     }

//     const booking = await Booking.create({
//       service: serviceId,
//       user: userId,
//       customerName: user.name || "Guest",
//       customerEmail: user.email,
//       customerPhone: req.body.phone || "",
//       customerAddress: req.body.address || "",
//       date: new Date(date),
//       time,
//       notes: notes || "",
//       status: "pending",
//     });

//     res.status(201).json({
//       message:
//         "Booking created successfully! We will confirm your appointment soon.",
//       booking,
//     });
//   } catch (err) {
//     console.error("Error creating booking:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ✅ Get user's bookings
// export const getUserBookings = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { status, page = 1, limit = 10 } = req.query;

//     const filter = { user: userId };
//     if (status) filter.status = status;

//     const skip = (Number(page) - 1) * Number(limit);
//     const total = await Booking.countDocuments(filter);
//     const bookings = await Booking.find(filter)
//       .populate("service", "name category images price duration")
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(Number(limit));

//     res.json({
//       total,
//       page: Number(page),
//       limit: Number(limit),
//       bookings,
//     });
//   } catch (err) {
//     console.error("Error fetching user bookings:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ✅ Get single booking
// export const getBookingById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const booking = await Booking.findById(id)
//       .populate("service", "name category images price duration technician")
//       .populate("user", "name email");

//     if (!booking) {
//       return res.status(404).json({ message: "Booking not found" });
//     }

//     // Check if user owns this booking or is admin
//     if (
//       booking.user._id.toString() !== req.userId &&
//       req.userRole !== "admin"
//     ) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }

//     res.json(booking);
//   } catch (err) {
//     console.error("Error fetching booking:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ✅ Cancel booking
// export const cancelBooking = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const userId = req.userId;

//     const booking = await Booking.findById(id);
//     if (!booking) {
//       return res.status(404).json({ message: "Booking not found" });
//     }

//     // Check if user owns this booking
//     if (booking.user.toString() !== userId) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }

//     if (booking.status === "completed" || booking.status === "cancelled") {
//       return res.status(400).json({ message: "Cannot cancel this booking" });
//     }

//     booking.status = "cancelled";
//     await booking.save();

//     res.json({ message: "Booking cancelled successfully", booking });
//   } catch (err) {
//     console.error("Error cancelling booking:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ✅ Admin: Get all bookings
// export const adminGetBookings = async (req, res) => {
//   try {
//     const { status, page = 1, limit = 20 } = req.query;
//     const filter = {};
//     if (status) filter.status = status;

//     const skip = (Number(page) - 1) * Number(limit);
//     const total = await Booking.countDocuments(filter);
//     const bookings = await Booking.find(filter)
//       .populate("service", "name category images")
//       .populate("user", "name email")
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(Number(limit));

//     res.json({
//       total,
//       page: Number(page),
//       limit: Number(limit),
//       bookings,
//     });
//   } catch (err) {
//     console.error("Error fetching admin bookings:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // ✅ Admin: Update booking status
// export const adminUpdateBooking = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;

//     const validStatuses = ["pending", "confirmed", "completed", "cancelled"];
//     if (!validStatuses.includes(status)) {
//       return res.status(400).json({ message: "Invalid status" });
//     }

//     const booking = await Booking.findByIdAndUpdate(
//       id,
//       { status },
//       { new: true },
//     ).populate("service", "name");

//     if (!booking) {
//       return res.status(404).json({ message: "Booking not found" });
//     }

//     res.json({ message: "Booking updated successfully", booking });
//   } catch (err) {
//     console.error("Error updating booking:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

import Booking from "../models/Booking.js";
import Service from "../models/Service.js";
import { sendBookingEmail } from "../services/emailService.js";

// ✅ Create a booking (with email notification)
export const createBooking = async (req, res) => {
  try {
    const { serviceId, date, time, notes, phone, address } = req.body;
    const userId = req.userId;

    // Check if service exists
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    // Get user info
    const User = req.userModel || (await import("../models/User.js")).default;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if already booked for this date/time
    const existingBooking = await Booking.findOne({
      service: serviceId,
      date: new Date(date),
      time,
      status: { $in: ["pending", "confirmed"] },
    });

    if (existingBooking) {
      return res
        .status(400)
        .json({ message: "This time slot is already booked" });
    }

    const booking = await Booking.create({
      service: serviceId,
      user: userId,
      customerName: user.name || "Guest",
      customerEmail: user.email,
      customerPhone: phone || "",
      customerAddress: address || "",
      date: new Date(date),
      time,
      notes: notes || "",
      status: "pending",
    });

    // ✅ Send email notification for pending booking
    const populatedBooking = await Booking.findById(booking._id).populate(
      "service",
    );
    await sendBookingEmail(
      populatedBooking,
      populatedBooking.service,
      "pending",
    );

    res.status(201).json({
      message:
        "Booking created successfully! You'll receive a confirmation email shortly.",
      booking,
    });
  } catch (err) {
    console.error("Error creating booking:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get user's bookings
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.userId;
    const { status, page = 1, limit = 10 } = req.query;

    const filter = { user: userId };
    if (status) filter.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Booking.countDocuments(filter);
    const bookings = await Booking.find(filter)
      .populate("service", "name category images price duration")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      bookings,
    });
  } catch (err) {
    console.error("Error fetching user bookings:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get single booking
export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findById(id)
      .populate("service", "name category images price duration technician")
      .populate("user", "name email");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Check if user owns this booking or is admin
    if (
      booking.user._id.toString() !== req.userId &&
      req.userRole !== "admin"
    ) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    res.json(booking);
  } catch (err) {
    console.error("Error fetching booking:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Cancel booking (with email notification)
export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const booking = await Booking.findById(id).populate("service");
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    if (booking.status === "completed" || booking.status === "cancelled") {
      return res.status(400).json({ message: "Cannot cancel this booking" });
    }

    booking.status = "cancelled";
    await booking.save();

    // ✅ Send email notification for cancellation
    await sendBookingEmail(
      booking,
      booking.service,
      "cancelled",
      "You have cancelled this booking. If this was a mistake, please contact us.",
    );

    res.json({
      message:
        "Booking cancelled successfully. A confirmation email has been sent.",
      booking,
    });
  } catch (err) {
    console.error("Error cancelling booking:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Get all bookings
export const adminGetBookings = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Booking.countDocuments(filter);
    const bookings = await Booking.find(filter)
      .populate("service", "name category images")
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      bookings,
    });
  } catch (err) {
    console.error("Error fetching admin bookings:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Update booking status (with email notifications)
export const adminUpdateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, customMessage } = req.body;

    const validStatuses = ["pending", "confirmed", "completed", "cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const booking = await Booking.findById(id).populate("service");
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const oldStatus = booking.status;
    booking.status = status;
    await booking.save();

    // ✅ Send email notification for status change
    await sendBookingEmail(booking, booking.service, status, customMessage);

    res.json({
      message: `Booking ${status} successfully! Email notification sent to ${booking.customerEmail}`,
      booking,
    });
  } catch (err) {
    console.error("Error updating booking:", err);
    res.status(500).json({ message: err.message });
  }
};
