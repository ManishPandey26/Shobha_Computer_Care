import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

// ✅ Use full backend URL directly
const API = "http://localhost:5000";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("shobha_user");
      const t = localStorage.getItem("shobha_token");
      if (raw) setUser(JSON.parse(raw));
      if (t) setToken(t);
    } catch (e) {
      // ignore
    }
  }, []);

  async function register({ name, email, password }) {
    try {
      const res = await fetch(`${API}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Register failed");
      return data;
    } catch (err) {
      console.error("Register error:", err);
      throw err;
    }
  }

  async function login({ email, password }) {
    try {
      console.log("🔐 Login attempt to:", `${API}/api/auth/login`);

      const res = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      console.log("📡 Response status:", res.status);

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await res.text();
        console.error("❌ Non-JSON response:", text);
        throw new Error(
          "Server returned non-JSON response. Please check if backend is running.",
        );
      }

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("shobha_token", data.token);
      localStorage.setItem("shobha_user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      return data;
    } catch (err) {
      console.error("❌ Login error:", err);
      throw err;
    }
  }

  // ✅ Google Login
  const loginWithGoogle = async (googleToken, userInfo) => {
    try {
      console.log("🔐 Google login attempt to:", `${API}/api/auth/google`);

      const res = await fetch(`${API}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: googleToken }),
      });

      console.log("📡 Response status:", res.status);

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await res.text();
        console.error("❌ Non-JSON response:", text);
        throw new Error("Server returned non-JSON response.");
      }

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Google login failed");
      }

      // Store user data with Google info
      const userData = {
        ...data.user,
        googlePhoto: userInfo?.picture || data.user?.googlePhoto || null,
      };

      localStorage.setItem("shobha_token", data.token);
      localStorage.setItem("shobha_user", JSON.stringify(userData));
      setToken(data.token);
      setUser(userData);

      return data;
    } catch (err) {
      console.error("❌ Google login error:", err);
      throw err;
    }
  };

  function logout() {
    setUser(null);
    setToken(null);
    try {
      localStorage.removeItem("shobha_user");
      localStorage.removeItem("shobha_token");
    } catch (e) {}
  }

  const isAuthenticated = !!user;

  // ✅ FIX: Add loginWithGoogle to the context value
  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        register,
        login,
        logout,
        loginWithGoogle,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthContext;
