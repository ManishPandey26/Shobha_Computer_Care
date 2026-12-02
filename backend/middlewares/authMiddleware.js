import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const authMiddleware = (req, res, next) => {
  const authHeader = req.header("Authorization");

  // ✅ Better token extraction
  let token;
  if (authHeader) {
    if (authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    } else {
      token = authHeader;
    }
  }

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = { id: decoded.id };
    req.userId = decoded.id;
    req.userModel = User; // ✅ This is set correctly

    // ✅ Fetch user to get name
    (async () => {
      try {
        const user = await User.findById(decoded.id).select("name email");
        if (user) {
          req.user = {
            id: user._id,
            name: user.name || "Admin",
            email: user.email,
          };
        }
      } catch (err) {
        console.error("Error fetching user in auth middleware:", err);
      }
    })();
    next();
  } catch (err) {
    console.error("Auth error:", err.message);
    res.status(401).json({ message: "Token is not valid" });
  }
};

export default authMiddleware;
