"use client";

import { type ReactNode, useEffect, useRef } from "react";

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
 * Lightweight rAF scroll + optional pointer parallax wrapper.
 * Automatically disables motion when prefers-reduced-motion is set.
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

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const apply = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.5;
      const elementMid = rect.top + rect.height * 0.5;
      const delta = elementMid - viewportMid;
      const scrollY = Math.max(-maxOffset, Math.min(maxOffset, delta * speed));
      const mx = mouseDepth && finePointer ? pointerX * mouseDepth : 0;
      const my = mouseDepth && finePointer ? pointerY * mouseDepth : 0;
      el.style.transform = `translate3d(${mx.toFixed(1)}px, ${(scrollY + my).toFixed(1)}px, 0)`;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
      schedule();
    };

    apply();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    if (mouseDepth && finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (mouseDepth && finePointer) {
        window.removeEventListener("pointermove", onPointerMove);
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
