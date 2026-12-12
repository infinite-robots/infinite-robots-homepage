"use client";

import { Check, Cpu, ShieldCheck } from "lucide-react";
import Image from "next/image";

import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

const POINTS = [
  "Senior engineers who ship production systems, not prompt tinkerers.",
  "Model-agnostic: the right model for the job, not one we resell.",
  "Evals and monitoring on everything we build, so you can see it works.",
  "Clear, plain-English communication at every step.",
  "Long-term support after launch, so your systems stay reliable as you grow.",
];

export function WhyChoose() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden py-24 transition-colors duration-300 md:py-28"
    >
      <div
        aria-hidden="true"
        className="ir-dot-matrix pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_70%_70%_at_70%_50%,#000_25%,transparent_100%)]"
      />

      <div className="container relative mx-auto px-6">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)] md:items-center">
          <div className="flex flex-col gap-8">
            <ScrollReveal className="flex flex-col gap-3">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-brand-strong dark:text-brand-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent shadow-[0_0_8px_#0ca8d3]" />
                Why Businesses Choose Infinite Robots
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
                AI that holds up after the demo.
              </h2>
            </ScrollReveal>

            <ul className="flex flex-col gap-3.5 text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
              {POINTS.map((point, index) => (
                <ScrollReveal key={point} delay={index * 70}>
                  <li className="group flex items-start gap-4 rounded-xl border border-transparent px-3 py-2.5 transition-all duration-300 hover:border-brand/20 hover:bg-brand/[0.04] dark:hover:border-sky-400/25 dark:hover:bg-sky-400/[0.06]">
                    <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-brand/25 bg-brand/10 text-brand-strong transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white group-hover:shadow-[0_0_14px_rgba(0,108,221,0.5)] dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-[#48d8ff] dark:group-hover:bg-brand-accent dark:group-hover:text-[#060a14]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="transition-colors group-hover:text-zinc-900 dark:group-hover:text-white">
                      {point}
                    </span>
                  </li>
                </ScrollReveal>
              ))}
            </ul>
          </div>

          {/* Bespoke 3D Cyber Automaton Artwork in interactive Parallax + 3D Tilt HUD Frame */}
          <ScrollReveal variant="scale" delay={120}>
            <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-4">
              {/* Ambient parallax back-glow */}
              <ParallaxLayer
                speed={0.14}
                maxOffset={50}
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-linear-to-tr from-brand/30 via-brand-accent/25 to-transparent blur-3xl"
              >
                <div className="h-full w-full" />
              </ParallaxLayer>

              <SpotlightCard
                className="group relative w-full rounded-3xl border border-sky-400/30 bg-[#070c18] p-2.5 shadow-[0_28px_80px_rgba(6,10,20,0.45)] dark:shadow-[0_28px_90px_rgba(0,0,0,0.75)]"
                spotlightColor="rgba(72, 216, 255, 0.2)"
                tilt={5}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#060a14]">
                  <Image
                    src="/art-cyber-automaton.jpg"
                    alt="Precision-engineered Infinite Robots cybernetic AI automaton with luminous cyan infinity visor"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    sizes="(min-width: 768px) 440px, 100vw"
                    priority={false}
                  />

                  {/* Subtle holographic scanline sweep */}
                  <div
                    aria-hidden="true"
                    className="ir-scanline-sweep pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-transparent via-[#48d8ff]/18 to-transparent"
                  />

                  {/* HUD Corner targeting brackets */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 rounded-tl border-l-2 border-t-2 border-sky-400/70"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-3.5 h-5 w-5 rounded-tr border-r-2 border-t-2 border-sky-400/70"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3.5 left-3.5 h-5 w-5 rounded-bl border-b-2 border-l-2 border-sky-400/70"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3.5 right-3.5 h-5 w-5 rounded-br border-b-2 border-r-2 border-sky-400/70"
                  />

                  {/* Bottom HUD status bar */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/15 bg-[#060a14]/80 px-3.5 py-2 font-mono text-[11px] text-sky-200 backdrop-blur-md">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                      UNIT // IR-01
                    </span>
                    <span className="text-zinc-400">PRODUCTION READY</span>
                  </div>
                </div>
              </SpotlightCard>

              {/* Counter-parallax floating HUD telemetry badges */}
              <ParallaxLayer
                speed={-0.1}
                maxOffset={26}
                mouseDepth={14}
                className="pointer-events-none absolute -left-4 top-10 hidden sm:block"
              >
                <div className="ir-float-slow flex items-center gap-2 rounded-xl border border-sky-400/30 bg-[#080f1f]/90 px-3.5 py-2 font-mono text-[11px] font-semibold text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md">
                  <Cpu
                    className="h-3.5 w-3.5 text-[#48d8ff]"
                    aria-hidden="true"
                  />
                  MODEL-AGNOSTIC
                </div>
              </ParallaxLayer>

              <ParallaxLayer
                speed={-0.12}
                maxOffset={26}
                mouseDepth={16}
                className="pointer-events-none absolute -right-4 bottom-32 hidden sm:block"
              >
                <div className="ir-float-delayed flex items-center gap-2 rounded-xl border border-[#f28b74]/35 bg-[#080f1f]/90 px-3.5 py-2 font-mono text-[11px] font-semibold text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-[#f28b74]"
                    aria-hidden="true"
                  />
                  EVALS VERIFIED
                </div>
              </ParallaxLayer>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
