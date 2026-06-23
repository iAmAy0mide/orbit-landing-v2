"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || loading) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section
      id="waitlist"
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#0B0E1A" }}
    >
      {/* Gradient backdrop */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(124,58,237,0.35) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute rounded-full blur-3xl opacity-20"
        style={{ width: 400, height: 400, background: "#BBEF5C", bottom: -100, right: -100 }}
      />

      <div className="relative max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full mb-8"
            style={{ background: "rgba(187,239,92,0.12)", color: "#BBEF5C", border: "1px solid rgba(187,239,92,0.25)" }}
          >
            <Sparkles size={11} />
            Limited beta spots available
          </div>

          {/* Headline */}
          <h2
            className="font-black tracking-tighter mb-4"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", color: "#F5F5FF", lineHeight: 1.1 }}
          >
            Built for the freelancer,
            <br />
            <span
              style={{
                background: "linear-gradient(90deg,#BBEF5C,#7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              not the accountant you became.
            </span>
          </h2>

          <p
            className="mb-10"
            style={{ color: "#8891B0", fontSize: 17, lineHeight: 1.65 }}
          >
            Join 847 freelancers already using Orbit to reclaim their time.
            Free during beta. No credit card required.
          </p>

          {/* Form */}
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-200"
                  style={{
                    background: "#141828",
                    border: "1px solid #252B42",
                    color: "#F5F5FF",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
                  onBlur={(e) => (e.target.style.borderColor = "#252B42")}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 hover:brightness-110 hover:scale-[1.02] disabled:opacity-70 shrink-0"
                  style={{ background: "#BBEF5C", color: "#0B0E1A" }}
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-[#0B0E1A]/30 border-t-[#0B0E1A] rounded-full animate-spin" />
                  ) : (
                    <>
                      Get access <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="py-6 px-8 rounded-2xl max-w-md mx-auto"
                style={{ background: "rgba(187,239,92,0.1)", border: "1px solid rgba(187,239,92,0.3)" }}
              >
                <div className="text-3xl mb-3">🎉</div>
                <div className="font-bold text-lg mb-1" style={{ color: "#BBEF5C" }}>
                  You're on the list!
                </div>
                <div style={{ color: "#8891B0", fontSize: 14 }}>
                  We'll email you when your spot is ready. Sit back — it won't be long.
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trust nudges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8" style={{ color: "#8891B0", fontSize: 12 }}>
            <span>✓ Free during beta</span>
            <span>✓ No spam, ever</span>
            <span>✓ Cancel anytime</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
