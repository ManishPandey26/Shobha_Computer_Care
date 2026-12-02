import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// load .env from backend folder when running this script directly
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "..", ".env") });

import connectDB from "../config/db.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

async function run() {
  await connectDB();
  try {
    const email = process.env.ADMIN_EMAIL || "admin@example.com";
    const password = process.env.ADMIN_PASSWORD || "password123";
    const existing = await User.findOne({ email });
    if (existing) {
      console.log("Admin user already exists:", email);
      process.exit(0);
    }
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const user = await User.create({
      name: "Admin",
      email,
      password: hash,
      role: "admin",
    });
    console.log("Created admin user:", user.email);
    console.log(
      "Use ADMIN_EMAIL and ADMIN_PASSWORD env vars to change credentials",
    );
    process.exit(0);
  } catch (err) {
    console.error("Admin seeding error", err);
    process.exit(1);
  }
}

run();
