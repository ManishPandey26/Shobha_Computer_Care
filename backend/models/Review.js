import mongoose from "mongoose";

const { Schema, model } = mongoose;

const ReplySchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  userName: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
});

const ReviewSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, default: "" },
    comment: { type: String, required: true },
    images: [{ type: String }],
    isApproved: { type: Boolean, default: true }, // ✅ Changed default to true
    isHidden: { type: Boolean, default: false }, // ✅ Added: admin can hide
    isFeatured: { type: Boolean, default: false },
    helpfulCount: { type: Number, default: 0 },
    helpfulBy: [{ type: Schema.Types.ObjectId, ref: "User" }],
    replies: [ReplySchema],
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

// Indexes
ReviewSchema.index({ product: 1, createdAt: -1 });
ReviewSchema.index({ rating: 1 });
ReviewSchema.index({ isApproved: 1 });
ReviewSchema.index({ isHidden: 1 });

export default model("Review", ReviewSchema);
