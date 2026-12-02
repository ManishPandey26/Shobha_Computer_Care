import ContactMessage from "../models/ContactMessage.js";
// import { sendContactEmail } from "../services/emailService.js";
import {
  sendContactEmail,
  sendContactReplyEmail,
} from "../services/emailService.js"; // ✅ ADD sendContactReplyEmail

// ✅ Submit contact form
export const submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ message: "Name, email, and message are required" });
    }

    // Get IP and user agent
    const ipAddress = req.ip || req.connection.remoteAddress || "";
    const userAgent = req.headers["user-agent"] || "";

    // Create message
    const contactMessage = await ContactMessage.create({
      name,
      email,
      phone: phone || "",
      subject: subject || "",
      message,
      ipAddress,
      userAgent,
      status: "unread",
    });

    // ✅ Send email notification to admin
    await sendContactEmail(contactMessage);

    res.status(201).json({
      message: "Message sent successfully! We'll get back to you soon.",
      data: contactMessage,
    });
  } catch (err) {
    console.error("Error submitting contact form:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Get all messages
export const adminGetMessages = async (req, res) => {
  try {
    const { status = "all", page = 1, limit = 20, search } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const filter = {};
    if (status !== "all") filter.status = status;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { message: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } },
      ];
    }

    const total = await ContactMessage.countDocuments(filter);
    const messages = await ContactMessage.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    // Get stats
    const stats = {
      unread: await ContactMessage.countDocuments({ status: "unread" }),
      read: await ContactMessage.countDocuments({ status: "read" }),
      replied: await ContactMessage.countDocuments({ status: "replied" }),
      archived: await ContactMessage.countDocuments({ status: "archived" }),
      total: await ContactMessage.countDocuments(),
    };

    res.json({
      messages,
      total,
      page: Number(page),
      limit: Number(limit),
      stats,
    });
  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Get single message
export const adminGetMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const message = await ContactMessage.findById(id);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    // Mark as read if it was unread
    if (message.status === "unread") {
      message.status = "read";
      await message.save();
    }

    res.json(message);
  } catch (err) {
    console.error("Error fetching message:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Reply to message
export const adminReplyMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const { replyMessage } = req.body;

    // ✅ Get admin name from user object - handle both formats
    const adminName = req.user?.name || req.user?.username || "Admin";

    if (!replyMessage) {
      return res.status(400).json({ message: "Reply message is required" });
    }

    const message = await ContactMessage.findById(id);
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    message.status = "replied";
    message.replied = true;
    message.reply = {
      message: replyMessage,
      sentAt: new Date(),
      sentBy: adminName,
    };

    await message.save();

    // ✅ Send reply email to user
    await sendContactReplyEmail(message, replyMessage, adminName);

    res.json({
      message: "Reply sent successfully!",
      data: message,
    });
  } catch (err) {
    console.error("❌ Error replying to message:", err);
    res.status(500).json({ message: err.message || "Failed to send reply" });
  }
};

// ✅ Admin: Update message status
export const adminUpdateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["unread", "read", "replied", "archived"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const message = await ContactMessage.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.json({
      message: "Status updated successfully",
      data: message,
    });
  } catch (err) {
    console.error("Error updating message status:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Delete message
export const adminDeleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const message = await ContactMessage.findByIdAndDelete(id);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.json({ message: "Message deleted successfully" });
  } catch (err) {
    console.error("Error deleting message:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: Bulk delete messages
export const adminBulkDelete = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || ids.length === 0) {
      return res.status(400).json({ message: "No message IDs provided" });
    }

    await ContactMessage.deleteMany({ _id: { $in: ids } });

    res.json({ message: `${ids.length} messages deleted successfully` });
  } catch (err) {
    console.error("Error bulk deleting messages:", err);
    res.status(500).json({ message: err.message });
  }
};
