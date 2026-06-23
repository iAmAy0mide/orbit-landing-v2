"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const PAINS = [
  {
    emoji: "📧",
    text: "Chasing invoices via WhatsApp at 11pm",
    color: "#FF4D6D",
  },
  {
    emoji: "🗂️",
    text: "Client files scattered across 6 different apps",
    color: "#7C3AED",
  },
  {
    emoji: "😤",
    text: "Forgetting to log hours until the project's done",
    color: "#FF4D6D",
  },
  {
    emoji: "📊",
    text: "No idea what you actually earned last month",
    color: "#7C3AED",
  },
  {
    emoji: "🔁",
    text: "Re-writing the same proposal template for the 12th time",
    color: "#FF4D6D",
  },
  {
    emoji: "😰",
    text: "Tax season panic because your records are a mess",
    color: "#7C3AED",
  },
];

function PainCard({ emoji, text, color, index }: { emoji: string; text: string; color: string; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="flex items-start gap-3 p-4 rounded-xl"
      style={{ background: "#141828", border: "1px solid #252B42" }}
    >
      <span className="text-2xl leading-none mt-0.5">{emoji}</span>
      <span style={{ color: "#8891B0", fontSize: 15, lineHeight: 1.5 }}>{text}</span>
    </motion.div>
  );
}

export default function Problem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="problem" className="py-24 px-6" style={{ background: "#0B0E1A" }}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* <div
            className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-6"
            style={{ background: "rgba(255,77,109,0.12)", color: "#FF4D6D", border: "1px solid rgba(255,77,109,0.25)" }}
          >
            Sound familiar?
          </div> */}
          <h2
            className="font-black tracking-tighter mb-4"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", color: "#F5F5FF", lineHeight: 1.1 }}
          >
            Running your business shouldn't feel like 
            <br />
            <span style={{ color: "#FF4D6D" }}>a second job.</span>
          </h2>
          <p style={{ color: "#8891B0", fontSize: 17, maxWidth: 480, margin: "0 auto", lineHeight: 1.6 }}>
            You started freelancing for freedom. Not to spend Sunday evenings
            wrangling spreadsheets and chasing overdue payments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PAINS.map((pain, i) => (
            <PainCard key={i} {...pain} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="font-bold text-xl" style={{ color: "#F5F5FF" }}>
            There's a better way. <span style={{ color: "#BBEF5C" }}>Meet Orbit.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
