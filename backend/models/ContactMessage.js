import mongoose from "mongoose";

const { Schema, model } = mongoose;

const ContactMessageSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    subject: { type: String, default: "" },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["unread", "read", "replied", "archived"],
      default: "unread",
    },
    replied: { type: Boolean, default: false },
    reply: {
      message: { type: String, default: "" },
      sentAt: { type: Date, default: null },
      sentBy: { type: String, default: "" },
    },
    ipAddress: { type: String, default: "" },
    userAgent: { type: String, default: "" },
  },
  { timestamps: true },
);

// Index for faster queries
ContactMessageSchema.index({ status: 1, createdAt: -1 });
ContactMessageSchema.index({ email: 1 });

export default model("ContactMessage", ContactMessageSchema);
