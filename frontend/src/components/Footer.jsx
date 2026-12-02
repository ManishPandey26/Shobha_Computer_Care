// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   FaWhatsapp,
//   FaFacebookF,
//   FaInstagram,
//   FaTwitter,
//   FaHeart,
// } from "react-icons/fa";
// import { Mail, Phone, MapPin } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="bg-white border-t border-gray-200">
//       {/* MAIN FOOTER */}
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//           {/* BRAND SECTION */}
//           <div>
//             <div className="flex items-center gap-2 mb-3">
//               <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-green-600 to-green-500 flex items-center justify-center shadow-md">
//                 <span className="text-white font-bold text-xl">ITH</span>
//               </div>
//               <div>
//                 <h2 className="text-xl font-black text-gray-900 tracking-tight">
//                   Infratech<span className="text-green-600">Hub</span>
//                 </h2>
//                 <p className="text-[10px] text-gray-500 -mt-1">
//                   IT Products & Services
//                 </p>
//               </div>
//             </div>
//             <p className="text-xs text-gray-600 mb-3 leading-relaxed">
//               Your trusted store for laptops, components, gaming gear & IT
//               solutions.
//             </p>
//             <div className="space-y-2 text-xs">
//               <div className="flex items-center gap-2 text-gray-600">
//                 <Phone size={13} className="text-green-600" />
//                 <span>9800000000</span>
//               </div>
//               <div className="flex items-center gap-2 text-gray-600">
//                 <MapPin size={13} className="text-green-600" />
//                 <span>Janakinagar Chowk, Tilottama-03</span>
//               </div>
//               <a
//                 href="https://wa.me/9800000000"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors font-medium"
//               >
//                 <FaWhatsapp size={13} /> WhatsApp Us
//               </a>
//             </div>
//           </div>

//           {/* QUICK LINKS */}
//           <div>
//             <h3 className="text-gray-900 font-bold text-sm mb-3 relative inline-block">
//               Quick Links
//               <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-green-600 rounded-full"></span>
//             </h3>
//             <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
//               <Link
//                 to="/"
//                 className="text-gray-600 hover:text-green-600 transition-colors"
//               >
//                 Home
//               </Link>
//               <Link
//                 to="/components"
//                 className="text-gray-600 hover:text-green-600 transition-colors"
//               >
//                 Components
//               </Link>
//               <Link
//                 to="/gaming"
//                 className="text-gray-600 hover:text-green-600 transition-colors"
//               >
//                 Gaming
//               </Link>
//               <Link
//                 to="/service"
//                 className="text-gray-600 hover:text-green-600 transition-colors"
//               >
//                 Services
//               </Link>
//             </div>
//           </div>

//           {/* SERVICES */}
//           <div>
//             <h3 className="text-gray-900 font-bold text-sm mb-3 relative inline-block">
//               Services
//               <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-green-600 rounded-full"></span>
//             </h3>
//             <div className="space-y-2 text-xs">
//               <Link
//                 to="/laptops"
//                 className="block text-gray-600 hover:text-green-600 transition-colors"
//               >
//                 Laptops
//               </Link>
//               <Link
//                 to="/accessories"
//                 className="block text-gray-600 hover:text-green-600 transition-colors"
//               >
//                 Accessories
//               </Link>
//               <Link
//                 to="/apple"
//                 className="block text-gray-600 hover:text-green-600 transition-colors"
//               >
//                 Apple Devices
//               </Link>
//               <Link
//                 to="/about"
//                 className="block text-gray-600 hover:text-green-600 transition-colors"
//               >
//                 About Us
//               </Link>
//             </div>
//           </div>

//           {/* CONNECT & NEWSLETTER */}
//           <div>
//             <h3 className="text-gray-900 font-bold text-sm mb-3 relative inline-block">
//               Connect With Us
//               <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-green-600 rounded-full"></span>
//             </h3>

