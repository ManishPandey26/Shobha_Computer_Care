// import mongoose from "mongoose";

// const { Schema, model } = mongoose;

// const OrderItemSchema = new Schema({
//   product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
//   quantity: { type: Number, required: true, min: 1 },
//   price: { type: Number, required: true },
// });

// const OrderSchema = new Schema(
//   {
//     orderNumber: { type: String, unique: true },
//     customer: { type: Schema.Types.ObjectId, ref: "User", required: true },
//     items: [OrderItemSchema],
//     total: { type: Number, required: true },
//     status: {
//       type: String,
//       enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
//       default: "pending",
//     },
//     shippingAddress: {
//       street: String,
//       city: String,
//       state: String,
//       zipCode: String,
//       country: String,
//     },
//     paymentMethod: { type: String, default: "COD" },
//     paymentStatus: {
//       type: String,
//       enum: ["pending", "paid", "failed"],
//       default: "pending",
//     },
//     notes: { type: String, default: "" },
//     paymentId: { type: String, default: null },
//     pidx: { type: String, default: null },
//     paymentDetails: {
//       pidx: { type: String },
//       amount: { type: Number },
//       transactionId: { type: String },
//       paidAt: { type: Date },
//     },
//   },
//   { timestamps: true },
// );

// // Generate order number before saving
// OrderSchema.pre("save", async function (next) {
//   if (!this.orderNumber) {
//     const count = await model("Order").countDocuments();
//     this.orderNumber = `ORD-${String(count + 1).padStart(4, "0")}-${Date.now().toString().slice(-6)}`;
//   }
//   next();
// });

// export default model("Order", OrderSchema);

import mongoose from "mongoose";

const { Schema, model } = mongoose;

const OrderItemSchema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true },
});

const OrderSchema = new Schema(
  {
    orderNumber: { type: String, unique: true },
    customer: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: [OrderItemSchema],
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
      ],
      default: "pending",
    },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String, required: true },
    shippingAddress: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String,
    },
    notes: { type: String, default: "" },
    paymentMethod: { type: String, default: "Khalti" },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    // ✅ Payment fields
    paymentId: { type: String, default: null },
    pidx: { type: String, default: null },
    paymentDetails: {
      pidx: { type: String },
      amount: { type: Number },
      transactionId: { type: String },
      paidAt: { type: Date },
    },
  },
  { timestamps: true },
);

// Generate order number before saving
OrderSchema.pre("save", async function (next) {
  if (!this.orderNumber) {
    const count = await model("Order").countDocuments();
    this.orderNumber = `ORD-${String(count + 1).padStart(4, "0")}-${Date.now().toString().slice(-6)}`;
  }
  next();
});

export default model("Order", OrderSchema);
