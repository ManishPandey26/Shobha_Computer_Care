import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const COUNTRIES = [
  { code: "IN", flag: "🇮🇳", dial: "+91", label: "India", digits: 10 },
  { code: "NP", flag: "🇳🇵", dial: "+977", label: "Nepal", digits: 10 },
];

function EyeIcon({ open }) {
  return open ? (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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
      strokeWidth="1.8"
      className="w-4 h-4"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

function Field({ label, error, children }) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-mono font-semibold tracking-widest text-cyan-400/80 uppercase">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-red-400 font-mono"
          >
            ⚠ {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AuthForm({ open = false, onClose = () => {} }) {
  const [mode, setMode] = useState("login");
  const [showPwd, setShowPwd] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [showDrop, setShowDrop] = useState(false);
  const dropRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});

  const EMAIL_RE = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

  useEffect(() => {
    if (!open) {
      setMode("login");
      setForm({ name: "", email: "", password: "", confirm: "", phone: "" });
      setErrors({});
      setShowPwd(false);
      setShowConf(false);
      setSubmitted(false);
    }
  }, [open]);

  useEffect(() => {
    setForm({ name: "", email: "", password: "", confirm: "", phone: "" });
    setErrors({});
    setShowPwd(false);
    setShowConf(false);
    setSubmitted(false);
  }, [mode]);

  useEffect(() => {
    function h(e) {
      if (dropRef.current && !dropRef.current.contains(e.target))
        setShowDrop(false);
    }
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  if (!open) return null;

  function validate() {
    const e = {};
    if (mode === "signup" && !form.name.trim())
      e.name = "Full name is required";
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
    }
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (submitted) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function submit(e) {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    console.log("AuthForm submit:", {
      action: mode,
      data: { ...form, dialCode: country.dial },
    });
    onClose();
  }

  const inputBase =
    "w-full px-4 py-2 rounded-lg bg-[#0a1628] border border-cyan-900/50 " +
    "text-gray-100 placeholder-gray-700 font-mono text-sm outline-none " +
    "focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-200";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-sm bg-[#060f1e] border border-cyan-900/40 rounded-xl shadow-2xl shadow-cyan-950/50 overflow-hidden"
      >
        {/* top glow line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

        {/* header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cyan-900/30">
          <div className="flex gap-1 bg-gray-900/60 p-1 rounded-lg border border-cyan-900/30">
            {["login", "signup"].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className="relative px-3 py-1 rounded-md text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200"
              >
                {mode === m && (
                  <motion.div
                    layoutId="modal-tab"
                    className="absolute inset-0 rounded-md bg-cyan-500/20 border border-cyan-500/40"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span
                  className={`relative z-10 ${mode === m ? "text-cyan-300" : "text-gray-500"}`}
                >
                  {m === "login" ? "Sign In" : "Sign Up"}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-md text-gray-500 hover:text-cyan-400 hover:bg-cyan-900/20 transition-all"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* form */}
        <div className="px-6 py-5">
          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              initial={{ opacity: 0, x: mode === "login" ? -16 : 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === "login" ? 16 : -16 }}
              transition={{ duration: 0.22 }}
              onSubmit={submit}
              noValidate
              className="space-y-3.5"
            >
              {mode === "signup" && (
                <Field label="Full Name" error={errors.name}>
                  <input
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    className={`${inputBase} ${errors.name ? "border-red-500/60" : ""}`}
                  />
                </Field>
              )}

              <Field label="Email" error={errors.email}>
                <div className="relative">
                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className={`${inputBase} pl-9 ${errors.email ? "border-red-500/60" : ""}`}
                  />
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-700 pointer-events-none"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m2 7 10 7 10-7" />
                  </svg>
                </div>
              </Field>

              <Field label="Password" error={errors.password}>
                <div className="relative">
                  <input
                    name="password"
                    type={showPwd ? "text" : "password"}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    className={`${inputBase} pl-9 pr-10 ${errors.password ? "border-red-500/60" : ""}`}
                  />
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-700 pointer-events-none"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    tabIndex={-1}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-cyan-400 transition-colors"
                  >
                    <EyeIcon open={showPwd} />
                  </button>
                </div>
              </Field>

              {mode === "signup" && (
                <>
                  <Field label="Confirm Password" error={errors.confirm}>
                    <div className="relative">
                      <input
                        name="confirm"
                        type={showConf ? "text" : "password"}
                        placeholder="••••••••"
                        value={form.confirm}
                        onChange={handleChange}
                        className={`${inputBase} pl-9 pr-10 ${errors.confirm ? "border-red-500/60" : ""}`}
                      />
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-700 pointer-events-none"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                      <button
                        type="button"
                        onClick={() => setShowConf((v) => !v)}
                        tabIndex={-1}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-cyan-400 transition-colors"
                      >
                        <EyeIcon open={showConf} />
                      </button>
                    </div>
                  </Field>

                  <Field label="Phone — optional" error={errors.phone}>
                    <div className="flex gap-2">
                      <div className="relative" ref={dropRef}>
                        <button
                          type="button"
                          onClick={() => setShowDrop((v) => !v)}
                          className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-[#0a1628] border border-cyan-900/50 hover:border-cyan-500/60 transition-all font-mono text-sm text-gray-300 whitespace-nowrap"
                        >
                          <span className="text-base leading-none">
                            {country.flag}
                          </span>
                          <span className="text-cyan-400 text-xs">
                            {country.dial}
                          </span>
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="w-3 h-3 text-gray-600"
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
                              transition={{ duration: 0.12 }}
                              className="absolute z-50 top-full left-0 mt-1 w-36 bg-[#0a1628] border border-cyan-900/60 rounded-lg overflow-hidden shadow-xl"
                            >
                              {COUNTRIES.map((c) => (
                                <button
                                  key={c.code}
                                  type="button"
                                  onClick={() => {
                                    setCountry(c);
                                    setShowDrop(false);
                                  }}
                                  className={`w-full flex items-center gap-2 px-3 py-2.5 text-xs font-mono hover:bg-cyan-900/30 transition-colors text-left
                                    ${country.code === c.code ? "text-cyan-400 bg-cyan-900/20" : "text-gray-400"}`}
                                >
                                  <span className="text-sm">{c.flag}</span>
                                  <div>
                                    <div className="font-bold">{c.label}</div>
                                    <div className="text-gray-600">
                                      {c.dial}
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <input
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={country.digits}
                        placeholder={`${country.digits} digits`}
                        value={form.phone}
                        onChange={(e) => {
                          const val = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, country.digits);
                          setForm((f) => ({ ...f, phone: val }));
                        }}
                        className={`flex-1 ${inputBase} ${errors.phone ? "border-red-500/60" : ""}`}
                      />
                    </div>
                  </Field>
                </>
              )}

              {/* submit */}
              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                whileHover={{ boxShadow: "0 0 20px #22d3ee33" }}
                className="w-full mt-1 py-2.5 rounded-lg font-mono font-bold text-sm tracking-widest uppercase text-white transition-all"
                style={{
                  background: "linear-gradient(135deg, #0891b2, #0e7490)",
                }}
              >
                {mode === "login" ? "Sign In" : "Create Account"}
              </motion.button>

              <p className="text-center text-xs text-gray-600 font-mono pt-0.5">
                {mode === "login" ? "No account?" : "Have an account?"}{" "}
                <button
                  type="button"
                  onClick={() => setMode(mode === "login" ? "signup" : "login")}
                  className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors"
                >
                  {mode === "login" ? "Sign Up" : "Sign In"}
                </button>
              </p>
            </motion.form>
          </AnimatePresence>
        </div>

        {/* footer */}
        <div className="px-6 py-3 border-t border-cyan-900/20 flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-mono text-gray-700">
            Secured connection
          </span>
        </div>
      </motion.div>
    </div>
  );
}
