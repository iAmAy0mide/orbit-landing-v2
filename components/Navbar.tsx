"use client";
import { motion } from "framer-motion";
import { Orbit } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md"
      style={{ background: "rgba(11,14,26,0.85)", borderBottom: "1px solid rgba(37,43,66,0.6)" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#7C3AED,#FF4D6D)" }}>
          <Orbit size={16} color="#fff" strokeWidth={2.5} />
        </div>
        <span className="font-bold text-lg tracking-tight" style={{ color: "#F5F5FF" }}>
          Orbit
        </span>
      </div>

      {/* Links */}
      <div className="hidden md:flex items-center gap-8">
        {["Features", "Pricing", "Testimonials"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium transition-colors duration-200"
            style={{ color: "#8891B0" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#F5F5FF")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#8891B0")}
          >
            {item}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#waitlist"
        className="text-sm font-bold px-4 py-2 rounded-lg transition-all duration-200 hover:brightness-110"
        style={{ background: "#BBEF5C", color: "#0B0E1A" }}
      >
        Get early access
      </a>
    </motion.nav>
  );
}
