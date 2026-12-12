"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { SERVICES } from "@/lib/site-content";

export function ServicesOverview() {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-24 transition-colors duration-300 md:py-28"
    >
      {/* Subtle tech dot-matrix & parallax ambient glow */}
      <div
        aria-hidden="true"
        className="ir-dot-matrix pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000_20%,transparent_100%)]"
      />
      <ParallaxLayer
        speed={-0.12}
        maxOffset={70}
        className="pointer-events-none absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full bg-brand-accent/10 blur-3xl dark:bg-brand-accent/15"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      <div className="container relative mx-auto px-6">
        <div className="flex flex-col gap-14">
          <ScrollReveal className="flex max-w-2xl flex-col gap-3">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-brand-strong dark:text-brand-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent shadow-[0_0_8px_#0ca8d3]" />
              What We Do
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              We help businesses put AI to work, the right way.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <ScrollReveal
                  key={service.id}
                  delay={index * 70}
                  className="h-full"
                >
                  <SpotlightCard
                    className="group h-full rounded-2xl border border-zinc-200/90 bg-white/90 shadow-sm backdrop-blur-sm hover:border-brand-accent/45 hover:shadow-[0_18px_48px_rgba(0,108,221,0.12)] dark:border-white/10 dark:bg-[#0c1426]/80 dark:hover:border-sky-400/35 dark:hover:shadow-[0_20px_54px_rgba(12,168,211,0.14)]"
                    spotlightColor="rgba(12, 168, 211, 0.14)"
                    tilt={3.5}
                  >
                    <Link
                      href={`/services#${service.id}`}
                      className="relative flex h-full flex-col p-8"
                    >
                      {/* Top row: glowing icon housing + monospace index */}
                      <div className="mb-6 flex items-start justify-between gap-4">
                        <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl border border-brand/20 bg-linear-to-br from-brand to-brand-accent text-white shadow-[0_8px_22px_rgba(0,108,221,0.28)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_26px_rgba(72,216,255,0.55)]">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-semibold tracking-[0.2em] text-zinc-400 transition-colors group-hover:text-brand-accent dark:text-zinc-500 dark:group-hover:text-sky-300">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-brand-strong dark:text-zinc-100 dark:group-hover:text-white">
                        {service.title}
                      </h3>

                      <p className="mt-3 flex-1 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {service.summary}
                      </p>

                      <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-strong transition-colors group-hover:text-brand dark:text-brand-accent dark:group-hover:text-[#48d8ff]">
                        Learn more
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                        />
                      </span>

                      {/* Bottom glowing hover accent rail */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] scale-x-0 bg-linear-to-r from-brand via-[#48d8ff] to-brand-accent transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </Link>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
