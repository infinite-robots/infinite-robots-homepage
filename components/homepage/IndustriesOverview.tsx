"use client";

import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { INDUSTRIES } from "@/lib/site-content";

export function IndustriesOverview() {
  return (
    <section
      id="industries"
      className="relative scroll-mt-32 overflow-hidden border-y border-zinc-200/80 bg-zinc-50/75 py-24 transition-colors duration-300 dark:border-white/10 dark:bg-[#090f1d] md:py-28"
    >
      {/* Parallax atmospheric accent */}
      <ParallaxLayer
        speed={0.14}
        maxOffset={75}
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-brand/10 blur-3xl dark:bg-brand/15"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      <div className="container relative mx-auto flex flex-col gap-14 px-6">
        <ScrollReveal className="flex max-w-3xl flex-col gap-3">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-brand-strong dark:text-brand-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent shadow-[0_0_8px_#0ca8d3]" />
            Industries
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Built for industries where getting it right matters.
          </h2>
          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Regulated data, dense documents, and complex technical processes are
            where generic AI tools fall short, and where a well-engineered agent
            pays for itself.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {INDUSTRIES.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <ScrollReveal
                key={industry.title}
                delay={index * 65}
                className="h-full"
              >
                <SpotlightCard
                  className="group h-full rounded-2xl border border-zinc-200/90 bg-white/95 shadow-sm hover:border-brand-accent/45 hover:shadow-[0_18px_48px_rgba(0,108,221,0.1)] dark:border-white/10 dark:bg-[#0d1527]/85 dark:hover:border-sky-400/35"
                  spotlightColor="rgba(0, 108, 221, 0.14)"
                  tilt={3}
                >
                  <article className="relative flex h-full flex-col gap-4 p-7">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand-strong transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white group-hover:shadow-[0_0_20px_rgba(0,108,221,0.45)] dark:border-sky-400/20 dark:bg-brand-accent/15 dark:text-[#48d8ff] dark:group-hover:bg-brand-accent dark:group-hover:text-[#060a14]">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                          {industry.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
                        SEC.{String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {industry.summary}
                    </p>

                    <ul className="mt-auto space-y-2.5 border-t border-zinc-100 pt-4 text-sm text-zinc-700 dark:border-white/10 dark:text-zinc-300">
                      {industry.examples.map((example) => (
                        <li
                          key={example}
                          className="flex gap-2.5 leading-relaxed transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-100"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent shadow-[0_0_6px_rgba(12,168,211,0.7)]"
                          />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </article>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
