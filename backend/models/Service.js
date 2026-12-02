import mongoose from "mongoose";

const { Schema, model } = mongoose;

const ServiceSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: {
      type: String,
      enum: [
        "Laptop Repair",
        "CCTV Installation",
        "Printer Service",
        "TV Wall Mount",
        "Networking",
        "PC Setup",
        "Data Recovery",
        "Other",
      ],
      required: true,
    },
    description: { type: String, required: true },
    shortDesc: { type: String, default: "" },
    price: { type: Number, default: 0 },
    duration: { type: String, default: "1 hour" }, // e.g., "1 hour", "2 hours"
    images: [{ type: String }],
    technician: {
      name: { type: String, required: true },
      title: { type: String, default: "Technician" },
      avatar: { type: String, default: "" },
      experience: { type: String, default: "" },
      bio: { type: String, default: "" },
    },
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

// Create index for search
ServiceSchema.index({ name: "text", description: "text" });

export default model("Service", ServiceSchema);
