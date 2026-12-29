"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "outgrow-sound";
const HOVER_SELECTOR =
  'a[href], button:not(:disabled), summary, [role="tab"]:not([aria-disabled="true"]), [role="button"]:not([aria-disabled="true"])';
const CLICK_SELECTOR =
  'a[href], button:not(:disabled), summary, [role="tab"]:not([aria-disabled="true"]), [role="button"]:not([aria-disabled="true"])';

type SoundContextValue = {
  enabled: boolean;
  toggle: () => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used within SoundProvider");
  }
  return context;
}

function readStoredPreference() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

function storePreference(enabled: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Storage can be blocked; the in-memory choice still works for this visit.
  }
}

type ToneSpec = {
  frequency: number;
  endFrequency?: number;
  duration: number;
  peak: number;
  type: OscillatorType;
  delay?: number;
};

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);
  const restoreTimerRef = useRef<number | null>(null);
  const contextRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (contextRef.current) return contextRef.current;
    try {
      const AudioContextCtor =
        window.AudioContext ??
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) return null;
      contextRef.current = new AudioContextCtor();
      return contextRef.current;
    } catch {
      return null;
    }
  }, []);

  const playTones = useCallback((tones: readonly ToneSpec[]) => {
    const context = contextRef.current;
    if (!context || context.state !== "running") return;

    const now = context.currentTime;

    for (const tone of tones) {
      try {
        const start = now + (tone.delay ?? 0);
        const end = start + tone.duration;
        const oscillator = context.createOscillator();
        const gain = context.createGain();

        oscillator.type = tone.type;
        oscillator.frequency.setValueAtTime(tone.frequency, start);
        if (tone.endFrequency) {
          oscillator.frequency.exponentialRampToValueAtTime(tone.endFrequency, end);
        }

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(tone.peak, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, end);

        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(start);
        oscillator.stop(end + 0.02);
        oscillator.onended = () => {
          oscillator.disconnect();
          gain.disconnect();
        };
      } catch {
        // Ignore individual tone failures; sound is an enhancement only.
      }
    }
  }, []);

  const play = useCallback(
    (kind: "hover" | "click" | "on" | "off") => {
      if (kind === "hover") {
        playTones([
          { frequency: 820, endFrequency: 940, duration: 0.045, peak: 0.018, type: "sine" },
        ]);
        return;
      }

      if (kind === "click") {
        playTones([
          { frequency: 520, endFrequency: 430, duration: 0.075, peak: 0.04, type: "triangle" },
        ]);
        return;
      }

      if (kind === "on") {
        playTones([
          { frequency: 587.33, duration: 0.09, peak: 0.045, type: "sine" },
          { frequency: 880, duration: 0.12, peak: 0.04, type: "sine", delay: 0.075 },
        ]);
        return;
      }

      playTones([{ frequency: 440, endFrequency: 330, duration: 0.1, peak: 0.035, type: "sine" }]);
    },
    [playTones],
  );

  useEffect(() => {
    if (!readStoredPreference()) return;
    enabledRef.current = true;
    restoreTimerRef.current = window.setTimeout(() => {
      restoreTimerRef.current = null;
      setEnabled(true);
    }, 0);
    return () => {
      if (restoreTimerRef.current !== null) {
        window.clearTimeout(restoreTimerRef.current);
        restoreTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    const onPointerDown = () => {
      if (!enabledRef.current) return;
      const context = getAudioContext();
      if (context && context.state === "suspended") {
        void context.resume().catch(() => {});
      }
    };

    const onPointerOver = (event: PointerEvent) => {
      if (!enabledRef.current || !finePointer.matches) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const interactive = target.closest(HOVER_SELECTOR);
      if (!interactive) return;
      const related = event.relatedTarget;
      if (related instanceof Node && interactive.contains(related)) return;
      play("hover");
    };

    const onClick = (event: MouseEvent) => {
      if (!enabledRef.current) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const interactive = target.closest(CLICK_SELECTOR);
      if (!interactive) return;
      if (
        interactive.hasAttribute("data-sound-toggle") ||
        interactive.hasAttribute("data-sound-skip")
      ) {
        return;
      }
      play("click");
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true, capture: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("pointerdown", onPointerDown, { capture: true });
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("click", onClick, true);
    };
  }, [getAudioContext, play]);

  useEffect(() => {
    return () => {
      const context = contextRef.current;
      contextRef.current = null;
      if (context && context.state !== "closed") {
        void context.close().catch(() => {});
      }
    };
  }, []);

  const toggle = useCallback(() => {
    if (restoreTimerRef.current !== null) {
      window.clearTimeout(restoreTimerRef.current);
      restoreTimerRef.current = null;
    }
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    storePreference(next);

    if (next) {
      const context = getAudioContext();
      if (!context) return;
      if (context.state === "suspended") {
        void context
          .resume()
          .then(() => play("on"))
          .catch(() => {});
      } else {
        play("on");
      }
      return;
    }

    play("off");
  }, [getAudioContext, play]);

  return <SoundContext.Provider value={{ enabled, toggle }}>{children}</SoundContext.Provider>;
}
