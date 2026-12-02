import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Sparkles, Star } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import FloatingAtmosphere from "./FloatingAtmosphere";

export default function IntroSection({ onOpenSurprise, isOpened }) {
  const containerRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".intro-stagger", {
        y: 36,
        opacity: 0,
        duration: 1.05,
        stagger: 0.16,
        ease: "power3.out",
        delay: 0.25,
      });

      if (haloRef.current) {
        gsap.to(haloRef.current, {
          scale: 1.12,
          opacity: 0.72,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="intro"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-20 sm:px-8"
    >
      <FloatingAtmosphere density="dense" />

      {/* Central cosmic halo */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-purple-600/30 via-pink-400/20 to-amber-200/15 opacity-55 blur-[90px] sm:h-[520px] sm:w-[520px]"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* Eyebrow pill */}
        <div className="intro-stagger glass-pill mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.2em] uppercase text-pink-100/90 sm:text-sm">
          <Star className="h-3.5 w-3.5 fill-amber-200 text-amber-200" />
          <span>{birthdayConfig.intro.eyebrow}</span>
        </div>

        {/* Main magical headline */}
        <h1 className="intro-stagger font-display text-4xl font-semibold leading-[1.12] tracking-tight text-magical-gradient drop-shadow-[0_4px_28px_rgba(255,179,217,0.28)] sm:text-6xl md:text-7xl">
          {birthdayConfig.intro.headline}
        </h1>

        {/* Poetic subtitle */}
        <p className="intro-stagger mt-6 max-w-xl text-base leading-relaxed text-purple-100/80 sm:text-lg">
          {birthdayConfig.intro.description}
        </p>

        {/* Primary glowing CTA button */}
        <div className="intro-stagger mt-10">
          <motion.button
            type="button"
            onClick={onOpenSurprise}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="glow-button group relative inline-flex cursor-pointer items-center gap-3 rounded-full px-8 py-4 text-base font-semibold tracking-wide text-[#240b38] sm:px-10 sm:py-4.5 sm:text-lg"
          >
            <Sparkles className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
            <span>
              {isOpened ? "Celebrate Again ✨" : birthdayConfig.intro.buttonText}
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
