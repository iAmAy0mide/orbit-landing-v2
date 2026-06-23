"use client";
import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote: "I used to spend almost a full day each month just on invoicing and chasing payments. Orbit got that down to about 20 minutes. That's a day of my life back every single month.",
    name: "Aisha Nwosu",
    role: "Brand Designer",
    location: "Lagos",
    avatar: "#7C3AED",
    initials: "AN",
    stars: 5,
  },
  {
    quote: "The client CRM alone is worth it. I can see every conversation, deliverable, and invoice for each client in one place. My onboarding calls now take half the time.",
    name: "Marcus Fleury",
    role: "Copywriter",
    location: "Paris",
    avatar: "#FF4D6D",
    initials: "MF",
    stars: 5,
  },
  {
    quote: "I switched from a messy combo of Notion + Wave + Google Sheets. Orbit replaced all three. I genuinely look forward to doing my admin now — never thought I'd say that.",
    name: "Priya Ramesh",
    role: "UX Consultant",
    location: "Bangalore",
    avatar: "#BBEF5C",
    initials: "PR",
    stars: 5,
    avatarText: "#0B0E1A",
  },
  {
    quote: "The proposal builder is a game changer. I went from losing deals because my quotes looked messy, to clients commenting on how professional everything looked.",
    name: "Jake Osei",
    role: "Motion Designer",
    location: "Accra",
    avatar: "#9F67FF",
    initials: "JO",
    stars: 5,
  },
  {
    quote: "Revenue dashboard showed me I was undercharging three of my biggest clients. Raised my rates, didn't lose a single one. Orbit basically gave me a $2k/month raise.",
    name: "Sofia Kovalenko",
    role: "Dev Contractor",
    location: "Kyiv",
    avatar: "#FF4D6D",
    initials: "SK",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 overflow-hidden" style={{ background: "#0D1020" }}>
      <div className="max-w-6xl mx-auto">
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
            style={{ background: "rgba(255,77,109,0.12)", color: "#FF4D6D", border: "1px solid rgba(255,77,109,0.25)" }}
          >
            Real results
          </div>
          <h2
            className="font-black tracking-tighter mb-4"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", color: "#F5F5FF", lineHeight: 1.1 }}
          >
            Freelancers who made{" "}
            <span style={{ color: "#FF4D6D" }}>the switch.</span>
          </h2>
          <p style={{ color: "#8891B0", fontSize: 17, maxWidth: 400, margin: "0 auto" }}>
            847 beta users. Real results. Zero marketing fluff.
          </p>
        </motion.div>

        {/* Masonry-ish grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {TESTIMONIALS.map(({ quote, name, role, location, avatar, initials, stars, avatarText }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="break-inside-avoid rounded-2xl p-6 flex flex-col gap-4"
              style={{ background: "#141828", border: "1px solid #252B42" }}
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: stars }).map((_, si) => (
                  <span key={si} style={{ color: "#BBEF5C", fontSize: 13 }}>★</span>
                ))}
              </div>

              {/* Quote */}
              <p style={{ color: "#C4CADA", fontSize: 14, lineHeight: 1.7 }}>
                "{quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "#252B42" }}>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  style={{ background: avatar, color: avatarText || "#fff" }}
                >
                  {initials}
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "#F5F5FF" }}>{name}</div>
                  <div style={{ color: "#8891B0", fontSize: 12 }}>{role} · {location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
