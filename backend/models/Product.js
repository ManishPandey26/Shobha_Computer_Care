import mongoose from "mongoose";

const { Schema, model } = mongoose;

const ImageSchema = new Schema({
  url: { type: String, required: true },
  alt: { type: String, default: "" },
  isPrimary: { type: Boolean, default: false },
});

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number, default: null },
    brand: { type: String, default: "" },
    specs: { type: Schema.Types.Mixed, default: {} },
    category: { type: String, required: true, index: true },
    subcategory: { type: String, default: null, index: true },
    description: { type: String, default: "" },
    stockQty: { type: Number, default: 0 },
    inStock: { type: Boolean, default: true },
    images: [ImageSchema],
    badge: { type: String, default: null },
    tags: [{ type: String }],
    sku: { type: String, unique: true, sparse: true },
    averageRating: { type: Number, default: 0 }, //added
    totalReviews: { type: Number, default: 0 }, //added
  },
  { timestamps: true },
);

ProductSchema.index({ category: 1 });
ProductSchema.index({ price: 1 });

export default model("Product", ProductSchema);
