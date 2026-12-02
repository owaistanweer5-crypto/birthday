import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Pause, Play, Volume2 } from "lucide-react";
import { birthdayConfig } from "../config/birthdayConfig";

/**
 * Built-in dreamy crystal music-box chime synthesizer (Web Audio API)
 * Plays a soft looping "Happy Birthday" music-box melody if no custom MP3
 * is placed at `birthdayConfig.audio.customAudioUrl`.
 */
class MusicBoxSynth {
  constructor() {
    this.ctx = null;
    this.timerId = null;
    this.step = 0;
    this.isPlaying = false;
    // Gentle Happy Birthday melody in F major (Hz, duration in beats)
    this.melody = [
      [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [349.23, 1], [329.63, 2],
      [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [392.0, 1], [349.23, 2],
      [261.63, 0.75], [261.63, 0.25], [523.25, 1], [440.0, 1], [349.23, 1], [329.63, 1], [293.66, 2],
      [466.16, 0.75], [466.16, 0.25], [440.0, 1], [349.23, 1], [392.0, 1], [349.23, 2.4],
    ];
  }

  playNote(freq, durSec) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.14, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(durSec * 1.2, 0.6));

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + Math.max(durSec * 1.25, 0.65));
    harmonic.stop(now + Math.max(durSec * 1.25, 0.65));
  }

  scheduleNext = () => {
    if (!this.isPlaying) return;
    const [freq, beats] = this.melody[this.step % this.melody.length];
    const beatMs = 460;
    const durMs = beats * beatMs;
    this.playNote(freq, durMs / 1000);
    this.step += 1;
    this.timerId = setTimeout(this.scheduleNext, durMs);
  };

  start() {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    this.isPlaying = true;
    this.scheduleNext();
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  destroy() {
    this.pause();
    if (this.ctx && this.ctx.state !== "closed") {
      this.ctx.close().catch(() => {});
    }
  }
}

export default function MusicController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingCustomFile, setUsingCustomFile] = useState(false);
  const audioRef = useRef(null);
  const synthRef = useRef(null);

  useEffect(() => {
    // Check if user placed a custom audio file at customAudioUrl
    let cancelled = false;
    const url = birthdayConfig.audio.customAudioUrl;

    if (url) {
      fetch(url, { method: "HEAD" })
        .then((res) => {
          const contentType = res.headers.get("content-type") || "";
          if (!cancelled && res.ok && !contentType.includes("text/html")) {
            const audio = new Audio(url);
            audio.loop = true;
            audio.volume = birthdayConfig.audio.volume ?? 0.45;
            audioRef.current = audio;
            setUsingCustomFile(true);
          }
        })
        .catch(() => {
          // Gracefully fall back to built-in crystal music-box synth
        });
    }

    synthRef.current = new MusicBoxSynth();

    return () => {
      cancelled = true;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (synthRef.current) {
        synthRef.current.destroy();
      }
    };
  }, []);

  const toggleMusic = async () => {
    if (isPlaying) {
      if (usingCustomFile && audioRef.current) {
        audioRef.current.pause();
      } else {
        synthRef.current?.pause();
      }
      setIsPlaying(false);
      return;
    }

    if (usingCustomFile && audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fallback to synth if custom audio playback fails
      }
    }

    synthRef.current?.start();
    setIsPlaying(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="fixed right-4 top-4 z-40 sm:right-6 sm:top-6"
    >
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause birthday music" : "Play birthday music"}
        title={birthdayConfig.audio.trackTitle}
        className="glass-pill group flex cursor-pointer items-center gap-2.5 rounded-full px-3.5 py-2 text-xs font-medium text-pink-100 shadow-lg transition-all duration-300 hover:border-pink-300/40 hover:bg-white/15 sm:px-4 sm:py-2.5 sm:text-sm"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-pink-300/30 to-purple-400/30 text-pink-200 transition-transform group-hover:scale-105">
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-0.5" />}
        </span>

        <span className="hidden sm:inline">
          {isPlaying ? "Music Playing" : "Play Music"}
        </span>

        {isPlaying ? (
          <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
            <motion.span
              animate={{ height: ["35%", "100%", "45%"] }}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="w-0.5 rounded-full bg-pink-300"
            />
            <motion.span
              animate={{ height: ["90%", "30%", "85%"] }}
              transition={{ duration: 0.55, repeat: Infinity }}
              className="w-0.5 rounded-full bg-purple-300"
            />
            <motion.span
              animate={{ height: ["45%", "95%", "35%"] }}
              transition={{ duration: 0.65, repeat: Infinity }}
              className="w-0.5 rounded-full bg-amber-200"
            />
          </span>
        ) : (
          <Music className="h-3.5 w-3.5 text-purple-200/75 sm:hidden" />
        )}

        <Volume2 className="hidden h-3.5 w-3.5 text-purple-200/70 sm:block" />
      </button>
    </motion.div>
  );
}
