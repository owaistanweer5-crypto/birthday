import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, RotateCcw } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { HeartSvg } from "./FloatingAtmosphere";

const SURROUNDING_HEARTS = [
  { className: "-left-4 -top-5 h-9 w-9 sm:-left-7 sm:-top-7", color: "#ffb3d9", delay: 0 },
  { className: "-right-4 -top-4 h-8 w-8 sm:-right-6 sm:-top-6", color: "#d9b8ff", delay: 0.8 },
  { className: "-left-3 -bottom-4 h-7 w-7 sm:-left-6 sm:-bottom-6", color: "#ffd2b8", delay: 1.4 },
  { className: "-right-3 -bottom-5 h-9 w-9 sm:-right-7 sm:-bottom-6", color: "#ffb3d9", delay: 0.4 },
];

export default function MessageSection() {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });
  const lines = birthdayConfig.message.lines;

  const [typedLines, setTypedLines] = useState(() => lines.map(() => ""));
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let cancelled = false;
    let timer = null;

    let lineIdx = 0;
    let charIdx = 0;

    const typeStep = () => {
      if (cancelled) return;
      if (lineIdx >= lines.length) {
        setIsDone(true);
        return;
      }

      const currentFull = lines[lineIdx];
      if (charIdx <= currentFull.length) {
        setActiveLineIdx(lineIdx);
        setTypedLines((prev) => {
          const next = [...prev];
          next[lineIdx] = currentFull.slice(0, charIdx);
          return next;
        });
        charIdx += 1;
        // Slight pause after punctuation for realistic typewriter rhythm
        const prevChar = currentFull[charIdx - 2];
        const delay = prevChar === "," || prevChar === "." || prevChar === "—" ? 70 : 22;
        timer = setTimeout(typeStep, delay);
      } else {
        lineIdx += 1;
        charIdx = 0;
        timer = setTimeout(typeStep, 360);
      }
    };

    timer = setTimeout(typeStep, 350);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [isInView, replayCount, lines]);

  const handleReplay = () => {
    setTypedLines(lines.map(() => ""));
    setActiveLineIdx(0);
    setIsDone(false);
    setReplayCount((c) => c + 1);
  };

  return (
    <section
      id="message"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-24 sm:px-8"
    >
      <div ref={cardRef} className="relative z-10 mx-auto w-full max-w-3xl">
        {/* Floating Hearts around the message card */}
        {SURROUNDING_HEARTS.map((h, i) => (
          <motion.div
            key={i}
            aria-hidden="true"
            animate={{ y: [-6, 10, -6], rotate: [-6, 6, -6] }}
            transition={{ duration: 4.8 + i * 0.6, delay: h.delay, repeat: Infinity, ease: "easeInOut" }}
            className={`pointer-events-none absolute z-20 drop-shadow-[0_0_16px_rgba(255,166,214,0.6)] ${h.className}`}
          >
            <HeartSvg className="h-full w-full" color={h.color} />
          </motion.div>
        ))}

        {/* Glassmorphism Card */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card relative overflow-hidden rounded-3xl p-7 sm:p-12"
        >
          {/* Subtle top sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-200/60 to-transparent"
          />

          <div className="mb-8 text-center">
            <span className="glass-pill mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-medium tracking-[0.2em] uppercase text-pink-200">
              <Heart className="h-3.5 w-3.5 fill-pink-300 text-pink-300" />
              <span>{birthdayConfig.message.eyebrow}</span>
            </span>

            <h2 className="font-display text-3xl font-semibold text-magical-gradient sm:text-5xl">
              {birthdayConfig.message.heading}
            </h2>
          </div>

          {/* Salutation */}
          <p className="font-script mb-5 text-2xl text-pink-200 sm:text-3xl">
            {birthdayConfig.message.salutation}
          </p>

          {/* Typewriter Paragraphs */}
          <div className="space-y-4 text-base leading-relaxed text-purple-50/90 sm:text-lg sm:leading-relaxed">
            {lines.map((line, idx) => {
              const visibleText = typedLines[idx] || "";
              const showCursor = !isDone && activeLineIdx === idx;
              const isStarted = visibleText.length > 0 || idx === activeLineIdx;

              return (
                <motion.p
                  key={idx}
                  initial={false}
                  animate={{ opacity: isStarted ? 1 : 0.2 }}
                  transition={{ duration: 0.4 }}
                  className="min-h-[1.6em]"
                >
                  {visibleText}
                  {showCursor && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-0.5 animate-pulse bg-pink-300"
                    />
                  )}
                </motion.p>
              );
            })}
          </div>

          {/* Closing & Replay */}
          <motion.div
            initial={false}
            animate={{ opacity: isDone ? 1 : 0, y: isDone ? 0 : 10 }}
            transition={{ duration: 0.65 }}
            className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6"
          >
            <div>
              <p className="font-script text-2xl text-amber-100 sm:text-3xl">
                {birthdayConfig.message.closing}
              </p>
              <p className="mt-1 text-xs tracking-[0.2em] uppercase text-purple-200/70">
                — {birthdayConfig.meta.fromName}
              </p>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="glass-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase text-pink-100 transition-all hover:border-pink-300/40 hover:bg-white/15"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{birthdayConfig.message.replayButton}</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
