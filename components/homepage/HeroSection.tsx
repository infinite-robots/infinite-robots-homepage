"use client";

import { ArrowRight, ChevronDown, Sparkles, Terminal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ContactLink } from "@/components/chat/ContactLink";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { CyberneticPipeline } from "@/components/scene/CyberneticPipeline";
import { NeuralMeshCanvas } from "@/components/scene/NeuralMeshCanvas";
import { OrbitalInfinityArt } from "@/components/scene/OrbitalInfinityArt";

const TOPICS = ["Agentic Development", "Harness Engineering", "AEO"];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-[#060a14] text-white"
    >
      {/* Layer 0: Bespoke 3D Cybernetic Robotics Sanctuary with scroll + pointer parallax */}
      <ParallaxLayer
        speed={0.2}
        maxOffset={85}
        mouseDepth={-10}
        className="pointer-events-none absolute -inset-x-6 -inset-y-12 -z-30"
      >
        <Image
          src="/art-hero-sanctuary.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_68%] opacity-85"
        />
      </ParallaxLayer>

      {/* Atmospheric gradient scrims for crisp contrast + glowing horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,20,0.88) 0%, rgba(6,10,20,0.56) 36%, rgba(6,10,20,0.34) 64%, rgba(6,10,20,0.92) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 18%, rgba(0, 108, 221, 0.24) 0%, rgba(12, 168, 211, 0.1) 48%, transparent 78%)",
        }}
      />

      {/* Precision cybernetic blueprint grid overlay */}
      <div
        aria-hidden="true"
        className="ir-cyber-grid pointer-events-none absolute inset-0 -z-20 opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_25%,transparent_100%)]"
      />

      {/* Layer 1: Live 60fps interactive neural network mesh */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <NeuralMeshCanvas nodeCount={48} className="opacity-85" />
      </div>

      {/* Layer 2: Rotating Holographic Infinity Core behind the portal */}
      <ParallaxLayer
        speed={-0.1}
        maxOffset={60}
        mouseDepth={16}
        className="pointer-events-none absolute inset-x-0 top-[14%] -z-10 flex justify-center opacity-55"
      >
        <OrbitalInfinityArt className="h-[340px] w-auto max-w-none sm:h-[430px] lg:h-[490px]" />
      </ParallaxLayer>

      {/* Layer 3: Floating counter-parallax HUD telemetry chips (desktop flanks) */}
      <ParallaxLayer
        speed={-0.18}
        maxOffset={65}
        mouseDepth={22}
        className="pointer-events-none absolute left-8 top-28 hidden xl:block"
      >
        <div className="ir-float-slow flex items-center gap-2.5 rounded-xl border border-sky-400/25 bg-[#080f1f]/75 px-3.5 py-2 font-mono text-[11px] text-sky-200 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="text-zinc-400">EVALS</span>
          <span className="font-semibold text-white">99.4% PASS</span>
        </div>
      </ParallaxLayer>

      <ParallaxLayer
        speed={-0.22}
        maxOffset={75}
        mouseDepth={26}
        className="pointer-events-none absolute right-8 top-36 hidden xl:block"
      >
        <div className="ir-float-delayed flex items-center gap-2.5 rounded-xl border border-sky-400/25 bg-[#080f1f]/75 px-3.5 py-2 font-mono text-[11px] text-sky-200 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <Terminal
            className="h-3.5 w-3.5 text-brand-accent"
            aria-hidden="true"
          />
          <span className="text-zinc-400">HARNESS</span>
          <span className="font-semibold text-[#48d8ff]">GUARDRAILS ON</span>
        </div>
      </ParallaxLayer>

      {/* Main foreground content */}
      <div className="container relative mx-auto flex flex-col items-center gap-8 px-6 pt-16 pb-14 text-center md:pt-24 md:pb-16">
        {/* Techy topic chips */}
        <ul className="flex flex-wrap items-center justify-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-sky-200/95">
          {TOPICS.map((topic, idx) => (
            <li
              key={topic}
              className="group inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-[#0b1326]/70 px-3.5 py-1.5 shadow-[0_0_20px_rgba(0,108,221,0.14)] backdrop-blur-md transition-all duration-300 hover:border-sky-300/60 hover:bg-sky-400/15 hover:text-white"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full transition-transform group-hover:scale-125 ${
                  idx === 1
                    ? "bg-[#f28b74] shadow-[0_0_8px_#f28b74]"
                    : "bg-[#48d8ff] shadow-[0_0_8px_#48d8ff]"
                }`}
              />
              {topic}
            </li>
          ))}
        </ul>

        {/* Display Headline & Subcopy */}
        <div className="flex max-w-4xl flex-col gap-5">
          <h1 className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            AI power when you want&nbsp;it.{" "}
            <span className="ir-text-shimmer block sm:inline">
              Human expertise when you need&nbsp;it.
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-zinc-200/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:text-xl">
            Senior engineers building production AI agents, backed by the
            harness, guardrails, and ongoing support every real system needs.
          </p>
        </div>

        {/* Magnetic Luminous CTAs */}
        <div className="flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
          <MagneticButton className="w-full sm:w-auto">
            <ContactLink className="ir-btn-sheen group inline-flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-brand via-[#0884e6] to-brand-accent px-8 py-3.5 text-base font-semibold text-white shadow-[0_0_32px_rgba(0,108,221,0.5)] ring-1 ring-sky-300/35 transition-all duration-300 hover:shadow-[0_0_46px_rgba(72,216,255,0.65)] sm:w-auto">
              <Sparkles
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
              />
              Free Consultation
            </ContactLink>
          </MagneticButton>
          <MagneticButton className="w-full sm:w-auto" strength={0.18}>
            <Link
              href="/services"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-sky-300/25 bg-[#0a1224]/65 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-sky-300/60 hover:bg-sky-400/15 hover:shadow-[0_0_24px_rgba(56,189,248,0.22)] sm:w-auto"
            >
              See What We Build
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </MagneticButton>
        </div>

        {/* Interactive 5-Node Cybernetic Agent Pipeline HUD */}
        <div className="mt-6 w-full sm:mt-10">
          <CyberneticPipeline />
        </div>

        {/* Scroll hint */}
        <a
          href="#services"
          className="group mt-2 inline-flex flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-400 transition-colors hover:text-sky-300"
        >
          <span>Explore Architecture</span>
          <ChevronDown
            aria-hidden="true"
            className="h-4 w-4 animate-bounce text-sky-400/80 transition-colors group-hover:text-sky-300"
          />
        </a>
      </div>

      {/* Luminous bottom edge separator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-sky-400/50 to-transparent"
      />
    </section>
  );
}
