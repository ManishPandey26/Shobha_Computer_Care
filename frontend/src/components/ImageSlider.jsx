// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const slides = [
//   {
//     img: "/images/h-1.png",
//     title: "Maximize Performance",
//     desc: "Best laptops with top service support",
//   },
//   {
//     img: "/images/h-2.png",
//     title: "Stay Secure 24/7",
//     desc: "Advanced CCTV installation services",
//   },
//   {
//     img: "/images/h-3.png",
//     title: "High-Speed Networking",
//     desc: "Reliable and fast connectivity solutions",
//   },
// ];

// export default function ImageSlider() {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % slides.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   const next = () => setIndex((index + 1) % slides.length);
//   const prev = () => setIndex((index - 1 + slides.length) % slides.length);

//   return (
//     <div className="w-full h-[85vh] relative overflow-hidden">
//       {/* IMAGE */}
//       <AnimatePresence mode="wait">
//         <motion.img
//           key={index}
//           src={slides[index].img}
//           className="absolute w-full h-full object-cover"
//           initial={{ opacity: 0, scale: 1.05 }}
//           animate={{ opacity: 1, scale: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 1 }}
//         />
//       </AnimatePresence>

//       {/* OVERLAY */}
//       <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

//       {/* TEXT */}
//       <div className="absolute left-10 md:left-20 top-1/2 -translate-y-1/2 max-w-xl z-10">
//         <h1 className="text-5xl md:text-6xl font-bold leading-tight">
//           {slides[index].title}
//         </h1>
//         <p className="mt-4 text-slate-300 text-lg">{slides[index].desc}</p>

//         <div className="mt-6 flex gap-4">
//           <button className="bg-cyan-500 px-6 py-3 rounded-xl hover:bg-cyan-600">
//             Shop Now
//           </button>
//           <button className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black">
//             Explore
//           </button>
//         </div>
//       </div>

//       {/* ARROWS */}
//       <button
//         onClick={prev}
//         className="absolute left-5 top-1/2 -translate-y-1/2 text-3xl bg-black/40 px-3 py-1 rounded-full"
//       >
//         ←
//       </button>

//       <button
//         onClick={next}
//         className="absolute right-5 top-1/2 -translate-y-1/2 text-3xl bg-black/40 px-3 py-1 rounded-full"
//       >
//         →
//       </button>

//       {/* DOTS */}
//       <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
//         {slides.map((_, i) => (
//           <div
//             key={i}
//             onClick={() => setIndex(i)}
//             className={`w-3 h-3 rounded-full cursor-pointer ${
//               i === index ? "bg-cyan-500" : "bg-white/50"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }
