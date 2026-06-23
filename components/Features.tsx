"use client";
import { motion } from "framer-motion";
import {
  FileText,
  Users,
  BarChart3,
  Clock,
  Send,
  Shield,
} from "lucide-react";

const FEATURES = [
  {
    icon: Users,
    title: "Client CRM",
    desc: "Keep every client's contacts, briefs, contracts, and history in one tidy place. No more digging through email threads.",
    color: "#7C3AED",
    bg: "rgba(124,58,237,0.1)",
    span: "md:col-span-2",
    large: true,
  },
  {
    icon: FileText,
    title: "Smart Invoicing",
    desc: "Create and send professional invoices in seconds. Automatic reminders chase late payments so you don't have to.",
    color: "#FF4D6D",
    bg: "rgba(255,77,109,0.1)",
    span: "",
    large: false,
  },
  {
    icon: Clock,
    title: "Time Tracking",
    desc: "One-click timers that attach to projects automatically. Finally bill every hour you actually worked.",
    color: "#BBEF5C",
    bg: "rgba(187,239,92,0.1)",
    span: "",
    large: false,
  },
  {
    icon: Send,
    title: "Proposal Builder",
    desc: "Reusable templates with your branding. Send polished proposals that clients can sign online.",
    color: "#9F67FF",
    bg: "rgba(159,103,255,0.1)",
    span: "",
    large: false,
  },
  {
    icon: BarChart3,
    title: "Earnings Dashboard",
    desc: "See your revenue, outstanding invoices, and month-over-month growth at a glance.",
    color: "#BBEF5C",
    bg: "rgba(187,239,92,0.1)",
    span: "md:col-span-2",
    large: true,
  },
  {
    icon: Shield,
    title: "Contract Storage",
    desc: "Store signed contracts with version history. Everything is in one place when you need it.",
    color: "#FF4D6D",
    bg: "rgba(255,77,109,0.1)",
    span: "",
    large: false,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6" style={{ background: "#0D1020" }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div
            className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-6"
            style={{ background: "rgba(124,58,237,0.12)", color: "#9F67FF", border: "1px solid rgba(124,58,237,0.25)" }}
          >
            Everything you need
          </div>
          <h2
            className="font-black tracking-tighter mb-4"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", color: "#F5F5FF", lineHeight: 1.1 }}
          >
            One tool.
            <br />
            <span
              style={{
                background: "linear-gradient(90deg,#7C3AED,#9F67FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Zero chaos.
            </span>
          </h2>
          <p style={{ color: "#8891B0", fontSize: 17, maxWidth: 460, margin: "0 auto", lineHeight: 1.6 }}>
            Replace five different apps with one workspace built specifically for how freelancers actually work.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc, color, bg, span, large }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`rounded-2xl p-6 flex flex-col gap-4 ${span}`}
              style={{
                background: "#141828",
                border: "1px solid #252B42",
                cursor: "default",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: bg }}
              >
                <Icon size={20} color={color} strokeWidth={2} />
              </div>
              <div>
                <h3
                  className="font-bold mb-2"
                  style={{ fontSize: large ? 20 : 17, color: "#F5F5FF" }}
                >
                  {title}
                </h3>
                <p style={{ color: "#8891B0", fontSize: 14, lineHeight: 1.65 }}>{desc}</p>
              </div>

              {/* Decorative accent bar */}
              <div
                className="h-0.5 w-12 rounded-full mt-auto"
                style={{ background: color, opacity: 0.5 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
