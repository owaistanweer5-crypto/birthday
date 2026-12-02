import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Heart, LockOpen, Sparkles, WandSparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { fireSparkleBurst } from "../utils/confetti";
import { HeartSvg } from "./FloatingAtmosphere";

const HEART_COLORS = ["#ffb3d9", "#d9b8ff", "#ffd2b8", "#ff8ec7", "#ffffff"];

export default function MagicSection() {
  const [floatingHearts, setFloatingHearts] = useState([]);
  const [heartCount, setHeartCount] = useState(0);
  const [secretRevealed, setSecretRevealed] = useState(false);

  const handleSendLove = () => {
    setHeartCount((c) => c + 1);
    const batch = Array.from({ length: 8 }, (_, idx) => ({
      id: `${Date.now()}-${Math.random()}-${idx}`,
      xDrift: (Math.random() - 0.5) * 180,
      startX: (Math.random() - 0.5) * 80,
      yRise: -(160 + Math.random() * 140),
      scale: 0.65 + Math.random() * 0.75,
      rotate: (Math.random() - 0.5) * 45,
      duration: 1.6 + Math.random() * 0.9,
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
    }));

    setFloatingHearts((prev) => [...prev.slice(-28), ...batch]);
  };

  const handleToggleSecret = () => {
    const next = !secretRevealed;
    setSecretRevealed(next);
    if (next) {
      fireSparkleBurst(0.5, 0.55);
    }
  };

  const milestones = birthdayConfig.interactive.heartCard.milestones;
  const milestoneText =
    heartCount === 0
      ? null
      : milestones[Math.min(Math.floor((heartCount - 1) / 3), milestones.length - 1)];

  return (
    <section
      id="magic"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-24 sm:px-8"
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <span className="glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.2em] uppercase text-purple-100">
            <WandSparkles className="h-3.5 w-3.5 text-pink-300" />
            <span>{birthdayConfig.interactive.eyebrow}</span>
          </span>

          <h2 className="font-display text-4xl font-semibold text-magical-gradient sm:text-5xl md:text-6xl">
            {birthdayConfig.interactive.heading}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-purple-100/80 sm:text-base">
            {birthdayConfig.interactive.subtitle}
          </p>
        </motion.div>

        {/* Interactive Cards Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {/* Card 1: Floating Hearts Button */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            whileHover={{ y: -4 }}
            className="glass-card relative flex flex-col items-center justify-between overflow-hidden rounded-3xl p-8 text-center transition-shadow duration-300 hover:shadow-[0_24px_70px_-10px_rgba(255,142,199,0.28)]"
          >
            {/* Floating Hearts Emitter Layer */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
              aria-hidden="true"
            >
              <AnimatePresence>
                {floatingHearts.map((h) => (
                  <motion.div
                    key={h.id}
                    initial={{ opacity: 0.95, x: h.startX, y: 30, scale: 0.3, rotate: 0 }}
                    animate={{
                      opacity: [0.95, 1, 0],
                      x: h.startX + h.xDrift,
                      y: h.yRise,
                      scale: h.scale,
                      rotate: h.rotate,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: h.duration, ease: "easeOut" }}
                    onAnimationComplete={() =>
                      setFloatingHearts((prev) => prev.filter((item) => item.id !== h.id))
                    }
                    className="absolute h-7 w-7"
                  >
                    <HeartSvg
                      className="h-full w-full drop-shadow-[0_0_10px_rgba(255,179,217,0.65)]"
                      color={h.color}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.5 }}
                className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400/25 to-purple-400/25 text-pink-200 ring-1 ring-white/20"
              >
                <Heart className="h-8 w-8 fill-pink-300/80 text-pink-200" />
              </motion.div>

              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                {birthdayConfig.interactive.heartCard.title}
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-relaxed text-purple-100/80">
                {birthdayConfig.interactive.heartCard.description}
              </p>
            </div>

            <div className="relative z-10 mt-8 flex flex-col items-center gap-3">
              <motion.button
                type="button"
                onClick={handleSendLove}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                className="glow-button inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-[#240b38] sm:text-base"
              >
                <Heart className="h-4 w-4 fill-[#240b38]" />
                <span>{birthdayConfig.interactive.heartCard.buttonText}</span>
              </motion.button>

              <div className="min-h-[24px] text-xs font-medium text-pink-200/90">
                {heartCount > 0 && (
                  <motion.span
                    key={heartCount}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {heartCount} {heartCount === 1 ? "burst" : "bursts"} sent · {milestoneText}
                  </motion.span>
                )}
              </div>
            </div>
          </motion.div>

          {/* Card 2: Hidden Birthday Surprise Message */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            whileHover={{ y: -4 }}
            className="glass-card relative flex flex-col items-center justify-between overflow-hidden rounded-3xl p-8 text-center transition-shadow duration-300 hover:shadow-[0_24px_70px_-10px_rgba(217,184,255,0.28)]"
          >
            <div className="relative z-10 flex w-full flex-col items-center">
              <motion.div
                animate={secretRevealed ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-400/25 to-amber-200/25 text-amber-100 ring-1 ring-white/20"
              >
                {secretRevealed ? (
                  <LockOpen className="h-8 w-8 text-amber-200" />
                ) : (
                  <Gift className="h-8 w-8 text-purple-200" />
                )}
              </motion.div>

              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                {birthdayConfig.interactive.surpriseCard.title}
              </h3>

              <AnimatePresence mode="wait">
                {!secretRevealed ? (
                  <motion.p
                    key="locked-desc"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="mt-3 max-w-xs text-sm leading-relaxed text-purple-100/80"
                  >
                    {birthdayConfig.interactive.surpriseCard.description}
                  </motion.p>
                ) : (
                  <motion.div
                    key="unlocked-secret"
                    initial={{ opacity: 0, scale: 0.94, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="bg-aurora-animated mt-4 w-full rounded-2xl border border-pink-200/25 p-5 text-left"
                  >
                    <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-amber-200">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{birthdayConfig.interactive.surpriseCard.hiddenTitle}</span>
                    </p>
                    <p className="text-sm leading-relaxed text-pink-50/95">
                      {birthdayConfig.interactive.surpriseCard.hiddenMessage}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative z-10 mt-8 flex flex-col items-center gap-3">
              <motion.button
                type="button"
                onClick={handleToggleSecret}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                className="glow-button inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#240b38] sm:text-base"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {secretRevealed
                    ? birthdayConfig.interactive.surpriseCard.buttonHide
                    : birthdayConfig.interactive.surpriseCard.buttonReveal}
                </span>
              </motion.button>

              <p className="hidden min-h-[24px] text-xs text-purple-200/65 md:block">
                Move your cursor across the stars to leave a sparkle trail ✨
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
