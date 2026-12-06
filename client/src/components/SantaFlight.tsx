import { useEffect, useRef } from "react";
import { useChristmasExperience } from "@/contexts/ChristmasExperienceContext";
import { SantaSleigh } from "@/components/Art";

/**
 * A dedicated "sky" lane inside the sticky header. The sleigh flies left to right as the
 * visitor scrolls. It lives in its own strip, so it can never cover page content on any device.
 */
export default function SantaFlight() {
  const sleighRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLSpanElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);
  const { preferences, reducedMotion } = useChristmasExperience();
  const active = preferences.santaEnabled;

  useEffect(() => {
    const lane = laneRef.current;
    const sleigh = sleighRef.current;
    const trail = trailRef.current;
    if (!lane || !sleigh || !trail || !active) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      const travel = Math.max(0, lane.clientWidth - sleigh.offsetWidth);
      sleigh.style.transform = `translate3d(${progress * travel}px,0,0)`;
      trail.style.transform = `scaleX(${progress})`;
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const onVisibility = () => lane.classList.toggle("is-paused", document.visibilityState !== "visible");
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      document.removeEventListener("visibilitychange", onVisibility);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [active]);

  return (
    <div ref={laneRef} className={`sky-lane${active ? "" : " is-off"}${reducedMotion ? " is-still" : ""}`} aria-hidden="true">
      <span ref={trailRef} className="sky-trail" />
      <div ref={sleighRef} className="sky-sleigh"><SantaSleigh /></div>
    </div>
  );
}
