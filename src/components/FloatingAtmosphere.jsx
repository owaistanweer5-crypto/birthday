import { motion } from "framer-motion";

const HEART_ITEMS = [
  { left: "8%", top: "22%", size: 18, delay: 0, dur: 6.4, color: "#ffb3d9" },
  { left: "16%", top: "74%", size: 22, delay: 1.1, dur: 7.2, color: "#d9b8ff" },
  { left: "26%", top: "38%", size: 14, delay: 2.2, dur: 5.8, color: "#ffd2b8" },
  { left: "74%", top: "26%", size: 20, delay: 0.7, dur: 6.8, color: "#ffb3d9" },
  { left: "86%", top: "68%", size: 16, delay: 1.6, dur: 6.1, color: "#e5c6ff" },
  { left: "91%", top: "32%", size: 14, delay: 2.5, dur: 7.5, color: "#ffd2b8" },
];

const SPARKLE_ITEMS = [
  { left: "12%", top: "48%", size: 16, delay: 0.3 },
  { left: "24%", top: "18%", size: 12, delay: 1.4 },
  { left: "78%", top: "46%", size: 18, delay: 0.9 },
  { left: "65%", top: "16%", size: 14, delay: 2.1 },
  { left: "83%", top: "82%", size: 13, delay: 1.7 },
  { left: "34%", top: "82%", size: 15, delay: 0.6 },
];

export function HeartSvg({ className = "", color = "#ffb3d9" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <path
        d="M16 28.2S3.5 20.4 3.5 11.4C3.5 6.8 7 3.5 11.3 3.5c2.4 0 4.6 1.2 4.7 3.1.1-1.9 2.3-3.1 4.7-3.1 4.3 0 7.8 3.3 7.8 7.9 0 9-12.5 16.8-12.5 16.8z"
        fill={color}
      />
    </svg>
  );
}

export function SparkleSvg({ className = "", color = "#fff4e6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 1.5L14.3 9.7L22.5 12L14.3 14.3L12 22.5L9.7 14.3L1.5 12L9.7 9.7L12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

export default function FloatingAtmosphere({ density = "normal" }) {
  const hearts = density === "dense" ? HEART_ITEMS : HEART_ITEMS.slice(0, 4);
  const sparkles = density === "dense" ? SPARKLE_ITEMS : SPARKLE_ITEMS.slice(0, 4);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {hearts.map((h, idx) => (
        <motion.div
          key={`heart-${idx}`}
          style={{ left: h.left, top: h.top, width: h.size, height: h.size }}
          className="absolute opacity-60 drop-shadow-[0_0_10px_rgba(255,179,217,0.55)]"
          animate={{
            y: [-10, 14, -10],
            x: [-5, 6, -5],
            rotate: [-8, 8, -8],
            opacity: [0.35, 0.78, 0.35],
          }}
          transition={{
            duration: h.dur,
            delay: h.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <HeartSvg className="h-full w-full" color={h.color} />
        </motion.div>
      ))}

      {sparkles.map((s, idx) => (
        <motion.div
          key={`sparkle-${idx}`}
          style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
          className="absolute drop-shadow-[0_0_10px_rgba(255,244,230,0.8)]"
          animate={{
            scale: [0.55, 1.25, 0.55],
            opacity: [0.2, 0.95, 0.2],
            rotate: [0, 45, 90],
          }}
          transition={{
            duration: 3.4,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <SparkleSvg className="h-full w-full" />
        </motion.div>
      ))}
    </div>
  );
}
