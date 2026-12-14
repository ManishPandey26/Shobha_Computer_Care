import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaClock,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useGoogleLogin } from "@react-oauth/google";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";

export default function ContactPage() {
  const { addToast } = useToast();
  const { user, loginWithGoogle } = useAuth(); // ✅ Add this
  const [isGoogleLoggingIn, setIsGoogleLoggingIn] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // // ✅ Google Login handler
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

        // Send to backend
        await loginWithGoogle(token, userInfo);

        // Auto-fill form with Google data
        setFormData((prev) => ({
          ...prev,
          name: userInfo.name || "",
          email: userInfo.email || "",
        }));

        addToast({
          type: "success",
          text: "Logged in with Google! Email auto-filled.",
        });
      } catch (error) {
        console.error("Google login error:", error);
        addToast({
          type: "error",
          text: "Google login failed. Please try again.",
        });
      } finally {
        setIsGoogleLoggingIn(false);
      }
    },
    onError: () => {
      addToast({
        type: "error",
        text: "Google login failed. Please try again.",
      });
      setIsGoogleLoggingIn(false);
    },
  });

  // ✅ Validation functions
  const validateName = (name) => {
    if (!name || name.trim().length < 2) {
      return "Name must be at least 2 characters";
    }
    if (name.trim().length > 50) {
      return "Name cannot exceed 50 characters";
    }
    if (!/^[a-zA-Z\s\-\.]+$/.test(name.trim())) {
      return "Name can only contain letters, spaces, hyphens, and dots";
    }
    return "";
  };

  const validateEmail = (email) => {
    if (!email) {
      return "Email is required";
    }
    const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address (e.g., name@domain.com)";
    }
    if (email.length > 100) {
      return "Email cannot exceed 100 characters";
    }
    return "";
  };

  const validatePhone = (phone) => {
    if (!phone) return ""; // Phone is optional
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length !== 10) {
      return "Phone number must be exactly 10 digits";
    }
    if (
      !/^[9][8][0-9]{8}$/.test(phoneDigits) &&
      !/^[9][7][0-9]{8}$/.test(phoneDigits)
    ) {
      return "Please enter a valid Nepali phone number (98XXXXXXXX or 97XXXXXXXX)";
    }
    return "";
  };

  const validateSubject = (subject) => {
    if (!subject) return ""; // Subject is optional
    if (subject.length > 100) {
      return "Subject cannot exceed 100 characters";
    }
    if (subject.length < 3) {
      return "Subject must be at least 3 characters";
    }
    return "";
  };

  const validateMessage = (message) => {
    if (!message || message.trim().length < 10) {
      return "Message must be at least 10 characters";
    }
    if (message.trim().length > 1000) {
      return "Message cannot exceed 1000 characters";
    }
    return "";
  };

  // ✅ Validate all fields
  const validateForm = () => {
    const newErrors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      phone: validatePhone(formData.phone),
      subject: validateSubject(formData.subject),
      message: validateMessage(formData.message),
    };

    Object.keys(newErrors).forEach((key) => {
      if (!newErrors[key]) delete newErrors[key];
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Handle field blur (validate on exit)
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });

    let error = "";
    switch (name) {
      case "name":
        error = validateName(formData.name);
        break;
      case "email":
        error = validateEmail(formData.email);
        break;
      case "phone":
        error = validatePhone(formData.phone);
        break;
      case "subject":
        error = validateSubject(formData.subject);
        break;
      case "message":
        error = validateMessage(formData.message);
        break;
      default:
        break;
    }
    if (error) {
      setErrors({ ...errors, [name]: error });
    } else {
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "");
      setFormData((prev) => ({ ...prev, [name]: digitsOnly }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allTouched = {};
    Object.keys(formData).forEach((key) => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    if (!validateForm()) {
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField) {
        const field = document.querySelector(`[name="${firstErrorField}"]`);
        if (field) field.focus();
      }
      addToast({ type: "error", text: "Please fix the errors in the form" });
      return;
    }

    try {
      setSubmitting(true);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      addToast({
        type: "success",
        text: "Message sent successfully! We'll get back to you soon.",
      });
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setErrors({});
      setTouched({});

      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      addToast({
        type: "error",
        text: err.message || "Failed to send message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Helper function to check if field has error
  const hasError = (fieldName) => {
    return touched[fieldName] && errors[fieldName];
  };

  // ✅ Render error message
  const renderError = (fieldName) => {
    if (hasError(fieldName)) {
      return (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-red-500 mt-1 flex items-center gap-1"
        >
          <FaExclamationCircle size={12} />
          {errors[fieldName]}
        </motion.p>
      );
    }
    return null;
  };

  // ✅ Get input className with error state
  const getInputClassName = (fieldName) => {
    const baseClass =
      "w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-all text-gray-900 bg-white";
    if (hasError(fieldName)) {
      return `${baseClass} border-red-500 focus:border-red-500 focus:ring-red-100`;
    }
    return `${baseClass} border-gray-300 focus:border-green-500 focus:ring-green-100`;
  };

  // Contact information
  const contactInfo = [
    {
      icon: <MapPin size={20} className="text-green-600" />,
      title: "Visit Us",
      details: [
        "215, Vardhman Plaza, 1, D.D.A. Community Center J-Block, Rajouri Garden, New Delhi",
      ],
    },
    {
      icon: <Phone size={20} className="text-green-600" />,
      title: "Call Us",
      details: ["9810895389"],
    },
    {
      icon: <Mail size={20} className="text-green-600" />,
      title: "Email Us",
      details: ["info@shobhacomputercare.com"],
    },
    {
      icon: <Clock size={20} className="text-green-600" />,
      title: "Store Hours",
      details: ["Mon - Sat: 9:00 AM - 8:00 PM", "Sunday: Closed"],
    },
  ];

  // Social media links
  const socialLinks = [
    {
      icon: <FaWhatsapp size={20} />,
      url: "https://wa.me/9810895389",
      label: "WhatsApp",
      color: "hover:bg-green-600",
    },
    {
      icon: <FaFacebookF size={20} />,
      url: "https://www.facebook.com/shobhacomputercare",
      label: "Facebook",
      color: "hover:bg-blue-600",
    },
    {
      icon: <FaInstagram size={20} />,
      url: "https://www.instagram.com/shobhacomputercare/",
      label: "Instagram",
      color: "hover:bg-pink-600",
    },
    {
      icon: <FaTwitter size={20} />,
      url: "https://twitter.com/Shobha Computer Care",
      label: "Twitter",
      color: "hover:bg-blue-400",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Cards */}
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm">
                      {info.title}
                    </h3>
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-sm text-gray-600">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-800 text-sm mb-3">
                Connect With Us
              </h3>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className={`w-10 h-10 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center ${social.color} hover:text-white transition-all duration-300`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-5 text-white">
              <h3 className="font-bold text-lg mb-2">Quick Response</h3>
              <p className="text-sm text-green-100 mb-4">
                Get instant help via WhatsApp
              </p>
              <a
                href="https://wa.me/9810895389"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white text-green-600 hover:bg-green-50 px-4 py-2 rounded-lg font-semibold transition-all"
              >
                <FaWhatsapp size={18} /> Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl border border-gray-200 p-6 md:p-8"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Send us a Message
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                Fill in the form below and we'll get back to you within 24
                hours.
              </p>

              {/* ✅ Google Login Button */}
              <div className="mb-6">
                {!user ? (
                  <button
                    type="button"
                    onClick={() => googleLogin()}
                    disabled={isGoogleLoggingIn}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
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
                      {isGoogleLoggingIn
                        ? "Logging in..."
                        : "Sign in with Google"}
                    </span>
                  </button>
                ) : (
                  <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <img
                      src={
                        user.googlePhoto ||
                        `https://ui-avatars.com/api/?name=${user.name}&background=random`
                      }
                      alt={user.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">OR</span>
                </div>
              </div>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <FaCheckCircle className="text-green-600 text-xl" />
                  <div>
                    <p className="text-green-800 font-medium">
                      Message sent successfully!
                    </p>
                    <p className="text-green-600 text-sm">
                      We'll respond to you shortly.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Your full name"
                      className={getInputClassName("name")}
                      required
                      minLength="2"
                      maxLength="50"
                    />
                    {renderError("name")}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="your@email.com"
                      className={getInputClassName("email")}
                      required
                      maxLength="100"
                    />
                    {renderError("email")}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Phone Number{" "}
                      <span className="text-gray-400 text-xs">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="98XXXXXXXX"
                      className={getInputClassName("phone")}
                      maxLength="10"
                    />
                    {renderError("phone")}
                    <p className="text-xs text-gray-400 mt-1">
                      Enter 10-digit Nepali phone number
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Subject{" "}
                      <span className="text-gray-400 text-xs">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="What's this about?"
                      className={getInputClassName("subject")}
                      maxLength="100"
                    />
                    {renderError("subject")}
                    <p className="text-xs text-gray-400 mt-1">
                      {formData.subject
                        ? `${formData.subject.length}/100 characters`
                        : "Max 100 characters"}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows="5"
                    placeholder="Write your message here..."
                    className={getInputClassName("message")}
                    required
                    minLength="10"
                    maxLength="1000"
                  />
                  {renderError("message")}
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-xs text-gray-400">
                      {formData.message
                        ? `${formData.message.length}/1000 characters`
                        : "Min 10 characters"}
                    </p>
                    {formData.message && formData.message.length > 800 && (
                      <p
                        className={`text-xs ${formData.message.length > 950 ? "text-red-500" : "text-yellow-500"}`}
                      >
                        {formData.message.length > 950
                          ? "⚠️ Approaching limit"
                          : "✏️ Almost there"}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-600/25"
                >
                  {submitting ? (
                    <>
                      <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} /> Send Message
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center mt-2">
                  We respect your privacy. Your information will not be shared
                  with third parties.
                </p>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            Find Us
          </h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="relative h-[300px] md:h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3537.213456789!2d83.456789!3d27.678901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3996878b2f4d7b6d%3A0x1a2b3c4d5e6f7g8h!2sJanakinagar%2C%20Tilottama%20Municipality!5e0!3m2!1sen!2snp!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shobha Computer Care Location - Janakinagar, Tilottama-03"
                className="absolute inset-0 w-full h-full"
              ></iframe>
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="flex items-center gap-2 text-sm text-gray-800">
                  <MapPin size={16} className="text-green-600" />
                  <span className="font-medium">
                    Janakinagar Chowk, Tilottama-03
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
