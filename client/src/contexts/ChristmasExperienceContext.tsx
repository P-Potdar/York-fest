import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type ExperiencePreferences = {
  snowfall: boolean;
  soundsEnabled: boolean;
  santaEnabled: boolean;
  festiveCursor: boolean;
  reduceMotion: boolean;
  volume: number;
};

type PreferenceKey = keyof ExperiencePreferences;
type ContextValue = {
  preferences: ExperiencePreferences;
  reducedMotion: boolean;
  setPreference: <K extends PreferenceKey>(key: K, value: ExperiencePreferences[K]) => void;
  /** Santa's greeting. Only ever called from a user gesture; turns sound on if it was muted. */
  greetingPlaying: boolean;
  greetingVisible: boolean;
  playGreeting: () => void;
  stopGreeting: () => void;
};

const STORAGE_KEY = "yorkfest-experience-preferences";
const defaults: ExperiencePreferences = {
  snowfall: true,
  soundsEnabled: false,
  santaEnabled: true,
  festiveCursor: true,
  reduceMotion: false,
  volume: 0.55,
};

function readPreferences(): ExperiencePreferences {
  if (typeof window === "undefined") return defaults;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const saved = JSON.parse(raw) as Partial<ExperiencePreferences>;
    return { ...defaults, ...saved, volume: Math.min(1, Math.max(0, Number(saved.volume ?? defaults.volume))) };
  } catch {
    return defaults;
  }
}

const ExperienceContext = createContext<ContextValue | null>(null);

export function ChristmasExperienceProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState(readPreferences);
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  const [greetingPlaying, setGreetingPlaying] = useState(false);
  const [greetingVisible, setGreetingVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hideTimer = useRef(0);
  const reducedMotion = preferences.reduceMotion || systemReducedMotion;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setSystemReducedMotion(query.matches);
    sync();
    query.addEventListener?.("change", sync);
    return () => query.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      /* storage unavailable */
    }
    document.documentElement.dataset.reducedMotion = String(reducedMotion);
    if (audioRef.current) audioRef.current.volume = preferences.volume;
  }, [preferences, reducedMotion]);

  const stopGreeting = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    window.clearTimeout(hideTimer.current);
    setGreetingPlaying(false);
    setGreetingVisible(false);
  }, []);

  const playGreeting = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio("/santa-greeting.wav");
      audio.preload = "auto";
      audioRef.current = audio;
    }
    const audio = audioRef.current;
    audio.volume = preferences.volume;
    audio.currentTime = 0;
    setPreferences((current) => (current.soundsEnabled ? current : { ...current, soundsEnabled: true }));
    setGreetingVisible(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setGreetingVisible(false), 5200);
    audio.onended = () => setGreetingPlaying(false);
    audio.play().then(() => setGreetingPlaying(true)).catch(() => setGreetingPlaying(false));
  }, [preferences.volume]);

  // Muting always silences a greeting that is in progress.
  useEffect(() => {
    if (!preferences.soundsEnabled && (greetingPlaying || greetingVisible)) stopGreeting();
  }, [preferences.soundsEnabled, greetingPlaying, greetingVisible, stopGreeting]);

  const value = useMemo<ContextValue>(
    () => ({
      preferences,
      reducedMotion,
      setPreference: (key, nextValue) => setPreferences((current) => ({ ...current, [key]: nextValue })),
      greetingPlaying,
      greetingVisible,
      playGreeting,
      stopGreeting,
    }),
    [preferences, reducedMotion, greetingPlaying, greetingVisible, playGreeting, stopGreeting],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useChristmasExperience() {
  const value = useContext(ExperienceContext);
  if (!value) throw new Error("useChristmasExperience must be used inside ChristmasExperienceProvider");
  return value;
}
