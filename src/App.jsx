import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/Preloader";
import StarfieldCanvas from "./components/StarfieldCanvas";
import SparkleCursor from "./components/SparkleCursor";
import MusicController from "./components/MusicController";
import IntroSection from "./components/IntroSection";
import RevealSection from "./components/RevealSection";
import CakeSection from "./components/CakeSection";
import MessageSection from "./components/MessageSection";
import MagicSection from "./components/MagicSection";
import FinaleSection from "./components/FinaleSection";
import { fireBirthdayConfetti } from "./utils/confetti";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const [surpriseOpened, setSurpriseOpened] = useState(false);
  const [revealTriggerKey, setRevealTriggerKey] = useState(0);
  const revealWrapperRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1150);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenSurprise = () => {
    fireBirthdayConfetti();
    setSurpriseOpened(true);
    setRevealTriggerKey((k) => k + 1);

    // Smoothly scroll to the 3D Gift Reveal once mounted
    requestAnimationFrame(() => {
      setTimeout(() => {
        revealWrapperRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 90);
    });
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      fireBirthdayConfetti();
    }, 650);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0c041a] text-white">
      <Preloader isVisible={loading} />
      <StarfieldCanvas />
      <SparkleCursor />
      <MusicController />

      <main className="relative z-10">
        {/* SECTION 1: MAGICAL INTRO */}
        <IntroSection onOpenSurprise={handleOpenSurprise} isOpened={surpriseOpened} />

        {/* SECTIONS 2 - 6 UNLOCK SMOOTHLY UPON OPENING THE SURPRISE */}
        <AnimatePresence>
          {surpriseOpened && (
            <motion.div
              key="birthday-journey"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              {/* SECTION 2: BIRTHDAY REVEAL */}
              <div ref={revealWrapperRef}>
                <RevealSection triggerKey={revealTriggerKey} />
              </div>

              {/* SECTION 3: ANIMATED BIRTHDAY CAKE */}
              <CakeSection />

              {/* SECTION 4: HEARTFELT MESSAGE */}
              <MessageSection />

              {/* SECTION 5: INTERACTIVE MAGIC */}
              <MagicSection />

              {/* SECTION 6: FINAL CELEBRATION */}
              <FinaleSection onReplay={handleReplay} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
