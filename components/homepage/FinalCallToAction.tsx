"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { MagneticButton } from "@/components/motion/MagneticButton";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { OrbitalInfinityArt } from "@/components/scene/OrbitalInfinityArt";

export function FinalCallToAction() {
  const boxRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = boxRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--cta-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--cta-y", `${e.clientY - rect.top}px`);
    el.style.setProperty("--cta-glow", "1");
  };

  const handlePointerLeave = () => {
    const el = boxRef.current;
    if (!el) return;
    el.style.setProperty("--cta-glow", "0");
  };

  return (
    <section
      id="contact"
      className="relative py-20 transition-colors duration-300 md:py-24"
    >
      <div className="container mx-auto px-6">
        <ScrollReveal variant="scale">
          <div
            ref={boxRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative isolate overflow-hidden rounded-3xl border border-sky-400/25 bg-[#060a14] px-6 py-20 text-center text-white shadow-[0_28px_90px_rgba(6,10,20,0.35)] dark:shadow-[0_28px_90px_rgba(0,0,0,0.75)] sm:px-12"
            style={{ "--cta-glow": "0" } as React.CSSProperties}
          >
            {/* Interactive mouse-following radial portal spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
              style={{
                opacity: "var(--cta-glow, 0)",
                background:
                  "radial-gradient(520px circle at var(--cta-x, 50%) var(--cta-y, 50%), rgba(56, 189, 248, 0.22), rgba(0, 108, 221, 0.08) 45%, transparent 72%)",
              }}
            />

            {/* Precision grid & ambient core gradient */}
            <div
              aria-hidden="true"
              className="ir-cyber-grid pointer-events-none absolute inset-0 -z-20 opacity-30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-20"
              style={{
                background:
                  "radial-gradient(ellipse 65% 75% at 50% 50%, rgba(0, 108, 221, 0.28) 0%, rgba(12, 168, 211, 0.1) 45%, transparent 78%)",
              }}
            />

            {/* Parallax rotating orbital infinity rings */}
            <ParallaxLayer
              speed={-0.14}
              maxOffset={55}
              mouseDepth={18}
              className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-45"
            >
              <OrbitalInfinityArt className="h-[135%] w-auto max-w-none" />
            </ParallaxLayer>

            <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-300 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Ready to Deploy
              </span>

              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Let&rsquo;s find the first agent worth building.
              </h2>

              <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
                We&rsquo;ll map where AI fits your business, and where it
                doesn&rsquo;t. No pitch deck required.
              </p>

              <MagneticButton>
                <Link
                  href="/contact"
                  className="ir-btn-sheen group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-brand via-[#0884e6] to-brand-accent px-10 py-3.5 text-base font-semibold text-white shadow-[0_0_32px_rgba(0,108,221,0.5)] ring-1 ring-sky-300/35 transition-all duration-300 hover:shadow-[0_0_46px_rgba(72,216,255,0.65)]"
                >
                  Free Consultation
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
