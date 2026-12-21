"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { ensurePointerMemory, getLastPointer } from "@/lib/pointer-memory";

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  /** Vertical speed factor: positive moves slower / trails scroll, negative counter-moves. */
  speed?: number;
  /** Optional maximum pixel travel clamp to keep elements in bounds. */
  maxOffset?: number;
  /** Optional subtle mouse parallax depth in pixels. */
  mouseDepth?: number;
}

/**
 * Exponential smoothing time constant (ms) for pointer-driven motion. The
 * layer covers ~63% of the remaining distance every `POINTER_EASE_MS`, so a
 * sudden pointer jump (entering the window, leaving the header, a page
 * navigation) glides into place instead of snapping.
 */
const POINTER_EASE_MS = 220;
/** Stop animating once the layer is within this many px of its target. */
const SETTLE_EPSILON = 0.05;

/**
 * Lightweight rAF scroll + optional pointer parallax wrapper.
 *
 * - Scroll offset tracks the page 1:1 so it never lags behind scrolling.
 * - Pointer offset is eased toward its target with frame-rate independent
 *   smoothing, so it never jumps when the cursor appears, disappears or
 *   teleports (e.g. re-entering the window from another spot).
 * - When the cursor leaves the window or the tab loses focus, the layer
 *   drifts back to centre instead of freezing at the last known position.
 * - Automatically disables motion when prefers-reduced-motion is set.
 */
export function ParallaxLayer({
  children,
  className = "",
  speed = 0.15,
  maxOffset = 90,
  mouseDepth = 0,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const trackPointer =
      mouseDepth !== 0 && window.matchMedia("(pointer: fine)").matches;

    let rafId = 0;
    let lastTime = 0;
    // Normalised (-1..1) pointer target and the eased value actually rendered.
    // Seed both from the remembered cursor so a freshly navigated page starts
    // where the cursor already is rather than centred-then-snapping.
    ensurePointerMemory();
    const known = getLastPointer();
    const seed = known
      ? {
          x: Math.max(-1, Math.min(1, (known.x / window.innerWidth - 0.5) * 2)),
          y: Math.max(
            -1,
            Math.min(1, (known.y / window.innerHeight - 0.5) * 2),
          ),
        }
      : { x: 0, y: 0 };
    const target = { ...seed };
    const current = { ...seed };
    // Translate Y currently applied, so layout measurement can ignore it.
    let appliedY = 0;

    const computeScrollOffset = () => {
      const rect = el.getBoundingClientRect();
      // getBoundingClientRect includes our own transform; strip it out so the
      // scroll offset depends only on layout and doesn't feed back on itself.
      const elementMid = rect.top - appliedY + rect.height * 0.5;
      const delta = elementMid - window.innerHeight * 0.5;
      return Math.max(-maxOffset, Math.min(maxOffset, delta * speed));
    };

    const frame = (time: number) => {
      rafId = 0;
      const dt = lastTime ? Math.min(64, time - lastTime) : 16;
      lastTime = time;

      let settled = true;
      if (trackPointer) {
        const k = 1 - Math.exp(-dt / POINTER_EASE_MS);
        current.x += (target.x - current.x) * k;
        current.y += (target.y - current.y) * k;
        const remaining =
          Math.max(
            Math.abs(target.x - current.x),
            Math.abs(target.y - current.y),
          ) * Math.abs(mouseDepth);
        if (remaining > SETTLE_EPSILON) {
          settled = false;
        } else {
          current.x = target.x;
          current.y = target.y;
        }
      }

      const scrollY = computeScrollOffset();
      const mx = trackPointer ? current.x * mouseDepth : 0;
      const my = trackPointer ? current.y * mouseDepth : 0;
      appliedY = scrollY + my;
      el.style.transform = `translate3d(${mx.toFixed(2)}px, ${appliedY.toFixed(2)}px, 0)`;

      if (settled) {
        lastTime = 0;
      } else {
        rafId = window.requestAnimationFrame(frame);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(frame);
    };

    const setTarget = (x: number, y: number) => {
      target.x = Math.max(-1, Math.min(1, x));
      target.y = Math.max(-1, Math.min(1, y));
      schedule();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setTarget(
        (e.clientX / window.innerWidth - 0.5) * 2,
        (e.clientY / window.innerHeight - 0.5) * 2,
      );
    };

    // Cursor left the browser viewport (relatedTarget is null) or the tab
    // lost focus: glide back to neutral instead of freezing off-centre.
    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) setTarget(0, 0);
    };
    const onBlur = () => setTarget(0, 0);

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    if (trackPointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerout", onPointerOut, {
        passive: true,
      });
      window.addEventListener("blur", onBlur);
    }

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (trackPointer) {
        window.removeEventListener("pointermove", onPointerMove);
        document.documentElement.removeEventListener(
          "pointerout",
          onPointerOut,
        );
        window.removeEventListener("blur", onBlur);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [speed, maxOffset, mouseDepth]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
