import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Check, Music2, Settings2, Volume2, VolumeX, X } from "lucide-react";
import { useChristmasExperience } from "@/contexts/ChristmasExperienceContext";

type BellBurst = { id: number; x: number; y: number };

function playBell(volume: number) {
  const AudioContextConstructor = window.AudioContext;
  if (!AudioContextConstructor) return;
  const audio = new AudioContextConstructor();
  const now = audio.currentTime;
  [880, 1320].forEach((frequency, index) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    const level = Math.max(0.0001, volume * (index === 0 ? 0.12 : 0.055));
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(level, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.5);
  });
  void audio.resume();
  window.setTimeout(() => void audio.close(), 650);
}

function FestiveCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { preferences, reducedMotion } = useChristmasExperience();

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    if (!preferences.festiveCursor || reducedMotion || !finePointer.matches) return;
    const cursor = cursorRef.current;
    if (!cursor) return;
    document.body.classList.add("festive-cursor-enabled");
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (frame) window.cancelAnimationFrame(frame);
      const x = event.clientX;
      const y = event.clientY;
      frame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cursor.style.opacity = "1";
        const target = document.elementFromPoint(x, y);
        cursor.classList.toggle("is-hovering", Boolean(target?.closest("a,button,[role=button],summary")));
        cursor.style.setProperty("--trail-x", `${-7 + Math.sin(x * 0.02) * 3}px`);
        cursor.style.setProperty("--trail-y", `${9 + Math.cos(y * 0.02) * 3}px`);
      });
    };
    const leave = () => { cursor.style.opacity = "0"; };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.body.classList.remove("festive-cursor-enabled");
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [preferences.festiveCursor, reducedMotion]);

  return <div ref={cursorRef} className="festive-cursor" aria-hidden="true"><span className="festive-cursor-flake">❄</span><i className="cursor-sparkle cursor-sparkle--one">✦</i><i className="cursor-sparkle cursor-sparkle--two">·</i></div>;
}

function SettingRow({ label, description, checked, onToggle }: { label: string; description: string; checked: boolean; onToggle: () => void }) {
  return (
    <div className="setting-row">
      <div><strong>{label}</strong><span>{description}</span></div>
      <button className={`setting-switch${checked ? " is-on" : ""}`} type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onToggle}><span /></button>
    </div>
  );
}

export function ExperienceControls() {
  const { preferences, reducedMotion, setPreference, greetingPlaying, greetingVisible, playGreeting, stopGreeting } = useChristmasExperience();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <FestiveCursor />
      <BellEffects />
      {greetingVisible && (
        <div className="greeting-bubble" role="status" aria-live="polite">
          <span className="greeting-bubble-text">Ho! Ho! Ho! Merry Christmas!</span>
          <button type="button" className="greeting-mute" onClick={() => { stopGreeting(); setPreference("soundsEnabled", false); }} aria-label="Mute Santa and all Christmas sounds"><VolumeX size={16} aria-hidden="true" /> Mute</button>
        </div>
      )}
      <button id="experience-settings-toggle" className="experience-settings-toggle" type="button" aria-expanded={open} aria-controls={open ? "experience-settings" : undefined} onClick={() => setOpen((value) => !value)}><Settings2 size={18} aria-hidden="true" /><span>{open ? "Close settings" : "Christmas settings"}</span></button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.section id="experience-settings" className="experience-panel" role="dialog" aria-label="Christmas experience settings" initial={reducedMotion ? false : { opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }} transition={{ duration: reducedMotion ? 0 : 0.18 }}>
            <div className="experience-panel-heading"><div><span className="experience-panel-kicker">Make it yours</span><h2>Christmas settings</h2></div><button className="panel-close" type="button" aria-label="Close settings" onClick={() => setOpen(false)}><X size={18} aria-hidden="true" /></button></div>
            <SettingRow label="Snowfall" description="Soft snow across the page" checked={preferences.snowfall} onToggle={() => setPreference("snowfall", !preferences.snowfall)} />
            <SettingRow label="Christmas sounds" description="Gentle bells and Santa’s greeting" checked={preferences.soundsEnabled} onToggle={() => setPreference("soundsEnabled", !preferences.soundsEnabled)} />
            <SettingRow label="Santa animation" description="Sleigh that flies along as you scroll" checked={preferences.santaEnabled} onToggle={() => setPreference("santaEnabled", !preferences.santaEnabled)} />
            <SettingRow label="Festive cursor" description="Snowflake pointer (desktop only)" checked={preferences.festiveCursor} onToggle={() => setPreference("festiveCursor", !preferences.festiveCursor)} />
            <SettingRow label="Reduced motion" description="Pause decorative movement" checked={preferences.reduceMotion} onToggle={() => setPreference("reduceMotion", !preferences.reduceMotion)} />
            <label className="volume-setting"><span><Volume2 size={15} aria-hidden="true" /> Sound volume</span><input type="range" min="0" max="1" step="0.05" value={preferences.volume} aria-label="Sound volume" onChange={(event) => setPreference("volume", Number(event.target.value))} /></label>
            <button className="santa-greeting-button" type="button" onClick={() => playGreeting()} aria-label={greetingPlaying ? "Santa greeting is playing" : "Play Santa's greeting"}><span className="greeting-icon"><Volume2 size={17} aria-hidden="true" /></span><span><strong>{greetingPlaying ? "Ho! Ho! Ho!" : "Hear Santa’s greeting"}</strong><small>Plays “Ho! Ho! Ho! Merry Christmas!” and turns sound on</small></span><span className="greeting-play">{greetingPlaying ? <Check size={16} aria-hidden="true" /> : <Music2 size={16} aria-hidden="true" />}</span></button>
            <p className="experience-footnote">Your choices are saved for this browser session. Audio plays only after you choose to enable sound or play the greeting.</p>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

function BellEffects() {
  const { preferences, reducedMotion } = useChristmasExperience();
  const [bursts, setBursts] = useState<BellBurst[]>([]);
  const lastBellAt = useRef(0);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !event.isPrimary || event.button !== 0) return;
      if (target.closest("form,input,textarea,select,[contenteditable=true],[data-no-bell],.experience-panel,.experience-settings-toggle,.music-toggle,.greeting-bubble")) return;
      if (!target.closest("a,button,[role=button],summary,.event-card,[data-bell]")) return;
      const now = Date.now();
      if (now - lastBellAt.current < 850) return;
      lastBellAt.current = now;
      const burst = { id: now, x: event.clientX, y: event.clientY };
      setBursts((current) => [...current.slice(-1), burst]);
      window.setTimeout(() => setBursts((current) => current.filter((item) => item.id !== burst.id)), 850);
      if (preferences.soundsEnabled) playBell(preferences.volume);
    };
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [preferences.soundsEnabled, preferences.volume]);

  return <div className="bell-effects" aria-hidden="true">{bursts.map((burst) => <span className={`bell-burst${reducedMotion ? " is-static" : ""}`} key={burst.id} style={{ left: burst.x, top: burst.y }}><Bell size={20} /><i>✦</i></span>)}</div>;
}
