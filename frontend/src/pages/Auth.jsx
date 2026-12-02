import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../contexts/ToastContext";
import { useGoogleLogin } from "@react-oauth/google";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap";

const COUNTRIES = [
  { code: "NP", flag: "🇳🇵", dial: "+977", label: "Nepal", digits: 10 },
  { code: "IN", flag: "🇮🇳", dial: "+91", label: "India", digits: 10 },
];

/* ── Eye icon component ───────────────────────────────────────────────────── */
function EyeIcon({ show, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-600 transition-colors"
    >
      {show ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
        >
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
        >
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
      )}
    </button>
  );
}

/* ── Benefit Item ────────────────────────────────────────────────────────── */
function BenefitItem({ text }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
      <span className="text-sm text-gray-600">{text}</span>
    </div>
  );
}

/* ── Google Login Button ────────────────────────────────────────────────── */
function GoogleLoginButton({
  onClick,
  loading,
  label = "Sign in with Google",
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
      <span className="font-medium text-gray-700">
        {loading ? "Logging in..." : label}
      </span>
    </button>
  );
}

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuth();
  const { addToast } = useToast();

  const from = location.state?.from || "/";

  const [mode, setMode] = useState("login");
  const [showPwd, setShowPwd] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [showDrop, setShowDrop] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isGoogleLoggingIn, setIsGoogleLoggingIn] = useState(false);
  const dropRef = useRef(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});

  // ✅ Google Login handler
  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setIsGoogleLoggingIn(true);
        const token = tokenResponse.access_token;

        // Get user info from Google
        const userInfoResponse = await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        const userInfo = await userInfoResponse.json();

        console.log("✅ Google user info:", userInfo);

        // Login with Google
        await auth.loginWithGoogle(token, userInfo);

        addToast({
          type: "success",
          text: `Welcome ${userInfo.name}!`,
        });

        setTimeout(() => navigate(from, { replace: true }), 600);
      } catch (error) {
        console.error("Google login error:", error);
        addToast({
          type: "error",
          text: error.message || "Google login failed. Please try again.",
        });
      } finally {
        setIsGoogleLoggingIn(false);
      }
    },
    onError: (error) => {
      console.error("Google login error:", error);
      addToast({
        type: "error",
        text: "Google login cancelled or failed. Please try again.",
      });
      setIsGoogleLoggingIn(false);
    },
  });

  useEffect(() => {
    function h(e) {
      if (dropRef.current && !dropRef.current.contains(e.target))
        setShowDrop(false);
    }
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  useEffect(() => {
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirm: "",
      phone: "",
    });
    setErrors({});
    setShowPwd(false);
    setShowConf(false);
    setSubmitted(false);
    setAgreed(false);
  }, [mode]);

  const EMAIL_RE = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

  function validate() {
    const e = {};
    if (mode === "signup") {
      if (!form.firstName.trim()) e.firstName = "First name is required";
      if (!form.lastName.trim()) e.lastName = "Last name is required";
    }
    if (!form.email.trim()) e.email = "Email is required";
    else if (!EMAIL_RE.test(form.email))
      e.email = "Enter a valid email address";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Minimum 6 characters";
    if (mode === "signup") {
      if (!form.confirm) e.confirm = "Please confirm your password";
      else if (form.confirm !== form.password)
        e.confirm = "Passwords do not match";
      if (form.phone && form.phone.replace(/\D/g, "").length !== country.digits)
        e.phone = `Must be ${country.digits} digits for ${country.label}`;
      if (!agreed) e.agree = "You must agree to the terms";
    }
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (submitted) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    (async () => {
      try {
        if (mode === "signup") {
          await auth.register({
            name: `${form.firstName} ${form.lastName}`,
            email: form.email,
            password: form.password,
          });
          addToast({
            type: "success",
            text: "Account created! Please sign in.",
          });
          setMode("login");
          setForm((f) => ({ ...f, password: "", confirm: "" }));
          setSubmitted(false);
        } else {
          await auth.login({ email: form.email, password: form.password });
          addToast({ type: "success", text: "Successfully signed in!" });
          setTimeout(() => navigate(from, { replace: true }), 600);
        }
      } catch (err) {
        setErrors((prev) => ({ ...prev, form: err.message }));
        setSubmitted(false);
      }
    })();
  }

  const inputBase =
    "w-full px-4 py-2.5 rounded-lg bg-white border border-gray-200 " +
    "text-gray-800 placeholder:text-gray-400 text-sm outline-none " +
    "focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200";

  return (
    <>
      <style>{`@import url('${FONT_URL}');`}</style>

      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="w-full max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* LEFT SIDE - Welcome Section */}
            <div>
              {/* Logo */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-600 to-green-500 flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-lg">ITH</span>
                </div>
                <h1 className="text-xl font-black text-gray-900">
                  Shobha Computer <span className="text-green-600">Care</span>
                </h1>
              </div>

              {/* Welcome Message */}
              <h2 className="text-3xl font-black text-gray-900 mb-3">
                {mode === "login" ? "Welcome Back!" : "Join Our Family!"}
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                {mode === "login"
                  ? "Your trusted partner in cutting-edge technology. Experience premium computing solutions, expert guidance, and unmatched customer service."
                  : "Become part of Nepal's most trusted technology community. Get access to exclusive deals, expert advice, and premium tech solutions tailored for you."}
              </p>

              {/* Stats */}
              <div className="flex gap-6 mb-6">
                <div>
                  <p className="text-2xl font-black text-green-600">25+</p>
                  <p className="text-xs text-gray-500">Satisfied Customers</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-green-600">48+</p>
                  <p className="text-xs text-gray-500">Tech Products</p>
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-2">
                {mode === "login" ? (
                  <>
                    <BenefitItem text="Expert technical consultation" />
                    <BenefitItem text="Premium warranty & support" />
                    <BenefitItem text="Fastest delivery in the region" />
                  </>
                ) : (
                  <>
                    <BenefitItem text="Up to 25% exclusive member discounts" />
                    <BenefitItem text="24/7 priority technical support" />
                    <BenefitItem text="First access to latest tech releases" />
                    <BenefitItem text="Free installation & setup service" />
                    <BenefitItem text="Extended warranty on all purchases" />
                  </>
                )}
              </div>
            </div>

            {/* RIGHT SIDE - Form Card */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
              {/* Header */}
              <div className="px-6 pt-6 pb-4 border-b border-gray-100">
                <h3 className="text-xl font-black text-gray-900 mb-1">
                  {mode === "login"
                    ? "Sign in to your account"
                    : "Create your account"}
                </h3>
                <p className="text-sm text-gray-500">
                  {mode === "login"
                    ? "Enter your credentials to continue"
                    : "Fill in your details to get started"}
                </p>
              </div>

              {/* Form */}
              <div className="p-6">
                {/* ✅ Google Login Button - Show for both modes */}
                <div className="mb-4">
                  <GoogleLoginButton
                    onClick={() => googleLogin()}
                    loading={isGoogleLoggingIn}
                    label={
                      mode === "login"
                        ? "Sign in with Google"
                        : "Sign up with Google"
                    }
                  />
                </div>

                {/* OR Divider */}
                <div className="relative mb-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-3 bg-white text-gray-400">
                      OR continue with
                    </span>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.form
                    key={mode}
                    initial={{ opacity: 0, x: mode === "login" ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: mode === "login" ? 20 : -20 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    {errors.form && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="text-sm text-red-600 text-center">
                          {errors.form}
                        </p>
                      </div>
                    )}

                    {/* Name Fields - Signup only */}
                    {mode === "signup" && (
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <input
                            name="firstName"
                            type="text"
                            placeholder="First Name"
                            value={form.firstName}
                            onChange={handleChange}
                            className={`${inputBase} ${errors.firstName ? "border-red-400" : ""}`}
                          />
                          {errors.firstName && (
                            <p className="text-xs text-red-500 mt-1">
                              {errors.firstName}
                            </p>
                          )}
                        </div>
                        <div>
                          <input
                            name="lastName"
                            type="text"
                            placeholder="Last Name"
                            value={form.lastName}
                            onChange={handleChange}
                            className={`${inputBase} ${errors.lastName ? "border-red-400" : ""}`}
                          />
                          {errors.lastName && (
                            <p className="text-xs text-red-500 mt-1">
                              {errors.lastName}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Email Field */}
                    <div>
                      <input
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        className={`${inputBase} ${errors.email ? "border-red-400" : ""}`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Field - Signup only */}
                    {mode === "signup" && (
                      <div>
                        <div className="flex gap-2">
                          <div className="relative" ref={dropRef}>
                            <button
                              type="button"
                              onClick={() => setShowDrop((v) => !v)}
                              className="h-full flex items-center gap-1.5 px-3 py-2.5 rounded-lg bg-white border border-gray-200 hover:border-green-500 transition-all text-sm font-medium text-gray-700"
                            >
                              <span>{country.flag}</span>
                              <span>{country.dial}</span>
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className="w-3 h-3"
                              >
                                <path d="m6 9 6 6 6-6" />
                              </svg>
                            </button>
                            <AnimatePresence>
                              {showDrop && (
                                <motion.div
                                  initial={{ opacity: 0, y: -6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -6 }}
                                  className="absolute z-50 top-full left-0 mt-1 w-36 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden"
                                >
                                  {COUNTRIES.map((c) => (
                                    <button
                                      key={c.code}
                                      type="button"
                                      onClick={() => {
                                        setCountry(c);
                                        setShowDrop(false);
                                      }}
                                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-green-50 transition-colors ${
                                        country.code === c.code
                                          ? "bg-green-50 text-green-600"
                                          : "text-gray-600"
                                      }`}
                                    >
                                      <span>{c.flag}</span>
                                      <span>{c.dial}</span>
                                    </button>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                          <div className="flex-1">
                            <input
                              name="phone"
                              type="tel"
                              inputMode="numeric"
                              maxLength={country.digits}
                              placeholder={`${country.digits}-digit number`}
                              value={form.phone}
                              onChange={(e) => {
                                const val = e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, country.digits);
                                setForm((f) => ({ ...f, phone: val }));
                              }}
                              className={`${inputBase} ${errors.phone ? "border-red-400" : ""}`}
                            />
                          </div>
                        </div>
                        {errors.phone && (
                          <p className="text-xs text-red-500 mt-1">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Password Field */}
                    <div>
                      <div className="relative">
                        <input
                          name="password"
                          type={showPwd ? "text" : "password"}
                          placeholder="Password"
                          value={form.password}
                          onChange={handleChange}
                          className={`${inputBase} pr-10 ${errors.password ? "border-red-400" : ""}`}
                        />
                        <EyeIcon
                          show={showPwd}
                          onClick={() => setShowPwd(!showPwd)}
                        />
                      </div>
                      {errors.password && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.password}
                        </p>
                      )}
                    </div>

                    {/* Confirm Password - Signup only */}
                    {mode === "signup" && (
                      <div>
                        <div className="relative">
                          <input
                            name="confirm"
                            type={showConf ? "text" : "password"}
                            placeholder="Confirm Password"
                            value={form.confirm}
                            onChange={handleChange}
                            className={`${inputBase} pr-10 ${errors.confirm ? "border-red-400" : ""}`}
                          />
                          <EyeIcon
                            show={showConf}
                            onClick={() => setShowConf(!showConf)}
                          />
                        </div>
                        {errors.confirm && (
                          <p className="text-xs text-red-500 mt-1">
                            {errors.confirm}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Forgot Password - Login only */}
                    {mode === "login" && (
                      <div className="text-right">
                        <button
                          type="button"
                          className="text-xs text-green-600 hover:text-green-700 font-medium"
                        >
                          Forgot password?
                        </button>
                      </div>
                    )}

                    {/* Terms Agreement - Signup only */}
                    {mode === "signup" && (
                      <>
                        <div className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            id="agree"
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                            className="mt-0.5 w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                          />
                          <label
                            htmlFor="agree"
                            className="text-xs text-gray-600"
                          >
                            I agree to the{" "}
                            <button
                              type="button"
                              className="text-green-600 hover:underline"
                            >
                              Terms of Service
                            </button>{" "}
                            and{" "}
                            <button
                              type="button"
                              className="text-green-600 hover:underline"
                            >
                              Privacy Policy
                            </button>
                          </label>
                        </div>
                        {errors.agree && (
                          <p className="text-xs text-red-500">{errors.agree}</p>
                        )}
                      </>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-lg bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold text-sm hover:shadow-lg transition-all duration-200"
                    >
                      {mode === "login" ? "Sign In" : "Create Account"}
                    </button>

                    {/* Switch Mode */}
                    <p className="text-center text-sm text-gray-600">
                      {mode === "login"
                        ? "Don't have an account?"
                        : "Already have an account?"}{" "}
                      <button
                        type="button"
                        onClick={() =>
                          setMode(mode === "login" ? "signup" : "login")
                        }
                        className="text-green-600 hover:text-green-700 font-semibold"
                      >
                        {mode === "login" ? "Sign Up" : "Sign In"}
                      </button>
                    </p>
                  </motion.form>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