//             {/* Social Icons */}
//             <div className="flex gap-2 mb-3">
//               <a
//                 href="#"
//                 className="w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-300"
//               >
//                 <FaFacebookF size={14} />
//               </a>
//               <a
//                 href="#"
//                 className="w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-300"
//               >
//                 <FaInstagram size={14} />
//               </a>
//               <a
//                 href="#"
//                 className="w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-300"
//               >
//                 <FaTwitter size={14} />
//               </a>
//               <a
//                 href="#"
//                 className="w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-300"
//               >
//                 <FaWhatsapp size={14} />
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* BOTTOM BAR - Green Theme */}
//       <div className="border-t border-gray-200 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 py-3">
//           <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-[11px] text-gray-500">
//             <div className="flex items-center gap-1">
//               <span>© {new Date().getFullYear()} InfratechHub.</span>
//               <span>All rights reserved.</span>
//               <FaHeart size={10} className="text-green-600 ml-1" />
//             </div>
//             <div className="flex gap-5">
//               <Link
//                 to="/privacy"
//                 className="hover:text-green-600 transition-colors"
//               >
//                 Privacy
//               </Link>
//               <Link
//                 to="/terms"
//                 className="hover:text-green-600 transition-colors"
//               >
//                 Terms
//               </Link>
//               <span className="flex items-center gap-1">
//                 <span className="text-green-600">✓</span> Secure Payments
//               </span>
//               <span className="flex items-center gap-1">
//                 <span className="text-green-600">✓</span> Fast Delivery
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaHeart,
} from "react-icons/fa";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  // ✅ Quick Links - Main navigation categories
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Computers", path: "/products?category=Computers" },
    { name: "Laptops", path: "/products?category=Laptops" },
    { name: "Components", path: "/products?category=Components" },
    { name: "Accessories", path: "/products?category=Accessories" },
    { name: "Gaming", path: "/products?category=Gaming" },
    { name: "Apple Devices", path: "/products?category=Apple%20Devices" },
    { name: "New Arrivals", path: "/products?category=New%20Arrivals" },
  ];

  // ✅ Services - Your service categories
  const services = [
    { name: "Laptop Repair", path: "/services?category=Laptop%20Repair" },
    {
      name: "CCTV Installation",
      path: "/services?category=CCTV%20Installation",
    },
    { name: "Printer Service", path: "/services?category=Printer%20Service" },
    { name: "TV Wall Mount", path: "/services?category=TV%20Wall%20Mount" },
    { name: "Networking", path: "/services?category=Networking" },
    { name: "PC Setup", path: "/services?category=PC%20Setup" },
    { name: "Data Recovery", path: "/services?category=Data%20Recovery" },
    { name: "All Services", path: "/services" },
  ];

  // ✅ Social Media Links
  const socialLinks = [
    { icon: <FaFacebookF size={14} />, url: "#", label: "Facebook" },
    { icon: <FaInstagram size={14} />, url: "#", label: "Instagram" },
    { icon: <FaTwitter size={14} />, url: "#", label: "Twitter" },
    {
      icon: <FaWhatsapp size={14} />,
      url: "https://wa.me/9864400400",
      label: "WhatsApp",
    },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* BRAND SECTION */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-green-600 to-green-500 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl">ITH</span>
              </div>
              <div>
                <h2 className="text-xl font-black text-gray-900 tracking-tight">
                  Infratech<span className="text-green-600">Hub</span>
                </h2>
                <p className="text-[10px] text-gray-500 -mt-1">
                  IT Products & Services
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-600 mb-3 leading-relaxed">
              Your trusted store for laptops, components, gaming gear & IT
              solutions. Located in Butwal, Nepal.
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-gray-600">
                <Phone size={13} className="text-green-600" />
                <span>9869670867</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin size={13} className="text-green-600" />
                <span>Janakinagar Chowk, Tilottama-03, Nepal</span>
              </div>
              <a
                href="https://wa.me/9869670867"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors font-medium"
              >
                <FaWhatsapp size={13} /> WhatsApp Us
              </a>
            </div>
          </div>

          {/* QUICK LINKS - Categories */}
          <div>
            <h3 className="text-gray-900 font-bold text-sm mb-3 relative inline-block">
              Quick Links
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-green-600 rounded-full"></span>
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-gray-600 hover:text-green-600 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-gray-900 font-bold text-sm mb-3 relative inline-block">
              Services
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-green-600 rounded-full"></span>
            </h3>
            <div className="space-y-2 text-xs">
              {services.map((service) => (
                <Link
                  key={service.path}
                  to={service.path}
                  className="block text-gray-600 hover:text-green-600 transition-colors"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          {/* CONNECT & NEWSLETTER */}
          <div>
            <h3 className="text-gray-900 font-bold text-sm mb-3 relative inline-block">
              Connect With Us
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-green-600 rounded-full"></span>
            </h3>

            {/* Social Icons */}
            <div className="flex gap-2 mb-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Contact Email */}
            <div className="mt-3">
              <a
                href="mailto:info@infratechhub.com"
                className="flex items-center gap-2 text-xs text-gray-600 hover:text-green-600 transition-colors"
              >
                <Mail size={13} className="text-green-600" />
                <span>info@infratechhub.com</span>
              </a>
            </div>

            {/* Opening Hours */}
            <div className="mt-2 text-xs text-gray-500">
              <p className="font-medium text-gray-600">Store Hours:</p>
              <p>Sunday - Friday: 9:00 AM - 7:00 PM</p>
              <p className="mt-1 font-medium">Saturday: Closed </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR - Green Theme */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-[11px] text-gray-500">
            <div className="flex items-center gap-1">
              <span>© {new Date().getFullYear()} InfratechHub.</span>
              <span>All rights reserved.</span>
              <FaHeart size={10} className="text-green-600 ml-1" />
            </div>
            <div className="flex gap-5 flex-wrap justify-center">
              <Link
                to="/privacy"
                className="hover:text-green-600 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="hover:text-green-600 transition-colors"
              >
                Terms & Conditions
              </Link>
              <Link
                to="/contact"
                className="hover:text-green-600 transition-colors"
              >
                Contact Us
              </Link>
              <span className="flex items-center gap-1">
                <span className="text-green-600">✓</span> Secure Payments
              </span>
              <span className="flex items-center gap-1">
                <span className="text-green-600">✓</span> Fast Delivery
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
