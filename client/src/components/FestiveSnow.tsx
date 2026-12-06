import { useEffect, useRef } from "react";
import { useChristmasExperience } from "@/contexts/ChristmasExperienceContext";

/** Lightweight decorative snow; pointer and scroll gently influence its drift. */
export default function FestiveSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { preferences, reducedMotion } = useChristmasExperience();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context || !preferences.snowfall || reducedMotion) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let previousScroll = window.scrollY;
    let scrollKick = 0;
    let pointerX = window.innerWidth * 0.5;
    const flakes = Array.from({ length: window.innerWidth < 700 ? 32 : 58 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: 0.7 + Math.random() * 2,
      speed: 0.22 + Math.random() * 0.85,
      sway: Math.random() * Math.PI * 2,
      opacity: 0.16 + Math.random() * 0.38,
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const onPointer = (event: PointerEvent) => {
      pointerX = event.clientX;
    };
    const onScroll = () => {
      const current = window.scrollY;
      scrollKick = Math.max(-1.5, Math.min(1.5, (current - previousScroll) * 0.045));
      previousScroll = current;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const pointerWind = ((pointerX / Math.max(width, 1)) - 0.5) * 0.62;
      flakes.forEach((flake) => {
        flake.sway += 0.012;
        flake.x += Math.sin(flake.sway) * 0.22 + pointerWind + scrollKick;
        flake.y += flake.speed + Math.max(0, scrollKick) * 0.25;
        if (flake.y > height + 8) {
          flake.y = -8;
          flake.x = Math.random() * width;
        }
        if (flake.x < -8) flake.x = width + 8;
        if (flake.x > width + 8) flake.x = -8;
        context.beginPath();
        context.fillStyle = `rgba(255, 249, 230, ${flake.opacity})`;
        context.shadowColor = "rgba(244, 220, 161, 0.35)";
        context.shadowBlur = 5;
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
      });
      context.shadowBlur = 0;
      scrollKick *= 0.94;
      frame = window.requestAnimationFrame(draw);
    };
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      context.clearRect(0, 0, width, height);
    };
  }, [preferences.snowfall, reducedMotion]);

  if (!preferences.snowfall || reducedMotion) return null;
  return <canvas ref={canvasRef} className="snow-canvas" aria-hidden="true" />;
}
