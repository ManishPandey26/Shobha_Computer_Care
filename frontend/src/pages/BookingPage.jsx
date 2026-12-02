// src/pages/BookingPage.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=DM+Sans:wght@400;500;600&display=swap";

/* ── services list ────────────────────────────────────────────────────────── */
const SERVICES = [
  { value: "cctv", label: "CCTV Installation", emoji: "📷" },
  { value: "networking", label: "Networking Setup", emoji: "📡" },
  { value: "computer-setup", label: "Computer / PC Setup", emoji: "🖥️" },
  { value: "tv-installation", label: "TV Installation", emoji: "📺" },
  { value: "laptop-repair", label: "Laptop Repair", emoji: "💻" },
  { value: "data-recovery", label: "Data Recovery", emoji: "💾" },
  { value: "software-support", label: "Software / OS Support", emoji: "🛠️" },
  { value: "other", label: "Other", emoji: "💬" },
];

const TIME_SLOTS = [
  "09:00 AM – 11:00 AM",
  "11:00 AM – 01:00 PM",
  "01:00 PM – 03:00 PM",
  "03:00 PM – 05:00 PM",
  "05:00 PM – 07:00 PM",
];

/* ── Field wrapper ────────────────────────────────────────────────────────── */
function Field({ label, required, hint, error, children }) {
  return (
    <div className="space-y-1">
      <label className="block text-[11px] font-bold tracking-widest text-[#0f2850]/60 uppercase">
        {label}
        {required && <span className="text-amber-500 ml-0.5">*</span>}
        {hint && (
          <span className="ml-1 text-gray-400 font-normal normal-case tracking-normal">
            {hint}
          </span>
        )}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-[11px] text-red-500 font-medium flex items-center gap-1"
          >
            <span>⚠</span> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Step badge ───────────────────────────────────────────────────────────── */
function StepBadge({ n, active, done }) {
  return (
    <div
      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all duration-300
      ${
        done
          ? "bg-amber-500 border-amber-500 text-white"
          : active
            ? "bg-[#0f2850] border-[#0f2850] text-white"
            : "bg-white border-gray-200 text-gray-400"
      }`}
    >
      {done ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="w-3.5 h-3.5"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ) : (
        n
      )}
    </div>
  );
}

/* ── MAIN PAGE ────────────────────────────────────────────────────────────── */
export default function BookingPage() {
  const navigate = useNavigate();
  const { user } = useAuth(); // { email, name } from AuthContext after login

  // ── Login guard ──────────────────────────────────────────────────────────
  // ProtectedRoute already handles redirect, but double-check here too
  if (!user) {
    navigate("/auth", { state: { from: "/booking" }, replace: true });
    return null;
  }

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [booked, setBooked] = useState(false);

  // Pre-fill email and name from logged-in user automatically
  const [form, setForm] = useState({
    service: "",
    name: user?.name || "", // ← auto-filled from auth
    email: user?.email || "", // ← auto-filled from auth
    phone: "",
    date: "",
    timeSlot: "",
    address: "",
    notes: "",
  });

  // If user object updates (e.g. after refresh), sync the form
  useEffect(() => {
    setForm((f) => ({
      ...f,
      name: user?.name || f.name,
      email: user?.email || f.email,
    }));
  }, [user]);

  const inputBase =
    "w-full px-4 py-2.5 rounded-lg bg-white border border-gray-200 " +
    "text-gray-800 placeholder-gray-400 text-sm outline-none shadow-sm " +
    "focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all duration-200";

  const readonlyBase =
    "w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 " +
    "text-gray-500 text-sm outline-none cursor-not-allowed";

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function validateStep(s) {
    const e = {};
    if (s === 1) {
      if (!form.service) e.service = "Please select a service";
    }
    if (s === 2) {
      if (!form.name.trim()) e.name = "Name is required";
      if (!form.phone.trim()) e.phone = "Phone number is required";
      else if (form.phone.replace(/\D/g, "").length < 10)
        e.phone = "Enter a valid 10-digit number";
      if (!form.date) e.date = "Please pick a date";
      if (!form.timeSlot) e.timeSlot = "Please choose a time slot";
      if (!form.address.trim()) e.address = "Service address is required";
    }
    return e;
  }

  function next() {
    const errs = validateStep(step);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function back() {
    setStep((s) => s - 1);
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSubmit() {
    // TODO: POST to /api/bookings with form data + user._id from token
    console.log("Booking submitted:", { ...form, userEmail: user.email });
    setBooked(true);
  }

  const today = new Date().toISOString().split("T")[0];
  const selectedService = SERVICES.find((s) => s.value === form.service);

  /* ── SUCCESS SCREEN ─────────────────────────────────────────────────────── */
  if (booked) {
    return (
      <>
        <style>{`@import url('${FONT_URL}');`}</style>
        <div
          className="min-h-screen bg-gray-50 flex items-center justify-center p-4"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-2xl shadow-xl border border-gray-200 p-10 max-w-sm w-full text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
              className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22c55e"
                strokeWidth="2.5"
                className="w-8 h-8"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </motion.div>

            <h2
              className="text-2xl font-black text-[#0f2850] mb-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Booking Confirmed!
            </h2>
            <p className="text-gray-500 text-sm mb-1">
              Thanks, <strong className="text-gray-700">{form.name}</strong>.
            </p>
            <p className="text-gray-500 text-sm mb-6">
              Our team will contact you on{" "}
              <strong className="text-gray-700">{form.phone}</strong> to confirm
              your appointment.
            </p>

            {/* summary card */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-left space-y-2">
              <p className="text-xs font-bold text-amber-600 tracking-widest uppercase mb-1">
                Booking Summary
              </p>
              {[
                {
                  l: "Service",
                  v: `${selectedService?.emoji} ${selectedService?.label}`,
                },
                { l: "Date", v: form.date },
                { l: "Time", v: form.timeSlot },
                { l: "Address", v: form.address },
              ].map((r) => (
                <div key={r.l} className="flex gap-2">
                  <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest w-14 shrink-0 mt-0.5">
                    {r.l}
                  </span>
                  <span className="text-sm text-gray-700 font-medium">
                    {r.v}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <Link to="/" className="flex-1">
                <button className="w-full py-2.5 bg-[#0f2850] hover:bg-[#1a3f7a] text-white text-sm font-bold rounded-xl tracking-wide transition-colors">
                  Back to Home
                </button>
              </Link>
              <button
                onClick={() => {
                  setBooked(false);
                  setStep(1);
                  setForm((f) => ({
                    ...f,
                    service: "",
                    phone: "",
                    date: "",
                    timeSlot: "",
                    address: "",
                    notes: "",
                  }));
                }}
                className="flex-1 py-2.5 border border-gray-200 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-50 transition-colors"
              >
                New Booking
              </button>
            </div>
          </motion.div>
        </div>
      </>
    );
  }

  /* ── MAIN BOOKING FORM ──────────────────────────────────────────────────── */
  return (
    <>
      <style>{`@import url('${FONT_URL}');`}</style>

      <div
        className="min-h-screen bg-gray-50"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* top amber bar */}
        <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400" />

        {/* header */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#0f2850] flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.6"
                  className="w-4 h-4"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
              </div>
              <div>
                <p className="text-[9px] font-bold tracking-widest text-amber-500 uppercase">
                  Shobha Computer Care
                </p>
                <h1
                  className="text-sm font-black text-[#0f2850]"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  Book a Service
                </h1>
              </div>
            </div>

            {/* Logged-in user chip */}
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5">
              <div className="w-5 h-5 rounded-full bg-[#0f2850] flex items-center justify-center">
                <span className="text-white text-[9px] font-black">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-gray-600 max-w-[120px] truncate">
                {user?.email}
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-4 py-8">
          {/* Step indicator */}
          <div className="flex items-center gap-0 mb-8">
            {[
              { n: 1, label: "Service" },
              { n: 2, label: "Details" },
              { n: 3, label: "Confirm" },
            ].map((s, i, arr) => (
              <React.Fragment key={s.n}>
                <div className="flex flex-col items-center gap-1">
                  <StepBadge n={s.n} active={step === s.n} done={step > s.n} />
                  <span
                    className={`text-[10px] font-bold tracking-widest uppercase transition-colors
                    ${step >= s.n ? "text-[#0f2850]" : "text-gray-300"}`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < arr.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mb-4 mx-2 rounded transition-all duration-500
                    ${step > s.n ? "bg-amber-400" : "bg-gray-200"}`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
            <div className="px-8 py-7">
              <AnimatePresence mode="wait">
                {/* ── STEP 1: SERVICE SELECTION ── */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    <div>
                      <h2
                        className="text-2xl font-black text-[#0f2850] mb-1"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                      >
                        What service do you need?
                      </h2>
                      <p className="text-sm text-gray-400">
                        Hi{" "}
                        <strong className="text-gray-600">
                          {user?.name || "there"}
                        </strong>
                        ! Select a service to get started.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {SERVICES.map((svc) => (
                        <button
                          key={svc.value}
                          type="button"
                          onClick={() => {
                            setForm((f) => ({ ...f, service: svc.value }));
                            setErrors({});
                          }}
                          className={`text-left px-4 py-4 rounded-xl border-2 transition-all duration-150 group
                            ${
                              form.service === svc.value
                                ? "border-amber-400 bg-amber-50"
                                : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                            }`}
                        >
                          <span className="text-2xl block mb-1">
                            {svc.emoji}
                          </span>
                          <span
                            className={`text-xs font-bold leading-tight block
                            ${form.service === svc.value ? "text-amber-700" : "text-gray-700"}`}
                          >
                            {svc.label}
                          </span>
                        </button>
                      ))}
                    </div>

                    {errors.service && (
                      <p className="text-[11px] text-red-500 font-medium flex items-center gap-1">
                        <span>⚠</span> {errors.service}
                      </p>
                    )}
                  </motion.div>
                )}

                {/* ── STEP 2: DETAILS & SCHEDULE ── */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    <div>
                      <h2
                        className="text-2xl font-black text-[#0f2850] mb-1"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                      >
                        Your Details & Schedule
                      </h2>
                      <p className="text-sm text-gray-400">
                        Service:{" "}
                        <span className="font-semibold text-amber-600">
                          {selectedService?.emoji} {selectedService?.label}
                        </span>
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="col-span-2 sm:col-span-1">
                        <Field label="Your Name" required error={errors.name}>
                          <input
                            name="name"
                            type="text"
                            placeholder="Full name"
                            value={form.name}
                            onChange={handleChange}
                            className={`${inputBase} ${errors.name ? "border-red-400" : ""}`}
                          />
                        </Field>
                      </div>

                      {/* Phone */}
                      <div className="col-span-2 sm:col-span-1">
                        <Field
                          label="Phone Number"
                          required
                          error={errors.phone}
                        >
                          <input
                            name="phone"
                            type="tel"
                            inputMode="numeric"
                            placeholder="10-digit number"
                            value={form.phone}
                            onChange={(e) => {
                              const val = e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 15);
                              setForm((f) => ({ ...f, phone: val }));
                              if (errors.phone)
                                setErrors((prev) => ({
                                  ...prev,
                                  phone: undefined,
                                }));
                            }}
                            className={`${inputBase} ${errors.phone ? "border-red-400" : ""}`}
                          />
                        </Field>
                      </div>

                      {/* Email — auto-filled, read-only */}
                      <div className="col-span-2">
                        <Field
                          label="Email"
                          hint="(auto-filled from your account)"
                          error={errors.email}
                        >
                          <div className="relative">
                            <input
                              name="email"
                              type="email"
                              value={form.email}
                              readOnly
                              className={readonlyBase}
                            />
                            {/* lock icon to show it's auto-filled */}
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                className="w-3.5 h-3.5 text-gray-400"
                              >
                                <rect
                                  x="3"
                                  y="11"
                                  width="18"
                                  height="11"
                                  rx="2"
                                />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                              </svg>
                            </div>
                          </div>
                        </Field>
                      </div>

                      {/* Date */}
                      <div className="col-span-2 sm:col-span-1">
                        <Field
                          label="Preferred Date"
                          required
                          error={errors.date}
                        >
                          <input
                            name="date"
                            type="date"
                            min={today}
                            value={form.date}
                            onChange={handleChange}
                            className={`${inputBase} ${errors.date ? "border-red-400" : ""}`}
                          />
                        </Field>
                      </div>

                      {/* Time slot */}
                      <div className="col-span-2 sm:col-span-1">
                        <Field
                          label="Preferred Time"
                          required
                          error={errors.timeSlot}
                        >
                          <select
                            name="timeSlot"
                            value={form.timeSlot}
                            onChange={handleChange}
                            className={`${inputBase} ${errors.timeSlot ? "border-red-400" : ""}`}
                          >
                            <option value="">— Pick a slot —</option>
                            {TIME_SLOTS.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>

                      {/* Address */}
                      <div className="col-span-2">
                        <Field
                          label="Service Address"
                          required
                          error={errors.address}
                        >
                          <input
                            name="address"
                            type="text"
                            placeholder="Street, area, city"
                            value={form.address}
                            onChange={handleChange}
                            className={`${inputBase} ${errors.address ? "border-red-400" : ""}`}
                          />
                        </Field>
                      </div>

                      {/* Notes */}
                      <div className="col-span-2">
                        <Field label="Additional Notes" error={errors.notes}>
                          <textarea
                            name="notes"
                            rows={3}
                            placeholder="Describe the issue or any special instructions..."
                            value={form.notes}
                            onChange={handleChange}
                            className={`${inputBase} resize-none`}
                          />
                        </Field>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ── STEP 3: CONFIRM ── */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    <div>
                      <h2
                        className="text-2xl font-black text-[#0f2850] mb-1"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                      >
                        Confirm Your Booking
                      </h2>
                      <p className="text-sm text-gray-400">
                        Review everything before submitting.
                      </p>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-3">
                      {[
                        {
                          icon: selectedService?.emoji || "🔧",
                          label: "Service",
                          value: selectedService?.label,
                        },
                        { icon: "👤", label: "Name", value: form.name },
                        { icon: "📞", label: "Phone", value: form.phone },
                        { icon: "📧", label: "Email", value: form.email },
                        { icon: "📅", label: "Date", value: form.date },
                        { icon: "🕐", label: "Time", value: form.timeSlot },
                        { icon: "📍", label: "Address", value: form.address },
                        {
                          icon: "💬",
                          label: "Notes",
                          value: form.notes || "—",
                        },
                      ].map((row) => (
                        <div key={row.label} className="flex gap-3 items-start">
                          <span className="text-base w-5 shrink-0">
                            {row.icon}
                          </span>
                          <div>
                            <p className="text-[9px] font-bold tracking-widest uppercase text-gray-400">
                              {row.label}
                            </p>
                            <p className="text-sm text-gray-800 font-medium leading-snug">
                              {row.value}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                      <span className="text-amber-500 text-lg shrink-0">
                        ℹ️
                      </span>
                      <p className="text-xs text-amber-700 leading-relaxed">
                        Our team will call you on the number provided to confirm
                        your appointment. Service charges will be discussed
                        on-site after inspection.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Navigation buttons */}
            <div className="px-8 py-5 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  onClick={back}
                  className="px-5 py-2.5 border border-gray-200 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-100 transition-colors"
                >
                  ← Back
                </button>
              ) : (
                <Link to="/">
                  <button className="px-5 py-2.5 border border-gray-200 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-100 transition-colors">
                    Cancel
                  </button>
                </Link>
              )}

              {step < 3 ? (
                <motion.button
                  onClick={next}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-7 py-2.5 bg-[#0f2850] hover:bg-[#1a3f7a] text-white text-sm font-black rounded-xl tracking-wide transition-colors"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    letterSpacing: "0.08em",
                  }}
                >
                  Continue →
                </motion.button>
              ) : (
                <motion.button
                  onClick={handleSubmit}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 4px 20px rgba(245,158,11,0.4)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="px-7 py-2.5 bg-amber-500 hover:bg-amber-400 text-black text-sm font-black rounded-xl tracking-wide transition-colors"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    letterSpacing: "0.08em",
                  }}
                >
                  ✓ Confirm Booking
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
