"use client";

import { type ReactNode, useRef } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Color of the cursor spotlight aura (CSS rgba string). */
  spotlightColor?: string;
  /** Subtle 3D tilt angle in degrees on hover (0 disables tilt). */
  tilt?: number;
}

/**
 * Modern tech card with cursor-tracking radial spotlight glow,
 * luminous border highlight, and optional subtle 3D perspective tilt.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(12, 168, 211, 0.18)",
  tilt = 4,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse") return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--spot-x", `${x}px`);
    el.style.setProperty("--spot-y", `${y}px`);
    el.style.setProperty("--spot-opacity", "1");

    if (tilt > 0) {
      const rx = (y / rect.height - 0.5) * -tilt * 2;
      const ry = (x / rect.width - 0.5) * tilt * 2;
      el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "0");
    if (tilt > 0) {
      el.style.transform =
        "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`ir-spotlight-card relative overflow-hidden transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform ${className}`}
      style={
        {
          "--spot-color": spotlightColor,
          "--spot-opacity": "0",
        } as React.CSSProperties
      }
    >
      {/* Dynamic cursor-tracking surface sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: "var(--spot-opacity, 0)",
          background:
            "radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--spot-color), transparent 65%)",
        }}
      />
      {/* Dynamic cursor-tracking border glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] transition-opacity duration-300"
        style={{
          opacity: "var(--spot-opacity, 0)",
          background:
            "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(72, 216, 255, 0.75), rgba(0, 108, 221, 0.25) 45%, transparent 72%)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      {children}
    </div>
  );
}
