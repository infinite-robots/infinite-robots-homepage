"use client";

import { CheckCircle2, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CAPABILITIES } from "@/lib/site-content";

const TRACE = [
  {
    step: "read_email",
    detail: "Invoice from vendor, 2 attachments",
    status: "ok",
    latency: "310ms",
    meta: "mcp://gmail.fetch",
  },
  {
    step: "extract_invoice",
    detail: "14 line items, total $18,420.00",
    status: "ok",
    latency: "1.14s",
    meta: "schema.verified",
  },
  {
    step: "match_purchase_order",
    detail: "PO-2291 found, 1 quantity mismatch",
    status: "warn",
    latency: "680ms",
    meta: "erp://netsuite.po",
  },
  {
    step: "guardrail.amount_limit",
    detail: "Over $10k, approval required",
    status: "hold",
    latency: "4ms",
    meta: "policy.strict",
  },
  {
    step: "request_approval",
    detail: "Sent to AP manager with summary",
    status: "run",
    latency: "2.06s",
    meta: "slack://ap-approvals",
  },
] as const;

const STATUS_STYLES = {
  ok: "bg-emerald-400 shadow-[0_0_10px_#34d399]",
  warn: "bg-amber-400 shadow-[0_0_10px_#fbbf24]",
  hold: "bg-[#f28b74] shadow-[0_0_10px_#f28b74]",
  run: "bg-sky-400 shadow-[0_0_12px_#38bdf8] animate-pulse",
} as const;

export function HarnessSpotlight() {
  const [visibleSteps, setVisibleSteps] = useState<number>(TRACE.length);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [isReplaying, setIsReplaying] = useState(false);

  useEffect(() => {
    if (!isReplaying) return;
    if (visibleSteps >= TRACE.length) {
      const doneTimer = window.setTimeout(() => setIsReplaying(false), 400);
      return () => window.clearTimeout(doneTimer);
    }
    const timer = window.setTimeout(() => {
      setVisibleSteps((prev) => Math.min(TRACE.length, prev + 1));
    }, 520);
    return () => window.clearTimeout(timer);
  }, [isReplaying, visibleSteps]);

  const handleReplay = () => {
    setVisibleSteps(1);
    setIsReplaying(true);
  };

  const progressPct = (visibleSteps / TRACE.length) * 100;

  return (
    <section
      id="harness"
      className="relative overflow-hidden bg-[#060a14] py-24 text-white md:py-28"
    >
      {/* Blueprint grid + parallax volumetric ambient halos */}
      <div
        aria-hidden="true"
        className="ir-cyber-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_25%,transparent_100%)]"
      />
      <ParallaxLayer
        speed={0.16}
        maxOffset={80}
        className="pointer-events-none absolute -left-28 top-12 h-96 w-96 rounded-full bg-brand/20 blur-3xl"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>
      <ParallaxLayer
        speed={-0.14}
        maxOffset={80}
        className="pointer-events-none absolute -right-24 bottom-8 h-96 w-96 rounded-full bg-brand-accent/18 blur-3xl"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      <div className="container relative mx-auto grid gap-14 px-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center">
        <div className="flex flex-col gap-8">
          <ScrollReveal className="flex flex-col gap-3">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#48d8ff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#48d8ff] shadow-[0_0_8px_#48d8ff]" />
              Harness Engineering
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              The model is the engine.{" "}
              <span className="text-sky-300">
                We build the rest of the machine.
              </span>
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
              Anyone can call an AI model. Getting an agent to behave in
              production takes a harness: the tools it can use, the context it
              sees, the rules it follows, and the evidence that it works.
              That&rsquo;s where we spend our time.
            </p>
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {CAPABILITIES.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <ScrollReveal key={capability.title} delay={index * 80}>
                  <div className="group flex h-full gap-3.5 rounded-xl border border-white/8 bg-white/[0.03] p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/35 hover:bg-sky-400/[0.06] hover:shadow-[0_10px_30px_rgba(12,168,211,0.12)]">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-brand-accent/15 text-[#48d8ff] transition-all duration-300 group-hover:scale-105 group-hover:border-sky-300/60 group-hover:shadow-[0_0_16px_rgba(72,216,255,0.4)]">
                      <Icon aria-hidden="true" className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-white">
                        {capability.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-400 transition-colors group-hover:text-zinc-300">
                        {capability.summary}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Interactive Replayable Agent Trace Console */}
        <ScrollReveal variant="left" delay={140}>
          <figure className="group/console relative overflow-hidden rounded-2xl border border-sky-400/25 bg-[#0a1020]/90 shadow-[0_28px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all duration-300 hover:border-sky-400/45">
            {/* Top glowing edge */}
            <div aria-hidden="true" className="h-[2px] w-full bg-white/5">
              <div
                className="h-full bg-linear-to-r from-brand via-[#48d8ff] to-emerald-400 shadow-[0_0_12px_#48d8ff] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Console Chrome */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f28b74]/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="ml-2 font-mono text-xs text-zinc-400">
                  ap-agent / run 4821
                </span>
              </div>
              <button
                type="button"
                onClick={handleReplay}
                disabled={isReplaying}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-200 transition-all hover:border-sky-300/60 hover:bg-sky-400/20 disabled:cursor-wait disabled:opacity-60"
              >
                {isReplaying ? (
                  <>
                    <Play
                      className="h-3 w-3 animate-pulse"
                      aria-hidden="true"
                    />
                    Running...
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Replay Trace
                  </>
                )}
              </button>
            </div>

            {/* Trace timeline */}
            <ol className="relative flex flex-col gap-2 p-5 font-mono text-[13px]">
              {TRACE.map((entry, idx) => {
                const isShown = idx < visibleSteps;
                const isHovered = hoveredStep === idx;
                return (
                  <li
                    key={entry.step}
                    onMouseEnter={() => setHoveredStep(idx)}
                    onMouseLeave={() => setHoveredStep(null)}
                    className={`relative flex items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-all duration-300 ${
                      isShown
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-3 opacity-20"
                    } ${
                      isHovered
                        ? "border-sky-400/40 bg-sky-400/10"
                        : "border-transparent bg-white/[0.02] hover:border-white/10"
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${STATUS_STYLES[entry.status]}`}
                      />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-sky-200">
                          {entry.step}
                        </p>
                        <p className="text-xs text-zinc-400">{entry.detail}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-0.5 text-[10px]">
                      <span className="text-zinc-300">{entry.latency}</span>
                      <span className="text-sky-400/75">{entry.meta}</span>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Telemetry Metrics Footer */}
            <div className="grid grid-cols-3 border-t border-white/10 bg-[#060b16]/70 text-center font-mono text-xs">
              {[
                ["eval score", "98.6%", "text-emerald-300"],
                ["cost", "$0.012", "text-sky-300"],
                ["latency", "4.2s", "text-white"],
              ].map(([label, value, tone]) => (
                <div
                  key={label}
                  className="border-r border-white/10 px-3 py-3.5 transition-colors hover:bg-white/[0.04] last:border-r-0"
                >
                  <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                    {label}
                  </p>
                  <p className={`mt-1 text-sm font-semibold ${tone}`}>
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <figcaption className="flex items-center gap-2 border-t border-white/10 px-5 py-3 text-xs text-zinc-400">
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              Illustrative trace from an accounts-payable agent. Every step is
              logged, scored, and gated.
            </figcaption>
          </figure>
        </ScrollReveal>
      </div>
    </section>
  );
}
