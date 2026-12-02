import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
);

// ✅ Google Login - Verify token and create/login user
export const googleAuth = async (req, res) => {
  try {
    const { token } = req.body;

    console.log("📥 Google auth request received");

    if (!token) {
      return res.status(400).json({ message: "Google token is required" });
    }

    // ✅ Try to verify the token (works for both id_token and access_token)
    let ticket;
    try {
      ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
    } catch (err) {
      // If id_token verification fails, try to get user info using access_token
      console.log("⚠️ id_token verification failed, trying access_token...");
      const userInfoResponse = await fetch(
        "https://www.googleapis.com/oauth2/v3/userinfo",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (!userInfoResponse.ok) {
        throw new Error("Failed to get user info from Google");
      }

      const userInfo = await userInfoResponse.json();
      const { email, name, picture, sub: googleId } = userInfo;

      // Process user with the info from access_token
      let user = await User.findOne({ email });

      if (!user) {
        user = await User.create({
          name: name || email.split("@")[0],
          email,
          password: googleId + "_google_oauth",
          googleId,
          googlePhoto: picture || "",
          isVerified: true,
        });
        console.log(`✅ New user created via Google: ${email}`);
      } else if (!user.googleId) {
        user.googleId = googleId;
        if (picture) user.googlePhoto = picture;
        await user.save();
      }

      const jwtToken = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET || "secret",
        { expiresIn: "7d" },
      );

      return res.json({
        success: true,
        token: jwtToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          googlePhoto: user.googlePhoto || picture || "",
          role: user.role || "user",
        },
      });
    }

    // If id_token verification succeeded
    const payload = ticket.getPayload();
    const { email, name, picture, sub: googleId } = payload;

    console.log("✅ Google auth payload:", { email, name, googleId });

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name: name || email.split("@")[0],
        email,
        password: googleId + "_google_oauth",
        googleId,
        googlePhoto: picture || "",
        isVerified: true,
      });
      console.log(`✅ New user created via Google: ${email}`);
    } else if (!user.googleId) {
      user.googleId = googleId;
      if (picture) user.googlePhoto = picture;
      await user.save();
    }

    const jwtToken = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "7d" },
    );

    res.json({
      success: true,
      token: jwtToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        googlePhoto: user.googlePhoto || picture || "",
        role: user.role || "user",
      },
    });
  } catch (err) {
    console.error("❌ Google auth error:", err);
    res
      .status(500)
      .json({ message: err.message || "Google authentication failed" });
  }
};
