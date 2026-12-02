import confetti from "canvas-confetti";

const PALETTE = ["#ffb3d9", "#d9b8ff", "#ffd2b8", "#ffffff", "#f48fb1", "#ce93d8"];

export function fireBirthdayConfetti() {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  // Dual side cannons + center burst
  confetti({
    particleCount: 90,
    spread: 85,
    origin: { y: 0.58 },
    colors: PALETTE,
    scalar: 1.05,
    ticks: 260,
  });

  setTimeout(() => {
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 60,
      origin: { x: 0.05, y: 0.7 },
      colors: PALETTE,
      ticks: 240,
    });
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 60,
      origin: { x: 0.95, y: 0.7 },
      colors: PALETTE,
      ticks: 240,
    });
  }, 220);
}

export function fireWishConfetti() {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  confetti({
    particleCount: 110,
    spread: 110,
    startVelocity: 42,
    origin: { y: 0.55 },
    colors: ["#fff4d6", "#ffb3d9", "#d9b8ff", "#ffd2b8", "#ffffff"],
    ticks: 280,
  });

  setTimeout(() => {
    confetti({
      particleCount: 60,
      spread: 130,
      startVelocity: 30,
      origin: { y: 0.45 },
      colors: PALETTE,
    });
  }, 320);
}

export function fireSparkleBurst(xRatio = 0.5, yRatio = 0.5) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  confetti({
    particleCount: 42,
    spread: 72,
    startVelocity: 26,
    origin: { x: xRatio, y: yRatio },
    colors: PALETTE,
    scalar: 0.85,
    ticks: 160,
  });
}
