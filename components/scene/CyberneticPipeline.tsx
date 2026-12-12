"use client";

import {
  Activity,
  Cpu,
  Database,
  Radio,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

const STATIONS = [
  {
    code: "01",
    name: "INTAKE",
    title: "Event & Signal Ingestion",
    metric: "12ms ingest",
    detail: "Webhooks, email, APIs, and docs normalized into typed schemas.",
    status: "STREAMING",
    accent: "cyan",
    icon: Radio,
  },
  {
    code: "02",
    name: "CONTEXT",
    title: "MCP & Memory Retrieval",
    metric: "4.2k ctx",
    detail: "Scoped knowledge, ERP records, and permission-checked tool state.",
    status: "INDEXED",
    accent: "blue",
    icon: Database,
  },
  {
    code: "03",
    name: "SYNTHESIZE",
    title: "Multi-Model Reasoning",
    metric: "Claude / GPT",
    detail:
      "Model-agnostic routing picks the fastest, sharpest engine per step.",
    status: "ACTIVE",
    accent: "cyan",
    icon: Cpu,
  },
  {
    code: "04",
    name: "GUARDRAIL",
    title: "Evals & Policy Gate",
    metric: "99.4% pass",
    detail:
      "Deterministic assertions, spend caps, and human-in-the-loop sign-off.",
    status: "LOCKED",
    accent: "coral",
    icon: ShieldCheck,
  },
  {
    code: "05",
    name: "DEPLOY",
    title: "Audited Execution",
    metric: "100% traced",
    detail: "Idempotent actions shipped to production with full observability.",
    status: "LIVE",
    accent: "emerald",
    icon: Rocket,
  },
] as const;

const ACCENT_RING = {
  cyan: "border-sky-400/50 bg-sky-400/15 text-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.28)]",
  blue: "border-brand/60 bg-brand/20 text-sky-200 shadow-[0_0_24px_rgba(0,108,221,0.35)]",
  coral:
    "border-[#f28b74]/60 bg-[#f28b74]/15 text-[#ffb4a2] shadow-[0_0_24px_rgba(242,139,116,0.28)]",
  emerald:
    "border-emerald-400/50 bg-emerald-400/15 text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.28)]",
} as const;

/**
 * Interactive 5-stage cybernetic agent pipeline HUD for the Hero section.
 * Hover or click any node to inspect live stage telemetry.
 */
export function CyberneticPipeline() {
  const [activeIndex, setActiveIndex] = useState(2);
  const active = STATIONS[activeIndex];

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      {/* Main glass HUD chassis */}
      <div className="relative overflow-hidden rounded-2xl border border-sky-300/20 bg-[#080e1c]/75 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-6">
        {/* Top subtle scanline shimmer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#48d8ff]/70 to-transparent"
        />

        {/* HUD Header bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-sky-200">
              {"INFINITE HARNESS // PIPELINE v4.2"}
            </span>
          </div>
          <div className="flex items-center gap-4 text-[10px] sm:text-[11px]">
            <span className="hidden items-center gap-1.5 text-sky-300/90 sm:inline-flex">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              HOVER NODES TO INSPECT
            </span>
            <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 text-sky-200">
              MCP + EVALS ON
            </span>
          </div>
        </div>

        {/* Fiber-optic pipeline rail & interactive nodes */}
        <div className="relative">
          {/* Glowing horizontal fiber-optic conduit (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-9 hidden h-[2px] bg-white/10 md:block"
          >
            <div className="ir-fiber-pulse h-full w-1/3 bg-linear-to-r from-transparent via-[#48d8ff] to-transparent shadow-[0_0_14px_#48d8ff]" />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {STATIONS.map((station, idx) => {
              const Icon = station.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={station.code}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex cursor-pointer flex-col items-center gap-2.5 rounded-xl border px-3 py-4 text-center transition-all duration-300 ${
                    isSelected
                      ? "border-sky-400/45 bg-sky-400/10 shadow-[0_0_32px_rgba(12,168,211,0.18)] -translate-y-1"
                      : "border-white/8 bg-white/[0.03] hover:border-sky-300/30 hover:bg-white/[0.06]"
                  }`}
                >
                  {/* Active top indicator bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 top-0 h-[2px] rounded-full transition-opacity duration-300 ${
                      isSelected
                        ? "bg-linear-to-r from-brand via-[#48d8ff] to-brand-accent opacity-100"
                        : "opacity-0"
                    }`}
                  />

                  <div
                    className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isSelected
                        ? ACCENT_RING[station.accent]
                        : "border-white/10 bg-[#0d1527] text-zinc-400 group-hover:border-sky-400/35 group-hover:text-sky-200"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute -inset-1 rounded-xl border border-sky-400/30 animate-pulse"
                      />
                    )}
                  </div>

                  <div className="flex flex-col items-center gap-0.5">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                      {station.code}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold tracking-[0.14em] transition-colors ${
                        isSelected
                          ? "text-white"
                          : "text-zinc-300 group-hover:text-white"
                      }`}
                    >
                      {station.name}
                    </span>
                  </div>

                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] transition-colors ${
                      isSelected
                        ? "bg-sky-400/15 text-sky-200"
                        : "bg-white/5 text-zinc-400"
                    }`}
                  >
                    {station.metric}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Telemetry Readout Footer */}
        <div className="mt-4 flex flex-col items-start justify-between gap-2 rounded-xl border border-white/10 bg-[#050914]/80 px-4 py-3 text-left sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="rounded bg-sky-400/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
              {`STAGE ${active.code} // ${active.status}`}
            </span>
            <span className="text-sm font-semibold text-white">
              {active.title}
            </span>
          </div>
          <p className="text-xs text-zinc-300 sm:text-right sm:text-sm">
            {active.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
