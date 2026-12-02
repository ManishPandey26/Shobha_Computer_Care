import User from "../models/User.js";

export default async function (req, res, next) {
  try {
    const userId = req.userId;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });
    const user = await User.findById(userId).select("role");
    if (!user) return res.status(401).json({ message: "Unauthorized" });
    if (user.role !== "admin")
      return res.status(403).json({ message: "Admin only" });
    next();
  } catch (err) {
    console.error("adminMiddleware error", err);
    res.status(500).json({ message: "Server error" });
  }
}
