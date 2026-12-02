import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUp, Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { fireSparkleBurst } from "../utils/confetti";
import FloatingAtmosphere, { SparkleSvg } from "./FloatingAtmosphere";

const CONFETTI_SPECKS = [
  { left: "10%", delay: 0, dur: 7, color: "#ffb3d9" },
  { left: "22%", delay: 1.5, dur: 8.2, color: "#d9b8ff" },
  { left: "34%", delay: 0.6, dur: 6.5, color: "#ffd2b8" },
  { left: "48%", delay: 2.3, dur: 7.8, color: "#ffffff" },
  { left: "62%", delay: 1.1, dur: 6.9, color: "#ffb3d9" },
  { left: "76%", delay: 2.8, dur: 8.5, color: "#d9b8ff" },
  { left: "88%", delay: 0.4, dur: 7.2, color: "#ffd2b8" },
];

export default function FinaleSection({ onReplay }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.45 });

  useEffect(() => {
    if (!isInView) return;
    fireSparkleBurst(0.5, 0.5);
    const interval = setInterval(() => {
      fireSparkleBurst(0.2 + Math.random() * 0.6, 0.35 + Math.random() * 0.3);
    }, 3800);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      id="finale"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-8"
    >
      <FloatingAtmosphere density="dense" />

      {/* Continuous gentle celebratory confetti specks */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {CONFETTI_SPECKS.map((c, idx) => (
          <motion.span
            key={idx}
            style={{ left: c.left, backgroundColor: c.color }}
            animate={{
              y: ["-10vh", "105vh"],
              x: [-12, 16, -10],
              rotate: [0, 360],
              opacity: [0, 0.85, 0.85, 0],
            }}
            transition={{
              duration: c.dur,
              delay: c.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0 h-2.5 w-1.5 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.45)]"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glass-pill mb-10 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.22em] uppercase text-pink-200"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          <span>{birthdayConfig.finale.eyebrow}</span>
        </motion.span>

        {/* Large Animated CSS Heart with pulsing halo & orbiting sparkles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-12 flex items-center justify-center"
        >
          {/* Outer pulsing rings */}
          <motion.div
            animate={{ scale: [1, 1.38, 1], opacity: [0.45, 0, 0.45] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
            aria-hidden="true"
            className="absolute h-44 w-44 rounded-full border border-pink-300/40 bg-pink-400/10 blur-[2px]"
          />
          <motion.div
            animate={{ scale: [1, 1.25, 1], opacity: [0.55, 0.15, 0.55] }}
            transition={{ duration: 2.6, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
            className="absolute h-36 w-36 rounded-full bg-gradient-to-tr from-pink-400/25 via-purple-400/25 to-amber-200/20 blur-xl"
          />

          {/* Orbiting Sparkles */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            aria-hidden="true"
            className="pointer-events-none absolute h-44 w-44"
          >
            <SparkleSvg className="absolute -top-2 left-1/2 h-5 w-5 -translate-x-1/2 drop-shadow-[0_0_8px_#fff]" />
            <SparkleSvg
              className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 drop-shadow-[0_0_8px_#ffb3d9]"
              color="#ffb3d9"
            />
          </motion.div>

          {/* Pure CSS Animated Heart */}
          <div className="css-heart-wrapper" role="img" aria-label="Animated glowing heart">
            <div className="css-heart" />
          </div>
        </motion.div>

        {/* Sweeping Animated Typography */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="font-display text-4xl font-bold leading-tight text-magical-gradient drop-shadow-[0_0_32px_rgba(255,166,214,0.4)] sm:text-6xl md:text-7xl"
        >
          {birthdayConfig.finale.headline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-purple-100/90 sm:text-xl"
        >
          {birthdayConfig.finale.finalMessage}
        </motion.p>

        {/* Replay Journey Button */}
        <motion.button
          type="button"
          onClick={onReplay}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="glass-pill mt-12 inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide text-pink-100 transition-all hover:border-pink-300/45 hover:bg-white/15"
        >
          <ArrowUp className="h-4 w-4" />
          <span>{birthdayConfig.finale.replayButton}</span>
        </motion.button>
      </div>
    </section>
  );
}
