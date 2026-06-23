"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  FileText,
  Users,
  DollarSign,
  CheckCircle2,
  Clock,
  Bell,
  TrendingUp,
  Circle,
} from "lucide-react";

const TASKS = [
  { label: "Finalize homepage copy", client: "Vanta AI", done: true, color: "#7C3AED" },
  { label: "Send invoice #0042", client: "Flowstate", done: true, color: "#FF4D6D" },
  { label: "Deliver brand assets", client: "Nudge", done: false, color: "#BBEF5C" },
  { label: "Review contract draft", client: "Heron Bio", done: false, color: "#9F67FF" },
];

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "Clients", active: false },
  { icon: FileText, label: "Invoices", active: false },
  { icon: DollarSign, label: "Earnings", active: false },
];

export default function DashboardMockup() {
  const [revenue, setRevenue] = useState(11240);
  const [showNotif, setShowNotif] = useState(false);
  const [checkedTask, setCheckedTask] = useState<number | null>(null);

  // Revenue ticker
  useEffect(() => {
    const iv = setInterval(() => {
      setRevenue((v) => v + Math.floor(Math.random() * 80 + 20));
    }, 1800);
    return () => clearInterval(iv);
  }, []);

  // Notification pulse
  useEffect(() => {
    const iv = setInterval(() => {
      setShowNotif(true);
      setTimeout(() => setShowNotif(false), 2800);
    }, 5000);
    return () => clearInterval(iv);
  }, []);

  // Task check animation
  useEffect(() => {
    let idx = 2;
    const iv = setInterval(() => {
      setCheckedTask(idx);
      setTimeout(() => setCheckedTask(null), 1200);
      idx = idx === 2 ? 3 : 2;
    }, 3500);
    return () => clearInterval(iv);
  }, []);

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden"
      style={{
        background: "#141828",
        border: "1px solid #252B42",
        boxShadow: "0 40px 120px rgba(124,58,237,0.25), 0 0 0 1px rgba(124,58,237,0.1)",
        fontFamily: "var(--font-sans, system-ui, sans-serif)",
      }}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3" style={{ background: "#0B0E1A", borderBottom: "1px solid #252B42" }}>
        <div className="w-3 h-3 rounded-full" style={{ background: "#FF4D6D" }} />
        <div className="w-3 h-3 rounded-full" style={{ background: "#BBEF5C" }} />
        <div className="w-3 h-3 rounded-full" style={{ background: "#7C3AED" }} />
        <div className="flex-1 mx-4 h-5 rounded-md flex items-center px-3" style={{ background: "#1A1F35", fontSize: 11, color: "#8891B0" }}>
          app.orbit.so/dashboard
        </div>
        {/* Notification bell */}
        <div className="relative">
          <Bell size={14} color="#8891B0" />
          <AnimatePresence>
            {showNotif && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
                style={{ background: "#FF4D6D" }}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex" style={{ minHeight: 320 }}>
        {/* Sidebar */}
        <div className="flex flex-col gap-1 py-4 px-2" style={{ width: 140, background: "#0F1220", borderRight: "1px solid #252B42" }}>
          {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-3 py-2 rounded-lg"
              style={{
                background: active ? "rgba(124,58,237,0.18)" : "transparent",
                color: active ? "#9F67FF" : "#8891B0",
                fontSize: 12,
                fontWeight: active ? 600 : 400,
              }}
            >
              <Icon size={14} />
              {label}
            </div>
          ))}

          <div className="mt-auto pt-4 px-3">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "linear-gradient(135deg,#7C3AED,#FF4D6D)", color: "#fff" }}>
              A
            </div>
          </div>
        </div>

        {/* Main panel */}
        <div className="flex-1 p-4 flex flex-col gap-3">
          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-2">
            {/* Revenue */}
            <div className="rounded-xl p-3" style={{ background: "#1A1F35", border: "1px solid #252B42" }}>
              <div className="flex items-center gap-1 mb-1" style={{ color: "#8891B0", fontSize: 10 }}>
                <TrendingUp size={10} />
                This month
              </div>
              <motion.div
                key={revenue}
                initial={{ y: -6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="font-bold"
                style={{ fontSize: 18, color: "#BBEF5C" }}
              >
                ${revenue.toLocaleString()}
              </motion.div>
              <div style={{ fontSize: 10, color: "#4ade80", marginTop: 2 }}>↑ 23% vs last month</div>
            </div>

            {/* Active clients */}
            <div className="rounded-xl p-3" style={{ background: "#1A1F35", border: "1px solid #252B42" }}>
              <div className="flex items-center gap-1 mb-1" style={{ color: "#8891B0", fontSize: 10 }}>
                <Users size={10} />
                Active clients
              </div>
              <div className="font-bold" style={{ fontSize: 18, color: "#F5F5FF" }}>7</div>
              <div style={{ fontSize: 10, color: "#8891B0", marginTop: 2 }}>2 proposals pending</div>
            </div>

            {/* Invoices */}
            <div className="rounded-xl p-3" style={{ background: "#1A1F35", border: "1px solid #252B42" }}>
              <div className="flex items-center gap-1 mb-1" style={{ color: "#8891B0", fontSize: 10 }}>
                <FileText size={10} />
                Outstanding
              </div>
              <div className="font-bold" style={{ fontSize: 18, color: "#FF4D6D" }}>$3,400</div>
              <div style={{ fontSize: 10, color: "#8891B0", marginTop: 2 }}>3 invoices due</div>
            </div>
          </div>

          {/* Tasks */}
          <div className="rounded-xl p-3 flex-1" style={{ background: "#1A1F35", border: "1px solid #252B42" }}>
            <div className="flex items-center justify-between mb-3">
              <span style={{ fontSize: 11, fontWeight: 600, color: "#F5F5FF" }}>Today's tasks</span>
              <span style={{ fontSize: 10, color: "#8891B0" }}>
                <Clock size={10} className="inline mr-1" />
                4 items
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {TASKS.map((task, i) => {
                const isAnimating = checkedTask === i;
                const isDone = task.done || isAnimating;
                return (
                  <motion.div
                    key={i}
                    animate={isAnimating ? { x: [0, 4, 0] } : {}}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-2"
                    style={{ fontSize: 11 }}
                  >
                    <motion.div animate={isAnimating ? { scale: [1, 1.3, 1] } : {}}>
                      {isDone ? (
                        <CheckCircle2 size={13} color="#BBEF5C" />
                      ) : (
                        <Circle size={13} color="#8891B0" />
                      )}
                    </motion.div>
                    <span style={{ color: isDone ? "#8891B0" : "#F5F5FF", textDecoration: isDone ? "line-through" : "none", flex: 1 }}>
                      {task.label}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium" style={{ background: `${task.color}22`, color: task.color }}>
                      {task.client}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Toast notification */}
      <AnimatePresence>
        {showNotif && (
          <motion.div
            initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 rounded-xl"
            style={{ background: "#1A1F35", border: "1px solid #BBEF5C44", boxShadow: "0 8px 32px rgba(0,0,0,0.4)", fontSize: 11 }}
          >
            <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#BBEF5C22" }}>
              <DollarSign size={10} color="#BBEF5C" />
            </div>
            <div>
              <div style={{ color: "#F5F5FF", fontWeight: 600 }}>Invoice paid</div>
              <div style={{ color: "#8891B0" }}>Flowstate · $1,200</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
