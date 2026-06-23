"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Solo",
    price: 0,
    period: "Forever free",
    desc: "Everything you need to get started.",
    color: "#8891B0",
    features: [
      "Up to 3 active clients",
      "5 invoices/month",
      "Basic time tracking",
      "Proposal templates",
      "Email support",
    ],
    cta: "Start free",
    ctaStyle: {
      background: "transparent",
      color: "#F5F5FF",
      border: "1px solid #252B42",
    },
    featured: false,
  },
  {
    name: "Orbit Pro",
    price: 12,
    period: "per month",
    desc: "For freelancers ready to scale.",
    color: "#BBEF5C",
    features: [
      "Unlimited clients",
      "Unlimited invoices",
      "Advanced time tracking",
      "E-signature contracts",
      "Revenue analytics",
      "Auto payment reminders",
      "Priority support",
    ],
    cta: "Get early access",
    ctaStyle: {
      background: "#BBEF5C",
      color: "#0B0E1A",
    },
    featured: true,
  },
  {
    name: "Studio",
    price: 29,
    period: "per month",
    desc: "For agencies and small teams.",
    color: "#9F67FF",
    features: [
      "Everything in Pro",
      "Up to 5 team members",
      "Client portal",
      "Custom branding",
      "API access",
      "Dedicated account manager",
    ],
    cta: "Contact us",
    ctaStyle: {
      background: "transparent",
      color: "#9F67FF",
      border: "1px solid rgba(159,103,255,0.4)",
    },
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6" style={{ background: "#0B0E1A" }}>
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
            style={{ background: "rgba(187,239,92,0.12)", color: "#BBEF5C", border: "1px solid rgba(187,239,92,0.25)" }}
          >
            Simple pricing
          </div>
          <h2
            className="font-black tracking-tighter mb-4"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", color: "#F5F5FF", lineHeight: 1.1 }}
          >
            Pricing that makes{" "}
            <span style={{ color: "#BBEF5C" }}>sense.</span>
          </h2>
          <p style={{ color: "#8891B0", fontSize: 17, maxWidth: 400, margin: "0 auto" }}>
            Start free. Upgrade when Orbit has paid for itself ten times over.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map(({ name, price, period, desc, color, features, cta, ctaStyle, featured }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl p-6 flex flex-col gap-5 relative"
              style={{
                background: featured ? "linear-gradient(160deg,#1A1235,#141828)" : "#141828",
                border: featured ? `1px solid ${color}55` : "1px solid #252B42",
                boxShadow: featured ? `0 0 60px ${color}18` : "none",
              }}
            >
              {featured && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1 rounded-full"
                  style={{ background: "#BBEF5C", color: "#0B0E1A" }}
                >
                  Most popular
                </div>
              )}

              {/* Plan name & price */}
              <div>
                <div className="font-bold text-sm mb-3" style={{ color }}>
                  {name}
                </div>
                <div className="flex items-end gap-1 mb-1">
                  <span className="font-black" style={{ fontSize: 40, color: "#F5F5FF", lineHeight: 1 }}>
                    {price === 0 ? "Free" : `$${price}`}
                  </span>
                  {price > 0 && (
                    <span className="mb-2" style={{ color: "#8891B0", fontSize: 13 }}>
                      /{period}
                    </span>
                  )}
                </div>
                <p style={{ color: "#8891B0", fontSize: 13 }}>{desc}</p>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-2.5">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5" style={{ fontSize: 14 }}>
                    <Check size={15} color={color} strokeWidth={2.5} className="mt-0.5 shrink-0" />
                    <span style={{ color: "#C4CADA" }}>{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#waitlist"
                className="mt-auto text-center font-bold py-3 rounded-xl text-sm transition-all duration-200 hover:brightness-110 hover:scale-[1.02]"
                style={ctaStyle}
              >
                {cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-8"
          style={{ color: "#8891B0", fontSize: 13 }}
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  );
}
