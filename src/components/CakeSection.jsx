import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, RotateCcw, Sparkles, Wand2 } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { fireWishConfetti } from "../utils/confetti";

const CANDLE_X_POSITIONS = [142, 171, 200, 229, 258];

export default function CakeSection() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [smokeKey, setSmokeKey] = useState(0);

  const count = Math.min(Math.max(birthdayConfig.cake.candleCount || 5, 1), 5);
  const candlePositions = CANDLE_X_POSITIONS.slice(0, count);

  const handleMakeWish = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setSmokeKey((prev) => prev + 1);
    fireWishConfetti();
  };

  const handleRelight = () => {
    setCandlesLit(true);
  };

  return (
    <section
      id="cake"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-24 sm:px-8"
    >
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center"
        >
          <span className="glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.2em] uppercase text-amber-100">
            <Flame className="h-3.5 w-3.5 text-amber-200" />
            <span>{birthdayConfig.cake.eyebrow}</span>
          </span>

          <h2 className="font-display text-4xl font-semibold tracking-tight text-magical-gradient sm:text-5xl md:text-6xl">
            {birthdayConfig.cake.headline}
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-purple-100/80 sm:text-base">
            {birthdayConfig.cake.subtitle}
          </p>
        </motion.div>

        {/* Three-Layer Pastel SVG Birthday Cake */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 28 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-8 w-full max-w-[390px] sm:max-w-[430px]"
        >
          {/* Ambient glow behind cake flames */}
          <motion.div
            animate={{ opacity: candlesLit ? [0.5, 0.8, 0.5] : 0.12 }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-4 h-44 w-64 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-200/35 via-pink-300/20 to-transparent blur-3xl"
          />

          <svg
            viewBox="0 0 400 360"
            className="h-auto w-full drop-shadow-[0_24px_40px_rgba(8,2,20,0.65)]"
            role="img"
            aria-label="Three-layer pastel birthday cake with candles"
          >
            <defs>
              <linearGradient id="plateGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d9b8ff" />
                <stop offset="50%" stopColor="#fff7fa" />
                <stop offset="100%" stopColor="#ffd2b8" />
              </linearGradient>

              <linearGradient id="tier1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffd9c4" />
                <stop offset="100%" stopColor="#f5a88e" />
              </linearGradient>

              <linearGradient id="tier2Grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e6ccff" />
                <stop offset="100%" stopColor="#b98cf2" />
              </linearGradient>

              <linearGradient id="tier3Grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffc4e1" />
                <stop offset="100%" stopColor="#f288bc" />
              </linearGradient>

              <linearGradient id="frostingWhite" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#ffeaf4" />
              </linearGradient>

              <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff7cc" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#ffb86c" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#ff7ab8" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="flameOuter" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fff9d6" />
                <stop offset="55%" stopColor="#ffbe6b" />
                <stop offset="100%" stopColor="#ff75a0" />
              </linearGradient>
            </defs>

            {/* Floating sparkles above cake */}
            {candlesLit && (
              <g>
                <circle cx="95" cy="95" r="2.2" fill="#ffe6f2" opacity="0.8">
                  <animate attributeName="cy" values="105;75;105" dur="3.2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.2;0.9;0.2" dur="3.2s" repeatCount="indefinite" />
                </circle>
                <circle cx="308" cy="88" r="2.4" fill="#e8d4ff" opacity="0.85">
                  <animate attributeName="cy" values="98;64;98" dur="3.8s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.2;0.95;0.2" dur="3.8s" repeatCount="indefinite" />
                </circle>
                <path d="M122 54l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff3d6">
                  <animate attributeName="opacity" values="0.25;1;0.25" dur="2.6s" repeatCount="indefinite" />
                </path>
                <path d="M278 52l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd6eb">
                  <animate attributeName="opacity" values="0.9;0.2;0.9" dur="2.9s" repeatCount="indefinite" />
                </path>
              </g>
            )}

            {/* Cake Pedestal Stand */}
            <ellipse cx="200" cy="336" rx="84" ry="12" fill="rgba(217,184,255,0.22)" />
            <path d="M180 304 L220 304 L232 334 L168 334 Z" fill="url(#plateGrad)" opacity="0.92" />
            <ellipse cx="200" cy="303" rx="146" ry="20" fill="url(#plateGrad)" />
            <ellipse cx="200" cy="299" rx="138" ry="15" fill="rgba(255,255,255,0.45)" />

            {/* Layer 1 (Bottom Tier - Soft Peach) */}
            <rect x="78" y="226" width="244" height="72" rx="18" fill="url(#tier1Grad)" />
            <ellipse cx="200" cy="226" rx="122" ry="14" fill="#ffe7d9" />
            {/* Scalloped frosting drip Layer 1 */}
            <path
              d="M78 232 Q95 256 112 236 Q128 264 146 238 Q165 258 184 236 Q202 266 220 238 Q238 258 256 236 Q274 262 292 236 Q307 254 322 232 L322 225 L78 225 Z"
              fill="url(#frostingWhite)"
              opacity="0.95"
            />
            {/* Pearls along bottom rim */}
            {Array.from({ length: 13 }).map((_, i) => (
              <circle
                key={`p1-${i}`}
                cx={92 + i * 18}
                cy={296}
                r="4.5"
                fill="#fff6fa"
                opacity="0.9"
              />
            ))}

            {/* Layer 2 (Middle Tier - Lavender) */}
            <rect x="108" y="164" width="184" height="62" rx="16" fill="url(#tier2Grad)" />
            <ellipse cx="200" cy="164" rx="92" ry="12" fill="#f0e1ff" />
            {/* Frosting drip Layer 2 */}
            <path
              d="M108 168 Q123 190 138 172 Q154 196 170 173 Q186 192 200 172 Q216 196 232 173 Q248 190 264 172 Q278 188 292 168 L292 163 L108 163 Z"
              fill="#ffe4f2"
            />
            {/* Decorative golden stars on middle layer */}
            <path d="M150 202l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#fff5d9" opacity="0.85" />
            <path d="M200 198l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#fff5d9" opacity="0.9" />
            <path d="M250 202l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#fff5d9" opacity="0.85" />

            {/* Layer 3 (Top Tier - Pastel Pink) */}
            <rect x="134" y="108" width="132" height="56" rx="15" fill="url(#tier3Grad)" />
            <ellipse cx="200" cy="108" rx="66" ry="10" fill="#ffe1f0" />
            {/* Frosting drip Layer 3 */}
            <path
              d="M134 112 Q146 130 158 115 Q172 134 186 116 Q200 132 214 116 Q228 134 242 115 Q254 130 266 112 L266 107 L134 107 Z"
              fill="url(#frostingWhite)"
            />

            {/* Candles + Glowing Flames + Smoke */}
            {candlePositions.map((cx, idx) => (
              <g key={`candle-${idx}`}>
                {/* Candle stick */}
                <rect
                  x={cx - 4.5}
                  y="73"
                  width="9"
                  height="34"
                  rx="4"
                  fill={idx % 2 === 0 ? "#fff5fa" : "#e9d6ff"}
                />
                {/* Pastel diagonal stripe */}
                <path
                  d={`M${cx - 4.5} 83 L${cx + 4.5} 78 M${cx - 4.5} 94 L${cx + 4.5} 89 M${cx - 4.5} 103 L${cx + 4.5} 98`}
                  stroke={idx % 2 === 0 ? "#ff8ec7" : "#ffb997"}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Wick */}
                <line x1={cx} y1="67" x2={cx} y2="73" stroke="#513163" strokeWidth="1.8" strokeLinecap="round" />

                {/* Lit Flame */}
                <g
                  style={{
                    opacity: candlesLit ? 1 : 0,
                    transform: candlesLit ? "scale(1)" : "scale(0)",
                    transformOrigin: `${cx}px 67px`,
                    transition: "opacity 0.45s ease, transform 0.45s ease",
                  }}
                >
                  <circle cx={cx} cy="56" r="22" fill="url(#flameGlow)" />
                  <g className="candle-flame" style={{ transformOrigin: `${cx}px 66px`, animationDelay: `${idx * 0.18}s` }}>
                    <path
                      d={`M${cx} 42 C${cx + 8} 52 ${cx + 7} 64 ${cx} 67 C${cx - 7} 64 ${cx - 8} 52 ${cx} 42 Z`}
                      fill="url(#flameOuter)"
                    />
                    <path
                      d={`M${cx} 51 C${cx + 3.5} 56 ${cx + 3} 63 ${cx} 65 C${cx - 3} 63 ${cx - 3.5} 56 ${cx} 51 Z`}
                      fill="#ffffff"
                    />
                  </g>
                </g>

                {/* Gentle smoke wisp when blown out */}
                {!candlesLit && (
                  <g key={`smoke-${smokeKey}-${idx}`} className="candle-smoke">
                    <path
                      d={`M${cx} 65 Q${cx - 5} 55 ${cx + 2} 45 Q${cx + 6} 35 ${cx - 2} 26`}
                      fill="none"
                      stroke="rgba(235, 222, 255, 0.7)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>
            ))}
          </svg>
        </motion.div>

        {/* Action Button & Wish Granted Banner */}
        <div className="mt-6 flex flex-col items-center gap-5">
          {candlesLit ? (
            <motion.button
              type="button"
              onClick={handleMakeWish}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="glow-button inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-3.5 text-base font-semibold text-[#240b38] sm:px-10 sm:py-4 sm:text-lg"
            >
              <Wand2 className="h-5 w-5" />
              <span>{birthdayConfig.cake.buttonMakeWish}</span>
            </motion.button>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key="wish-granted"
                initial={{ opacity: 0, y: 18, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="flex flex-col items-center gap-4"
              >
                <div className="glass-card max-w-md rounded-2xl px-6 py-4 text-center">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-amber-200">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{birthdayConfig.cake.wishGrantedBadge}</span>
                  </p>
                  <p className="mt-2 font-display text-xl italic text-pink-100 sm:text-2xl">
                    “{birthdayConfig.cake.wishGrantedText}”
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleRelight}
                  className="glass-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-medium tracking-wider uppercase text-purple-100 transition-colors hover:bg-white/15"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{birthdayConfig.cake.buttonRelight}</span>
                </button>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
