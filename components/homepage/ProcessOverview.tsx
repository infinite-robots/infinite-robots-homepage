"use client";

import { useEffect, useRef, useState } from "react";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

const STEPS = [
  {
    phase: "01",
    tag: "DISCOVERY",
    title: "Discover & Map",
    description:
      "We learn how your business runs and pinpoint where agents and automation will have the biggest measurable impact, and where they won't.",
  },
  {
    phase: "02",
    tag: "PROTOTYPE",
    title: "Prototype & Evaluate",
    description:
      "We build a working prototype fast, then prove it against your real data with evals before you commit to a full build.",
  },
  {
    phase: "03",
    tag: "HARDEN",
    title: "Harden & Ship",
    description:
      "We add the harness: permissions, guardrails, human approvals, and monitoring. Then we deploy into your environment.",
  },
  {
    phase: "04",
    tag: "OPERATE",
    title: "Operate & Improve",
    description:
      "We monitor, tune, and upgrade models as the landscape shifts, so your AI keeps getting better instead of drifting.",
  },
];

export function ProcessOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.25);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      const id = window.requestAnimationFrame(() => setScrollProgress(1));
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const start = window.innerHeight * 0.82;
      const end = window.innerHeight * 0.22;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      setScrollProgress(Math.min(1, Math.max(0.12, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative overflow-hidden border-y border-zinc-200/80 bg-zinc-50/60 py-24 transition-colors duration-300 dark:border-white/10 dark:bg-[#090f1d] md:py-28"
    >
      <div className="container relative mx-auto flex flex-col gap-12 px-6">
        <ScrollReveal className="flex flex-col gap-3">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-brand-strong dark:text-brand-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent shadow-[0_0_8px_#0ca8d3]" />
            How We Work
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            From first idea to agents in production.
          </h2>
        </ScrollReveal>

        {/* Scroll-driven laser timeline beam (desktop) */}
        <div
          aria-hidden="true"
          className="relative hidden h-[3px] w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10 md:block"
        >
          <div
            className="h-full origin-left rounded-full bg-linear-to-r from-brand via-brand-accent to-[#48d8ff] shadow-[0_0_16px_rgba(72,216,255,0.85)] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${scrollProgress.toFixed(3)})` }}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((step, index) => {
            const threshold = (index + 0.35) / STEPS.length;
            const isLit = scrollProgress >= threshold;
            return (
              <ScrollReveal
                key={step.title}
                delay={index * 80}
                className="h-full"
              >
                <SpotlightCard
                  className={`group h-full rounded-2xl border bg-white/95 p-7 shadow-sm transition-all duration-300 dark:bg-[#0d1527]/85 ${
                    isLit
                      ? "border-brand-accent/45 shadow-[0_12px_36px_rgba(12,168,211,0.12)] dark:border-sky-400/40"
                      : "border-zinc-200/90 dark:border-white/10"
                  }`}
                  spotlightColor="rgba(12, 168, 211, 0.15)"
                  tilt={3}
                >
                  <div className="flex h-full flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-sm font-bold transition-all duration-500 ${
                          isLit
                            ? "border-brand-accent/50 bg-linear-to-br from-brand to-brand-accent text-white shadow-[0_0_20px_rgba(72,216,255,0.45)]"
                            : "border-zinc-200 bg-zinc-100 text-zinc-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400"
                        }`}
                      >
                        {step.phase}
                      </span>
                      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-zinc-400 transition-colors group-hover:text-brand-accent dark:text-zinc-500 dark:group-hover:text-sky-300">
                        {step.tag}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                      {step.title}
                    </h3>

                    <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {step.description}
                    </p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
