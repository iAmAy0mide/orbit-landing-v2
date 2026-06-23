"use client";
import { motion } from "framer-motion";
import DashboardMockup from "./DashboardMockup";

const BADGES = ["Invoice tracking", "Client CRM", "Project timelines", "Proposals"];

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-6"
      style={{ background: "linear-gradient(160deg, #0B0E1A 60%, #12103A 100%)" }}
    >
      {/* Background glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full blur-3xl opacity-20"
          style={{ width: 600, height: 600, background: "#7C3AED", top: -100, left: -150 }}
        />
        <div
          className="absolute rounded-full blur-3xl opacity-15"
          style={{ width: 500, height: 500, background: "#FF4D6D", bottom: -80, right: -100 }}
        />
        <div
          className="absolute rounded-full blur-2xl opacity-10"
          style={{ width: 300, height: 300, background: "#BBEF5C", top: "40%", left: "55%" }}
        />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#8891B0 1px, transparent 1px), linear-gradient(90deg, #8891B0 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Badge row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-wrap items-center justify-center gap-2 mb-8"
      >
        <span
          className="text-xs font-bold px-3 py-1 rounded-full"
          style={{ background: "rgba(187,239,92,0.12)", color: "#BBEF5C", border: "1px solid rgba(187,239,92,0.25)" }}
        >
          🚀 Now in beta
        </span>
        {BADGES.map((b) => (
          <span
            key={b}
            className="text-xs px-3 py-1 rounded-full"
            style={{ background: "rgba(37,43,66,0.8)", color: "#8891B0", border: "1px solid #252B42" }}
          >
            {b}
          </span>
        ))}
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative text-center font-black leading-none tracking-tighter mb-6"
        style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", maxWidth: 900 }}
      >
        {/* <span style={{ color: "#F5F5FF" }}>The project hub for</span> */}
        <span style={{ color: "#F5F5FF" }}>Every client. Every invoice.</span>
        <br />
        <span
          style={{
            background: "linear-gradient(90deg, #7C3AED, #FF4D6D, #BBEF5C)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          One calm place.
        </span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative text-center mb-10"
        style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#8891B0", maxWidth: 560, lineHeight: 1.65 }}
      >
        Clients, projects, invoices — all in one place. Spend less time on admin
        and more time doing the work you actually love.
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative flex flex-wrap items-center justify-center gap-4 mb-16"
      >
        <a
          href="#waitlist"
          className="font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 hover:scale-105 hover:brightness-110"
          style={{ background: "#BBEF5C", color: "#0B0E1A", boxShadow: "0 0 40px rgba(187,239,92,0.3)" }}
        >
          Get free early access →
        </a>
        <a
          href="#features"
          className="font-medium px-8 py-4 rounded-xl text-base transition-all duration-200 hover:border-violet-400"
          style={{ background: "transparent", color: "#F5F5FF", border: "1px solid #252B42" }}
        >
          See how it works
        </a>
      </motion.div>

      {/* Dashboard mockup */}
      <motion.div
        initial={{ opacity: 0, y: 48, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full"
        style={{ maxWidth: 860, perspective: 1200 }}
      >
        {/* Glow under card */}
        <div
          className="absolute inset-x-8 bottom-0 h-20 rounded-full blur-2xl opacity-40"
          style={{ background: "linear-gradient(90deg,#7C3AED,#FF4D6D)" }}
        />
        <DashboardMockup />
      </motion.div>

      {/* Social proof strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="relative mt-12 flex flex-wrap items-center justify-center gap-6"
        style={{ color: "#8891B0", fontSize: 13 }}
      >
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {["#7C3AED","#FF4D6D","#BBEF5C","#9F67FF"].map((c, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: c, color: "#fff", border: "2px solid #0B0E1A" }}
              >
                {["A","M","J","K"][i]}
              </div>
            ))}
          </div>
          <span>Joined by <strong style={{ color: "#F5F5FF" }}>847 freelancers</strong> already</span>
        </div>
        <span style={{ color: "#252B42" }}>·</span>
        <span>⭐⭐⭐⭐⭐ <strong style={{ color: "#F5F5FF" }}>4.9</strong> from beta users</span>
        <span style={{ color: "#252B42" }}>·</span>
        <span>No credit card required</span>
      </motion.div>
    </section>
  );
}
