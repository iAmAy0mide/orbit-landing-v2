"use client";
import { Orbit } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="py-12 px-6"
      style={{ background: "#080A14", borderTop: "1px solid #252B42" }}
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#7C3AED,#FF4D6D)" }}
          >
            <Orbit size={14} color="#fff" strokeWidth={2.5} />
          </div>
          <span className="font-bold" style={{ color: "#F5F5FF" }}>Orbit</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6" style={{ color: "#8891B0", fontSize: 13 }}>
          {["Privacy", "Terms", "Twitter", "Contact"].map((l) => (
            <a
              key={l}
              href="#"
              style={{ color: "#8891B0" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#F5F5FF")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8891B0")}
              className="transition-colors duration-200"
            >
              {l}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div style={{ color: "#8891B0", fontSize: 12 }}>
          © {new Date().getFullYear()} Orbit. Built for freelancers, by a freelancer.
        </div>
      </div>
    </footer>
  );
}
