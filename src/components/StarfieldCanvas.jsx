import { useEffect, useRef } from "react";

/**
 * Full-screen ambient celestial canvas:
 * Renders ~1,800 slow-drifting glowing particles on desktop (~750 on mobile)
 * plus twinkling celestial stars and subtle pointer/scroll parallax.
 */
export default function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pointerX = 0;
    let pointerY = 0;
    let scrollY = window.scrollY;

    const COLORS = [
      "255, 255, 255",
      "255, 190, 226",
      "224, 188, 255",
      "255, 214, 186",
    ];

    const isMobile = width < 768;
    const dustCount = isMobile ? 750 : 1850;
    const starCount = isMobile ? 65 : 130;

    let dust = [];
    let stars = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      dust = Array.from({ length: dustCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.35,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -(Math.random() * 0.16 + 0.03),
        depth: Math.random() * 0.85 + 0.15,
        alpha: Math.random() * 0.55 + 0.18,
        twinkleOffset: Math.random() * Math.PI * 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 1.1,
        depth: Math.random() * 0.6 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.008,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    resize();
    seedParticles();

    const onResize = () => {
      resize();
      seedParticles();
    };

    const onMouseMove = (e) => {
      pointerX = (e.clientX / width - 0.5) * 26;
      pointerY = (e.clientY / height - 0.5) * 26;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.016;

      // Render thousands of tiny glowing stardust particles efficiently
      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -4) p.y = height + 4;
          if (p.x < -4) p.x = width + 4;
          if (p.x > width + 4) p.x = -4;
        }

        const px = (p.x - pointerX * p.depth + width) % width;
        const py =
          (((p.y - scrollY * 0.08 * p.depth - pointerY * p.depth) % height) + height) %
          height;

        const twinkle = 0.72 + 0.28 * Math.sin(time * 1.4 + p.twinkleOffset);
        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render larger four-point twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReduced) {
          s.phase += s.speed;
        }
        const glow = 0.45 + 0.55 * Math.sin(s.phase);
        const sx = (s.x - pointerX * s.depth * 1.4 + width) % width;
        const sy =
          (((s.y - scrollY * 0.12 * s.depth - pointerY * s.depth) % height) + height) %
          height;

        ctx.save();
        ctx.translate(sx, sy);
        ctx.fillStyle = `rgba(${s.color}, ${(0.85 * glow).toFixed(3)})`;
        ctx.shadowColor = `rgba(${s.color}, 0.85)`;
        ctx.shadowBlur = 8;

        const r = s.size * (0.75 + glow * 0.45);
        ctx.beginPath();
        ctx.moveTo(0, -r * 2);
        ctx.quadraticCurveTo(0, 0, r * 2, 0);
        ctx.quadraticCurveTo(0, 0, 0, r * 2);
        ctx.quadraticCurveTo(0, 0, -r * 2, 0);
        ctx.quadraticCurveTo(0, 0, 0, -r * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReduced) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Deep royal purple cosmic gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 18% 15%, rgba(110, 44, 168, 0.42) 0%, transparent 45%), radial-gradient(circle at 82% 28%, rgba(214, 96, 164, 0.22) 0%, transparent 45%), radial-gradient(circle at 50% 85%, rgba(92, 42, 150, 0.34) 0%, transparent 55%), linear-gradient(180deg, #0b0318 0%, #17082e 45%, #1d0c38 75%, #0c041a 100%)",
        }}
      />
      {/* Soft ambient bokeh blobs */}
      <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-purple-500/15 blur-[130px]" />
      <div className="absolute -right-24 top-1/2 h-96 w-96 rounded-full bg-pink-400/12 blur-[140px]" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-amber-200/10 blur-[120px]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
