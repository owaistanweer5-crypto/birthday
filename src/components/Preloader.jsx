import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

export default function Preloader({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0c041a] px-6 text-center"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/25 blur-[95px]" />
            <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-400/20 blur-[70px]" />
          </div>

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative flex flex-col items-center"
          >
            {/* Orbiting rings */}
            <div className="relative mb-7 flex h-24 w-24 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-pink-300/35 border-t-pink-300"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2.5 rounded-full border border-purple-300/25 border-b-purple-200"
              />
              <motion.div
                animate={{ scale: [1, 1.16, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-300/30 to-purple-400/30 text-pink-200 shadow-[0_0_24px_rgba(255,179,217,0.45)]"
              >
                <Sparkles className="h-6 w-6" />
              </motion.div>
            </div>

            <p className="font-display text-2xl font-semibold tracking-wide text-magical-gradient sm:text-3xl">
              {birthdayConfig.preloader.title}
            </p>
            <p className="mt-2 text-xs tracking-[0.22em] uppercase text-purple-200/70 sm:text-sm">
              {birthdayConfig.preloader.subtitle}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
