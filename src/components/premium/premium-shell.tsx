"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig, useReducedMotion } from "motion/react";

const SafeReducedMotionContext = createContext<boolean>(false);

/**
 * Hydration-safe reduced-motion hook.
 * Always returns `false` on SSR and during initial hydration, then switches to
 * the user's real OS `prefers-reduced-motion` preference after mount so React
 * never emits a hydration mismatch (#418).
 */
export function useSafeReducedMotion(): boolean {
  return useContext(SafeReducedMotionContext);
}

export function PremiumShell({ children }: { children: ReactNode }) {
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const reducedMotion = mounted ? Boolean(rawReducedMotion) : false;

  return (
    <SafeReducedMotionContext.Provider value={reducedMotion}>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-canvas text-ink antialiased">
          {children}
        </div>
      </MotionConfig>
    </SafeReducedMotionContext.Provider>
  );
}
