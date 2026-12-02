import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ChevronDown, Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";
import { fireBirthdayConfetti } from "../utils/confetti";
import FloatingAtmosphere, { HeartSvg } from "./FloatingAtmosphere";

export default function RevealSection({ triggerKey }) {
  const sectionRef = useRef(null);
  const boxGroupRef = useRef(null);
  const lidRef = useRef(null);
  const glowRef = useRef(null);
  const textBlockRef = useRef(null);
  const [boxOpen, setBoxOpen] = useState(false);

  const playGiftAnimation = () => {
    setBoxOpen(true);

    const tl = gsap.timeline();

    tl.fromTo(
      boxGroupRef.current,
      { rotateY: -24, rotateX: 8, scale: 0.92 },
      {
        rotateY: -18,
        rotateX: 10,
        scale: 1,
        duration: 0.45,
        ease: "power2.out",
      }
    )
      .to(boxGroupRef.current, {
        rotateZ: -3,
        duration: 0.08,
        repeat: 3,
        yoyo: true,
        ease: "sine.inOut",
      })
      .to(boxGroupRef.current, { rotateZ: 0, duration: 0.1 })
      .to(
        lidRef.current,
        {
          y: -62,
          z: -16,
          rotateX: 112,
          duration: 0.85,
          ease: "back.out(1.4)",
        },
        "+=0.05"
      )
      .fromTo(
        glowRef.current,
        { opacity: 0, scaleY: 0.2, scaleX: 0.5 },
        {
          opacity: 1,
          scaleY: 1,
          scaleX: 1,
          duration: 0.75,
          ease: "power3.out",
        },
        "-=0.55"
      )
      .fromTo(
        textBlockRef.current,
        { opacity: 0, y: 34, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          ease: "power3.out",
        },
        "-=0.45"
      );
  };

  useEffect(() => {
    if (triggerKey > 0) {
      const ctx = gsap.context(() => {
        playGiftAnimation();
      }, sectionRef);
      return () => ctx.revert();
    }
  }, [triggerKey]);

  const handleBoxClick = () => {
    fireBirthdayConfetti();
    playGiftAnimation();
  };

  return (
    <section
      ref={sectionRef}
      id="reveal"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8"
    >
      <FloatingAtmosphere density="dense" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glass-pill mb-24 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.22em] uppercase text-pink-200 sm:mb-28"
        >
          <Sparkles className="h-3.5 w-3.5 text-pink-300" />
          <span>{birthdayConfig.reveal.eyebrow}</span>
        </motion.div>

        {/* 3D CSS Gift Box */}
        <div className="relative mt-2 mb-12 flex flex-col items-center">
          {/* Light beam bursting out when open */}
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-52 w-60 -translate-x-1/2 origin-bottom opacity-0"
            style={{
              background:
                "conic-gradient(from 165deg at 50% 100%, transparent 0deg, rgba(255,190,226,0.48) 14deg, rgba(255,235,205,0.7) 26deg, rgba(217,184,255,0.45) 38deg, transparent 54deg)",
              filter: "blur(10px)",
            }}
          />

          {/* Floating hearts rising out of opened box */}
          {boxOpen && (
            <div
              className="pointer-events-none absolute -top-24 inset-x-0 flex justify-center"
              aria-hidden="true"
            >
              {[-48, -16, 18, 50].map((offset, idx) => (
                <motion.div
                  key={`${triggerKey}-h-${idx}`}
                  initial={{ opacity: 0, y: 30, x: offset * 0.4, scale: 0.4 }}
                  animate={{
                    opacity: [0, 1, 0],
                    y: [-10, -112 - idx * 14],
                    x: offset,
                    scale: [0.5, 1.05, 0.8],
                  }}
                  transition={{
                    duration: 2.6,
                    delay: 0.35 + idx * 0.16,
                    repeat: Infinity,
                    repeatDelay: 1.4,
                    ease: "easeOut",
                  }}
                  className="absolute h-6 w-6"
                >
                  <HeartSvg
                    className="h-full w-full drop-shadow-[0_0_10px_rgba(255,142,199,0.75)]"
                    color={idx % 2 === 0 ? "#ffb3d9" : "#d9b8ff"}
                  />
                </motion.div>
              ))}
            </div>
          )}

          {/* Interactive 3D Box Wrapper with precise CSS custom properties */}
          <button
            type="button"
            onClick={handleBoxClick}
            aria-label="Open 3D birthday gift box"
            className="perspective-1200 group relative cursor-pointer focus:outline-none [--box-size:144px] [--box-half:72px] [--lid-half:78px] sm:[--box-size:168px] sm:[--box-half:84px] sm:[--lid-half:90px]"
          >
            <div
              ref={boxGroupRef}
              className="preserve-3d relative mx-auto transition-transform duration-500 group-hover:scale-105"
              style={{
                width: "var(--box-size)",
                height: "var(--box-size)",
                transform: "rotateX(10deg) rotateY(-24deg)",
              }}
            >
              {/* Ground glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl bg-pink-400/25 blur-2xl"
                style={{
                  transform: "translateY(calc(var(--box-half) + 12px)) rotateX(90deg) scale(1.1)",
                }}
              />

              {/* Front Face */}
              <div
                className="absolute inset-0 rounded-lg border border-white/25"
                style={{
                  transform: "translateZ(var(--box-half))",
                  background: "linear-gradient(145deg, #d86ab8 0%, #8a46c8 100%)",
                  boxShadow: "inset 0 0 24px rgba(255,255,255,0.22)",
                }}
              >
                <div className="mx-auto h-full w-7 bg-gradient-to-b from-amber-100 via-pink-200 to-amber-100 opacity-90 shadow-[0_0_14px_rgba(255,220,200,0.55)]" />
              </div>

              {/* Back Face */}
              <div
                className="absolute inset-0 rounded-lg border border-white/15"
                style={{
                  transform: "rotateY(180deg) translateZ(var(--box-half))",
                  background: "linear-gradient(145deg, #9c459e 0%, #5b2b91 100%)",
                }}
              />

              {/* Right Face */}
              <div
                className="absolute inset-0 rounded-lg border border-white/20"
                style={{
                  transform: "rotateY(90deg) translateZ(var(--box-half))",
                  background: "linear-gradient(145deg, #b852a9 0%, #6f35ab 100%)",
                }}
              >
                <div className="mx-auto h-full w-7 bg-gradient-to-b from-pink-200 to-purple-200 opacity-85" />
              </div>

              {/* Left Face */}
              <div
                className="absolute inset-0 rounded-lg border border-white/20"
                style={{
                  transform: "rotateY(-90deg) translateZ(var(--box-half))",
                  background: "linear-gradient(145deg, #c65fb2 0%, #7a3cb8 100%)",
                }}
              >
                <div className="mx-auto h-full w-7 bg-gradient-to-b from-pink-200 to-purple-200 opacity-85" />
              </div>

              {/* Bottom Face */}
              <div
                className="absolute inset-0 rounded-lg"
                style={{
                  transform: "rotateX(-90deg) translateZ(var(--box-half))",
                  background: "#451c73",
                }}
              />

              {/* Glowing Interior */}
              <div
                className="absolute inset-2 rounded-md"
                style={{
                  transform: "rotateX(90deg) translateZ(calc(var(--box-half) - 10px))",
                  background:
                    "radial-gradient(circle, #fff7e6 0%, #ffb3d9 55%, #8b47c9 100%)",
                  boxShadow: "0 0 40px rgba(255, 210, 184, 0.9)",
                }}
              />

              {/* 3D Hinged Lid */}
              <div
                ref={lidRef}
                className="preserve-3d absolute -left-1.5 -right-1.5 -top-3 h-10 origin-bottom"
              >
                {/* Lid Top */}
                <div
                  className="absolute inset-x-0 top-0 rounded-lg border border-white/35"
                  style={{
                    height: "calc(var(--box-size) + 12px)",
                    transform: "rotateX(90deg) translateZ(calc(var(--box-half) + 6px))",
                    background: "linear-gradient(135deg, #ff99cf 0%, #c07bff 100%)",
                    boxShadow: "0 0 28px rgba(255, 165, 216, 0.45)",
                  }}
                >
                  <div className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-gradient-to-b from-amber-100 to-pink-100 opacity-95" />
                  <div className="absolute inset-x-0 top-1/2 h-7 -translate-y-1/2 bg-gradient-to-r from-amber-100 to-pink-100 opacity-95" />
                  {/* Satin Bow */}
                  <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                    <div className="h-7 w-7 -rotate-12 rounded-full border-4 border-amber-100 bg-pink-300/75 shadow-md" />
                    <div className="-ml-2 h-7 w-7 rotate-12 rounded-full border-4 border-amber-100 bg-purple-300/75 shadow-md" />
                  </div>
                </div>

                {/* Lid Front Rim */}
                <div
                  className="absolute inset-x-0 top-0 h-10 rounded-md border border-white/30"
                  style={{
                    transform: "translateZ(var(--lid-half))",
                    background: "linear-gradient(90deg, #ff9bd1 0%, #c887ff 100%)",
                  }}
                >
                  <div className="mx-auto h-full w-7 bg-amber-100/90" />
                </div>

                {/* Lid Back Rim */}
                <div
                  className="absolute inset-x-0 top-0 h-10 rounded-md border border-white/20"
                  style={{
                    transform: "rotateY(180deg) translateZ(var(--lid-half))",
                    background: "linear-gradient(90deg, #c261b0 0%, #8344c4 100%)",
                  }}
                />

                {/* Lid Right Rim */}
                <div
                  className="absolute inset-y-0 right-0 h-10 rounded-md border border-white/25"
                  style={{
                    width: "calc(var(--box-size) + 12px)",
                    transform: "rotateY(90deg) translateZ(calc(var(--lid-half) - 6px))",
                    background: "linear-gradient(90deg, #dc78c8 0%, #9b5de5 100%)",
                  }}
                />

                {/* Lid Left Rim */}
                <div
                  className="absolute inset-y-0 left-0 h-10 rounded-md border border-white/25"
                  style={{
                    width: "calc(var(--box-size) + 12px)",
                    transform: "rotateY(-90deg) translateZ(calc(var(--lid-half) - 6px))",
                    background: "linear-gradient(90deg, #e785d2 0%, #ab6af0 100%)",
                  }}
                />
              </div>
            </div>
          </button>

          <p className="mt-10 text-xs tracking-widest uppercase text-purple-200/65">
            {birthdayConfig.reveal.giftPrompt}
          </p>
        </div>

        {/* Radiant Birthday Reveal Typography */}
        <div ref={textBlockRef} className={triggerKey > 0 ? "opacity-0" : "opacity-100"}>
          <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-wide text-magical-gradient drop-shadow-[0_0_32px_rgba(255,166,214,0.45)] sm:text-6xl md:text-7xl">
            {birthdayConfig.reveal.headline}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-purple-100/85 sm:text-xl">
            {birthdayConfig.reveal.subtitle}
          </p>
        </div>

        <motion.a
          href="#cake"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-12 inline-flex flex-col items-center gap-1.5 text-xs tracking-[0.2em] uppercase text-pink-200/75 transition-colors hover:text-pink-100"
        >
          <span>{birthdayConfig.reveal.scrollCue}</span>
          <ChevronDown className="h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}
