import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    isActive: { type: Boolean, default: true }, // ✅ ADD THIS
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    // ✅ Google OAuth fields
    googleId: { type: String, unique: true, sparse: true },
    googlePhoto: { type: String, default: "" },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const User = mongoose.model("User", UserSchema);

export default User;
