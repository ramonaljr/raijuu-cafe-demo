"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

function canUseFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Scrollcraft magnetic wrapper for PRIMARY CTAs only.
 * Smooth rAF-lerped translation clamped to ±10px, strictly gated to fine pointers
 * and automatically disabled under prefers-reduced-motion.
 */
export function ScrollcraftMagnet({
  children,
  strength = 0.22,
  maxOffset = 10,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  maxOffset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    tx: 0,
    ty: 0,
    cx: 0,
    cy: 0,
    raf: 0,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tick = () => {
      const s = stateRef.current;
      s.cx += (s.tx - s.cx) * 0.16;
      s.cy += (s.ty - s.cy) * 0.16;
      el.style.transform = `translate3d(${s.cx.toFixed(2)}px, ${s.cy.toFixed(2)}px, 0)`;

      if (Math.abs(s.tx - s.cx) > 0.08 || Math.abs(s.ty - s.cy) > 0.08) {
        s.raf = window.requestAnimationFrame(tick);
      } else {
        s.cx = s.tx;
        s.cy = s.ty;
        el.style.transform =
          s.tx === 0 && s.ty === 0
            ? ""
            : `translate3d(${s.tx.toFixed(2)}px, ${s.ty.toFixed(2)}px, 0)`;
        s.raf = 0;
      }
    };

    const start = () => {
      if (!stateRef.current.raf) {
        stateRef.current.raf = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!canUseFinePointer()) return;
      const rect = el.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
      stateRef.current.tx = Math.max(-maxOffset, Math.min(maxOffset, dx));
      stateRef.current.ty = Math.max(-maxOffset, Math.min(maxOffset, dy));
      start();
    };

    const onLeave = () => {
      stateRef.current.tx = 0;
      stateRef.current.ty = 0;
      start();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (stateRef.current.raf) {
        window.cancelAnimationFrame(stateRef.current.raf);
        stateRef.current.raf = 0;
      }
    };
  }, [strength, maxOffset]);

  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/**
 * Scrollcraft spotlight + subtle 3D perspective tilt surface.
 * Tracks pointer smoothly via rAF lerp, sets --sc-mx/--sc-my CSS custom properties,
 * and respects fine-pointer + prefers-reduced-motion gating.
 */
export function ScrollcraftSpotlightCard({
  children,
  className = "",
  tilt = true,
  maxTilt = 3.5,
  spotlightColor = "rgba(180, 52, 24, 0.14)",
  style,
}: {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  maxTilt?: number;
  spotlightColor?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    tmx: 0.5,
    tmy: 0.5,
    mx: 0.5,
    my: 0.5,
    trx: 0,
    try: 0,
    rx: 0,
    ry: 0,
    active: 0,
    tActive: 0,
    raf: 0,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tick = () => {
      const s = stateRef.current;
      s.mx += (s.tmx - s.mx) * 0.16;
      s.my += (s.tmy - s.my) * 0.16;
      s.rx += (s.trx - s.rx) * 0.14;
      s.ry += (s.try - s.ry) * 0.14;
      s.active += (s.tActive - s.active) * 0.14;

      el.style.setProperty("--sc-mx", `${(s.mx * 100).toFixed(1)}%`);
      el.style.setProperty("--sc-my", `${(s.my * 100).toFixed(1)}%`);
      el.style.setProperty("--sc-spot-opacity", s.active.toFixed(3));

      if (tilt) {
        if (
          Math.abs(s.rx) < 0.02 &&
          Math.abs(s.ry) < 0.02 &&
          s.tActive === 0
        ) {
          el.style.transform = "";
        } else {
          el.style.transform = `perspective(1000px) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg)`;
        }
      }

      const settled =
        Math.abs(s.tmx - s.mx) < 0.002 &&
        Math.abs(s.tmy - s.my) < 0.002 &&
        Math.abs(s.trx - s.rx) < 0.02 &&
        Math.abs(s.try - s.ry) < 0.02 &&
        Math.abs(s.tActive - s.active) < 0.01;

      if (!settled) {
        s.raf = window.requestAnimationFrame(tick);
      } else {
        s.raf = 0;
      }
    };

    const start = () => {
      if (!stateRef.current.raf) {
        stateRef.current.raf = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!canUseFinePointer()) return;
      const rect = el.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      stateRef.current.tmx = nx;
      stateRef.current.tmy = ny;
      stateRef.current.tActive = 1;
      if (tilt) {
        stateRef.current.trx = (0.5 - ny) * maxTilt * 2;
        stateRef.current.try = (nx - 0.5) * maxTilt * 2;
      }
      start();
    };

    const onLeave = () => {
      stateRef.current.tActive = 0;
      stateRef.current.trx = 0;
      stateRef.current.try = 0;
      start();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (stateRef.current.raf) {
        window.cancelAnimationFrame(stateRef.current.raf);
        stateRef.current.raf = 0;
      }
    };
  }, [tilt, maxTilt]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${tilt ? "will-change-transform" : ""} ${className}`}
      style={{
        ...style,
        ["--sc-spot-color" as string]: spotlightColor,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: "var(--sc-spot-opacity, 0)",
          background:
            "radial-gradient(26rem 26rem at var(--sc-mx, 50%) var(--sc-my, 50%), var(--sc-spot-color), transparent 72%)",
        }}
      />
      {children}
    </div>
  );
}
