import { useEffect, useRef, useState } from "react";
import { useChristmasExperience } from "@/contexts/ChristmasExperienceContext";

export default function SwarmLoader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const { reducedMotion } = useChristmasExperience();

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    const progressTimer = window.setInterval(() => {
      setProgress((value) => Math.min(100, value + 5));
    }, 90);
    const closeTimer = window.setTimeout(() => setVisible(false), 2250);
    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(closeTimer);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let start = performance.now();
    let frame = 0;
    const particles = Array.from({ length: 220 }, () => ({
      x: Math.random(),
      y: Math.random(),
      seed: Math.random() * Math.PI * 2,
      size: 0.7 + Math.random() * 2,
      gold: Math.random() > 0.72,
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const draw = (time: number) => {
      const elapsed = time - start;
      const phase = Math.min(1, elapsed / 980);
      const scatter = Math.max(0, Math.min(1, (elapsed - 1370) / 690));
      context.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        const targetY = 0.24 + ((index * 0.61803398875) % 1) * 0.54;
        const halfWidth = 0.035 + (targetY - 0.18) * 0.48;
        const targetX = 0.5 + (Math.sin(index * 31.77) * 0.5) * halfWidth;
        const scatterX = Math.sin(particle.seed * 1.7) * 0.55 * scatter;
        const scatterY = Math.cos(particle.seed * 2.3) * 0.55 * scatter;
        const ease = scatter > 0 ? 0.085 : 0.025 + phase * 0.11;
        particle.x += (targetX + scatterX - particle.x) * ease;
        particle.y += (targetY + scatterY - particle.y) * ease;

        const flicker = (0.55 + Math.sin(time * 0.004 + particle.seed) * 0.32) * (1 - scatter * 0.74);
        context.beginPath();
        context.fillStyle = particle.gold
          ? `rgba(226, 192, 116, ${flicker})`
          : `rgba(250, 245, 223, ${flicker * 0.85})`;
        context.shadowColor = particle.gold ? "#d8b15d" : "#f5edcf";
        context.shadowBlur = particle.size * 4;
        context.arc(particle.x * width, particle.y * height, particle.size, 0, Math.PI * 2);
        context.fill();
      });
      context.shadowBlur = 0;
      frame = window.requestAnimationFrame(draw);
    };
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [visible, reducedMotion]);

  if (!visible || reducedMotion) return null;

  return (
    <div className="swarm-loader" role="status" aria-live="polite" aria-label={`Gathering festive lights, ${progress}%`}>
      <canvas ref={canvasRef} className="swarm-canvas" aria-hidden="true" />
      <div className="swarm-copy">
        <span className="swarm-kicker">A little festive magic</span>
        <span className="swarm-name">Christmas Week <em>2026</em></span>
        <span className="swarm-progress"><span style={{ width: `${progress}%` }} /></span>
        <span className="swarm-percent">Gathering the little moments · {progress}%</span>
      </div>
    </div>
  );
}
