"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [pct, setPct]       = useState(0);
  const [show, setShow]     = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setPct((p) => {
        const n = p + Math.random() * 16;
        if (n >= 100) { clearInterval(t); setTimeout(() => setShow(false), 500); return 100; }
        return n;
      });
    }, 80);
    return () => clearInterval(t);
  }, []);

  const v = Math.min(100, Math.round(pct));
  const circ = 2 * Math.PI * 45;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ background: "#050505" }}
          exit={{ opacity: 0 }} transition={{ duration: 0.6 }}
        >
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-10 text-center">
            <div className="text-5xl font-bold tracking-[0.35em] mb-2 gold-text" style={{ fontFamily: "var(--font-playfair)" }}>AURUM</div>
            <div className="text-[9px] tracking-[0.55em] uppercase" style={{ color: "rgba(201,168,76,0.35)" }}>Haute Horlogerie · Geneva</div>
          </motion.div>

          <div className="relative w-24 h-24 mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(201,168,76,0.1)" strokeWidth="2"/>
              <circle cx="50" cy="50" r="45" fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round"
                strokeDasharray={circ} strokeDashoffset={circ * (1 - v / 100)} style={{ transition: "stroke-dashoffset 0.15s ease" }}/>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-mono" style={{ color: "#c9a84c" }}>{v}%</span>
            </div>
          </div>

          <div className="w-48 h-px overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div className="h-full transition-all duration-150" style={{ width: `${v}%`, background: "linear-gradient(90deg,#8a6318,#c9a84c,#e4c46a)" }}/>
          </div>
          <p className="mt-4 text-[10px] tracking-[0.45em] uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>Crafting Perfection</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
