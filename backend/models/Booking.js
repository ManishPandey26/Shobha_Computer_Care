import mongoose from "mongoose";

const { Schema, model } = mongoose;

const BookingSchema = new Schema(
  {
    service: { type: Schema.Types.ObjectId, ref: "Service", required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String, required: true },
    customerAddress: { type: String, default: "" },
    date: { type: Date, required: true },
    time: { type: String, required: true }, // e.g., "10:00 AM", "2:30 PM"
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
    bookingNumber: { type: String, unique: true },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },
    paymentId: { type: String, default: null },
    pidx: { type: String, default: null },
    paymentDetails: {
      pidx: { type: String },
      amount: { type: Number },
      transactionId: { type: String },
      paidAt: { type: Date },
    },
    bookingFee: { type: Number, default: 500 },
  },
  { timestamps: true },
);

// Generate booking number before saving
BookingSchema.pre("save", async function (next) {
  if (!this.bookingNumber) {
    const count = await model("Booking").countDocuments();
    this.bookingNumber = `BK-${String(count + 1).padStart(4, "0")}-${Date.now().toString().slice(-6)}`;
  }
  next();
});

export default model("Booking", BookingSchema);
