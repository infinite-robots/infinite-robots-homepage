"use client";

import {
  Bot,
  Cable,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  FileCode2,
  FileText,
  GitPullRequest,
  Globe,
  Inbox,
  Layers,
  Lock,
  Radar,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  UserCheck,
  Workflow,
} from "lucide-react";
import { useState } from "react";

import { SpotlightCard } from "@/components/motion/SpotlightCard";

/* -------------------------------------------------------------------------- */
/* 01. Agentic Development: Multi-step agent orchestration + approval gate    */
/* -------------------------------------------------------------------------- */
const AGENT_NODES = [
  {
    id: "inbox",
    label: "INBOX",
    action: "Triage & draft reply",
    status: "14 queued",
    icon: Inbox,
  },
  {
    id: "crm",
    label: "CRM",
    action: "Enrich & update deal",
    status: "Synced",
    icon: Database,
  },
  {
    id: "docs",
    label: "DOCS",
    action: "Extract structured fields",
    status: "99.2% acc",
    icon: FileText,
  },
  {
    id: "erp",
    label: "ERP",
    action: "Match PO & flag delta",
    status: "Gated",
    icon: Layers,
  },
] as const;

function AgenticVisual() {
  const [selected, setSelected] = useState(0);
  const current = AGENT_NODES[selected];

  return (
    <SpotlightCard
      className="rounded-3xl border border-zinc-200/90 bg-white/90 p-6 shadow-sm dark:border-sky-400/20 dark:bg-[#081020]/90 dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
      spotlightColor="rgba(12, 168, 211, 0.16)"
      tilt={2.5}
    >
      <div className="relative flex flex-col gap-5">
        {/* Header telemetry */}
        <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:border-white/10 dark:text-sky-300/80">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            {"AGENT WORKFLOW // LIVE"}
          </span>
          <span className="text-zinc-400 dark:text-zinc-500">SCOPED TOOLS</span>
        </div>

        {/* Central Agent Orchestrator + animated SVG connectors */}
        <div className="relative flex flex-col items-center gap-4 py-2">
          <div className="relative z-10 flex items-center gap-3 rounded-2xl border border-brand/35 bg-linear-to-r from-brand/15 via-brand-accent/15 to-brand/15 px-5 py-3 shadow-[0_0_28px_rgba(0,108,221,0.18)] dark:border-sky-400/45 dark:bg-[#0d1933]">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-brand to-brand-accent text-white shadow-[0_0_18px_rgba(72,216,255,0.45)]">
              <Bot className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-strong dark:text-[#48d8ff]">
                Autonomous Planner
              </p>
              <p className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                {current.action}
              </p>
            </div>
          </div>

          {/* Connecting bus lines */}
          <svg
            viewBox="0 0 400 36"
            className="h-9 w-full max-w-md"
            aria-hidden="true"
          >
            {[50, 150, 250, 350].map((tx, i) => {
              const isActive = i === selected;
              return (
                <path
                  key={tx}
                  d={`M 200 0 C 200 18, ${tx} 14, ${tx} 36`}
                  fill="none"
                  stroke={isActive ? "#48d8ff" : "currentColor"}
                  strokeWidth={isActive ? 2.2 : 1.2}
                  strokeDasharray={isActive ? "5 4" : undefined}
                  className={
                    isActive
                      ? "ir-infinity-flow"
                      : "text-zinc-300 dark:text-white/15"
                  }
                />
              );
            })}
          </svg>

          {/* Interactive Tool Nodes */}
          <div className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4">
            {AGENT_NODES.map((node, idx) => {
              const Icon = node.icon;
              const isActive = idx === selected;
              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setSelected(idx)}
                  onFocus={() => setSelected(idx)}
                  onClick={() => setSelected(idx)}
                  className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border px-2.5 py-3 text-center transition-all duration-200 ${
                    isActive
                      ? "border-brand-accent/60 bg-brand/8 shadow-[0_0_20px_rgba(12,168,211,0.18)] -translate-y-0.5 dark:border-sky-400/55 dark:bg-sky-400/12"
                      : "border-zinc-200/80 bg-zinc-50/80 hover:border-brand-accent/35 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      isActive
                        ? "text-brand-strong dark:text-[#48d8ff]"
                        : "text-zinc-500 dark:text-zinc-400"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-zinc-800 dark:text-zinc-100">
                    {node.label}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    {node.status}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Human-in-the-loop approval gate */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#f28b74]/35 bg-[#f28b74]/10 px-4 py-2.5 font-mono text-xs">
          <span className="inline-flex items-center gap-2 font-semibold text-zinc-800 dark:text-[#ffb4a2]">
            <UserCheck className="h-4 w-4 text-[#f28b74]" aria-hidden="true" />
            HUMAN APPROVAL GATE
          </span>
          <span className="text-[11px] text-zinc-600 dark:text-zinc-300">
            High-impact actions require sign-off
          </span>
        </div>
      </div>
    </SpotlightCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. Harness Engineering: Layered protection rings + eval metrics           */
/* -------------------------------------------------------------------------- */
const HARNESS_LAYERS = [
  {
    name: "Guardrails",
    metric: "0 leaks",
    detail: "Prompt-injection & schema policy checks before every action.",
    tone: "text-[#f28b74]",
    dot: "bg-[#f28b74]",
  },
  {
    name: "Eval Suites",
    metric: "99.4% pass",
    detail:
      "Regression tests on your real cases before any prompt or model ships.",
    tone: "text-emerald-400",
    dot: "bg-emerald-400",
  },
  {
    name: "Scoped Tools",
    metric: "Least-priv",
    detail: "Typed MCP interfaces with strict permissions and spend limits.",
    tone: "text-[#48d8ff]",
    dot: "bg-[#48d8ff]",
  },
  {
    name: "Observability",
    metric: "100% traced",
    detail: "Step-by-step latency, token cost, and decision audit trail.",
    tone: "text-brand-accent",
    dot: "bg-brand-accent",
  },
] as const;

function HarnessVisual() {
  const [activeLayer, setActiveLayer] = useState(1);

  return (
    <SpotlightCard
      className="rounded-3xl border border-zinc-200/90 bg-white/90 p-6 shadow-sm dark:border-sky-400/20 dark:bg-[#081020]/90 dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
      spotlightColor="rgba(0, 108, 221, 0.16)"
      tilt={2.5}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:border-white/10 dark:text-sky-300/80">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck
              className="h-3.5 w-3.5 text-brand-accent"
              aria-hidden="true"
            />
            {"HARNESS ARCHITECTURE // 4 LAYERS"}
          </span>
          <span className="text-emerald-500 dark:text-emerald-400">GATED</span>
        </div>

        <div className="grid items-center gap-5 sm:grid-cols-[175px_1fr]">
          {/* Concentric SVG Shield Core */}
          <div className="relative mx-auto flex h-44 w-44 items-center justify-center">
            <svg
              viewBox="0 0 180 180"
              className="h-full w-full"
              aria-hidden="true"
            >
              {[78, 62, 46, 30].map((r, i) => {
                const isSelected = i === activeLayer;
                return (
                  <circle
                    key={r}
                    cx="90"
                    cy="90"
                    r={r}
                    fill="none"
                    stroke={isSelected ? "#48d8ff" : "currentColor"}
                    strokeWidth={isSelected ? 2.5 : 1.1}
                    strokeDasharray={i % 2 === 0 ? "6 6" : "24 8"}
                    className={`${
                      i % 2 === 0 ? "ir-orbit-slow" : "ir-orbit-reverse"
                    } ${
                      isSelected
                        ? "opacity-100"
                        : "text-zinc-300 opacity-70 dark:text-white/20"
                    }`}
                  />
                );
              })}
              <circle
                cx="90"
                cy="90"
                r="20"
                className="fill-brand/15 stroke-brand-accent"
                strokeWidth="1.5"
              />
            </svg>
            <div className="pointer-events-none absolute flex flex-col items-center text-center">
              <Cpu className="h-4 w-4 text-brand-strong dark:text-[#48d8ff]" />
              <span className="mt-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-700 dark:text-sky-200">
                MODEL
              </span>
            </div>
          </div>

          {/* Interactive Layer Controls */}
          <div className="flex flex-col gap-2">
            {HARNESS_LAYERS.map((layer, idx) => {
              const isSelected = idx === activeLayer;
              return (
                <button
                  key={layer.name}
                  type="button"
                  onMouseEnter={() => setActiveLayer(idx)}
                  onFocus={() => setActiveLayer(idx)}
                  onClick={() => setActiveLayer(idx)}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-brand-accent/60 bg-brand/8 dark:border-sky-400/50 dark:bg-sky-400/12"
                      : "border-zinc-200/80 bg-zinc-50/70 hover:border-brand-accent/35 dark:border-white/8 dark:bg-white/[0.03]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={`h-2 w-2 rounded-full ${layer.dot}`} />
                    <span className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                      {layer.name}
                    </span>
                  </span>
                  <span
                    className={`font-mono text-[11px] font-semibold ${layer.tone}`}
                  >
                    {layer.metric}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-4 py-2.5 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-[#050a15]/80 dark:text-zinc-300">
          <span className="mr-2 text-brand-accent">&gt;_</span>
          {HARNESS_LAYERS[activeLayer].detail}
        </p>
      </div>
    </SpotlightCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. AI Integrations & MCP: Sources -> MCP Hub -> Any Model                 */
/* -------------------------------------------------------------------------- */
const MCP_SOURCES = [
  "PDFs & Docs",
  "Postgres / SQL",
  "Internal APIs",
  "Drive & Wiki",
];
const MCP_MODELS = ["Claude", "GPT", "Gemini", "Private / Local"];

function IntegrationsVisual() {
  const [activeSrc, setActiveSrc] = useState(0);

  return (
    <SpotlightCard
      className="rounded-3xl border border-zinc-200/90 bg-white/90 p-6 shadow-sm dark:border-sky-400/20 dark:bg-[#081020]/90 dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
      spotlightColor="rgba(12, 168, 211, 0.16)"
      tilt={2.5}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:border-white/10 dark:text-sky-300/80">
          <span className="inline-flex items-center gap-2">
            <Cable
              className="h-3.5 w-3.5 text-brand-accent"
              aria-hidden="true"
            />
            {"MODEL CONTEXT PROTOCOL // BRIDGE"}
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-500 dark:text-emerald-400">
            <Lock className="h-3 w-3" aria-hidden="true" />
            RBAC
          </span>
        </div>

        <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
          {/* Left: Company Data Sources */}
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
              Your Systems
            </span>
            {MCP_SOURCES.map((src, idx) => {
              const isSelected = idx === activeSrc;
              return (
                <button
                  key={src}
                  type="button"
                  onMouseEnter={() => setActiveSrc(idx)}
                  onFocus={() => setActiveSrc(idx)}
                  onClick={() => setActiveSrc(idx)}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-left font-mono text-xs font-medium transition-all ${
                    isSelected
                      ? "border-brand-accent/60 bg-brand/10 text-brand-strong shadow-xs dark:border-sky-400/55 dark:bg-sky-400/15 dark:text-white"
                      : "border-zinc-200/80 bg-zinc-50/80 text-zinc-600 hover:border-brand-accent/35 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
                  }`}
                >
                  {src}
                </button>
              );
            })}
          </div>

          {/* Center: MCP Server Hub */}
          <div className="flex flex-col items-center justify-center gap-2 py-2">
            <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-brand-accent/50 bg-linear-to-br from-brand/15 to-brand-accent/20 text-center shadow-[0_0_32px_rgba(12,168,211,0.28)] dark:bg-[#0d1933]">
              <Workflow
                className="h-6 w-6 text-brand-strong dark:text-[#48d8ff]"
                aria-hidden="true"
              />
              <span className="mt-1 font-mono text-[10px] font-bold tracking-widest text-zinc-900 dark:text-white">
                MCP
              </span>
            </div>
            <span className="font-mono text-[10px] text-brand-accent">
              OPEN STD
            </span>
          </div>

          {/* Right: Any Model */}
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
              Any Model
            </span>
            {MCP_MODELS.map((model, idx) => {
              const highlighted = idx === activeSrc;
              return (
                <div
                  key={model}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 font-mono text-xs transition-all ${
                    highlighted
                      ? "border-emerald-400/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-zinc-200/80 bg-zinc-50/80 text-zinc-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
                  }`}
                >
                  <span>{model}</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      highlighted
                        ? "bg-emerald-400"
                        : "bg-zinc-300 dark:bg-white/20"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. AI-Native Engineering: Repo rules + coding agent + eval-gated CI       */
/* -------------------------------------------------------------------------- */
const REPO_FILES = [
  {
    name: "AGENTS.md",
    tag: "CONTEXT",
    snippet: "Architecture, conventions, test commands, and domain boundaries.",
  },
  {
    name: ".mcp.json",
    tag: "TOOLS",
    snippet: "Read-only access to tickets, schemas, logs, and internal docs.",
  },
  {
    name: "ci/evals.yml",
    tag: "QUALITY GATE",
    snippet: "Runs behavioral evals and security checks on every agent PR.",
  },
] as const;

function EngineeringEnablementVisual() {
  const [selectedFile, setSelectedFile] = useState(0);

  return (
    <SpotlightCard
      className="rounded-3xl border border-zinc-200/90 bg-white/90 p-6 shadow-sm dark:border-sky-400/20 dark:bg-[#081020]/90 dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
      spotlightColor="rgba(72, 216, 255, 0.16)"
      tilt={2.5}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:border-white/10 dark:text-sky-300/80">
          <span className="inline-flex items-center gap-2">
            <Terminal
              className="h-3.5 w-3.5 text-brand-accent"
              aria-hidden="true"
            />
            {"AGENT-READY REPO // CI"}
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-500 dark:text-emerald-400">
            <GitPullRequest className="h-3.5 w-3.5" aria-hidden="true" />
            PR VERIFIED
          </span>
        </div>

        {/* File selector tabs */}
        <div className="grid grid-cols-3 gap-2">
          {REPO_FILES.map((file, idx) => {
            const isActive = idx === selectedFile;
            return (
              <button
                key={file.name}
                type="button"
                onMouseEnter={() => setSelectedFile(idx)}
                onClick={() => setSelectedFile(idx)}
                className={`flex cursor-pointer flex-col items-start gap-1 rounded-xl border px-3 py-2.5 text-left transition-all ${
                  isActive
                    ? "border-brand-accent/60 bg-brand/10 dark:border-sky-400/55 dark:bg-sky-400/15"
                    : "border-zinc-200/80 bg-zinc-50/70 hover:border-brand-accent/30 dark:border-white/10 dark:bg-white/[0.03]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                  <FileCode2
                    className="h-3.5 w-3.5 text-brand-accent"
                    aria-hidden="true"
                  />
                  {file.name}
                </span>
                <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                  {file.tag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live terminal preview */}
        <div className="rounded-xl border border-zinc-200/80 bg-zinc-950 p-4 font-mono text-xs text-zinc-200 dark:border-white/10 dark:bg-[#050914]">
          <p className="text-sky-300">
            $ inspect {REPO_FILES[selectedFile].name}
          </p>
          <p className="mt-2 leading-relaxed text-zinc-300">
            {REPO_FILES[selectedFile].snippet}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3 text-[11px]">
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Tests 100%
            </span>
            <span className="inline-flex items-center gap-1 text-sky-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Auto-review clean
            </span>
            <span className="inline-flex items-center gap-1 text-[#f28b74]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Policy passed
            </span>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 05. AI-Powered Apps & Software: Multi-platform architectural stack         */
/* -------------------------------------------------------------------------- */
const STACK_LAYERS = [
  {
    title: "Web, iOS & Android Clients",
    detail: "Fast, accessible interfaces built for customers and field teams.",
    badge: "UI / UX",
    icon: Smartphone,
  },
  {
    title: "AI & Workflow Layer",
    detail: "Embedded search, extraction, copilots, and background automation.",
    badge: "AI NATIVE",
    icon: Sparkles,
  },
  {
    title: "Cloud or On-Prem Core",
    detail:
      "Typed APIs, resilient databases, automated tests, and clean infra.",
    badge: "99.95% SLA",
    icon: Cloud,
  },
] as const;

function CustomSoftwareVisual() {
  const [hovered, setHovered] = useState(1);

  return (
    <SpotlightCard
      className="rounded-3xl border border-zinc-200/90 bg-white/90 p-6 shadow-sm dark:border-sky-400/20 dark:bg-[#081020]/90 dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
      spotlightColor="rgba(0, 108, 221, 0.16)"
      tilt={2.5}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:border-white/10 dark:text-sky-300/80">
          <span className="inline-flex items-center gap-2">
            <Globe
              className="h-3.5 w-3.5 text-brand-accent"
              aria-hidden="true"
            />
            {"FULL-STACK PRODUCT ARCHITECTURE"}
          </span>
          <span className="text-zinc-400 dark:text-zinc-500">END TO END</span>
        </div>

        <div className="flex flex-col gap-2.5">
          {STACK_LAYERS.map((layer, idx) => {
            const Icon = layer.icon;
            const isActive = idx === hovered;
            return (
              <div
                key={layer.title}
                onMouseEnter={() => setHovered(idx)}
                className={`flex items-start gap-3.5 rounded-2xl border p-4 transition-all duration-300 ${
                  isActive
                    ? "translate-x-1 border-brand-accent/60 bg-brand/8 shadow-[0_8px_28px_rgba(12,168,211,0.14)] dark:border-sky-400/50 dark:bg-sky-400/12"
                    : "border-zinc-200/80 bg-zinc-50/70 dark:border-white/10 dark:bg-white/[0.03]"
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? "bg-linear-to-br from-brand to-brand-accent text-white"
                      : "bg-zinc-200/80 text-zinc-600 dark:bg-white/10 dark:text-zinc-300"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                      {layer.title}
                    </h4>
                    <span className="rounded-full bg-brand-accent/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-strong dark:text-[#48d8ff]">
                      {layer.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {layer.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SpotlightCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 06. AEO & AI-Era Growth: Answer engine share & crawl signals               */
/* -------------------------------------------------------------------------- */
const ANSWER_ENGINES = [
  { name: "ChatGPT", score: 92, signal: "Cited in top 2 answers" },
  { name: "Claude", score: 96, signal: "Structured llms.txt + JSON-LD" },
  { name: "Gemini", score: 89, signal: "High entity & schema clarity" },
  { name: "Perplexity", score: 94, signal: "Direct source attribution" },
] as const;

function AeoVisual() {
  const [activeEngine, setActiveEngine] = useState(1);

  return (
    <SpotlightCard
      className="rounded-3xl border border-zinc-200/90 bg-white/90 p-6 shadow-sm dark:border-sky-400/20 dark:bg-[#081020]/90 dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
      spotlightColor="rgba(12, 168, 211, 0.18)"
      tilt={2.5}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:border-white/10 dark:text-sky-300/80">
          <span className="inline-flex items-center gap-2">
            <Radar
              className="h-3.5 w-3.5 text-brand-accent"
              aria-hidden="true"
            />
            {"AEO VISIBILITY // SIGNAL SCORE"}
          </span>
          <span className="text-emerald-500 dark:text-emerald-400">
            INDEXED
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {ANSWER_ENGINES.map((engine, idx) => {
            const isSelected = idx === activeEngine;
            return (
              <button
                key={engine.name}
                type="button"
                onMouseEnter={() => setActiveEngine(idx)}
                onFocus={() => setActiveEngine(idx)}
                onClick={() => setActiveEngine(idx)}
                className={`flex cursor-pointer flex-col gap-1.5 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  isSelected
                    ? "border-brand-accent/60 bg-brand/8 dark:border-sky-400/50 dark:bg-sky-400/12"
                    : "border-zinc-200/80 bg-zinc-50/70 hover:border-brand-accent/35 dark:border-white/10 dark:bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    {engine.name}
                  </span>
                  <span className="text-brand-strong dark:text-[#48d8ff]">
                    {engine.score}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-brand via-brand-accent to-[#48d8ff] transition-all duration-500"
                    style={{ width: `${engine.score}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-4 py-2.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-[#050a15]/80 dark:text-sky-200">
          <span>{ANSWER_ENGINES[activeEngine].signal}</span>
          <span className="text-zinc-400">llms.txt + schema.org</span>
        </div>
      </div>
    </SpotlightCard>
  );
}

/**
 * Renders the bespoke interactive graphic for each service section ID.
 */
export function ServiceVisual({ serviceId }: { serviceId: string }) {
  switch (serviceId) {
    case "agentic-development":
      return <AgenticVisual />;
    case "harness-engineering":
      return <HarnessVisual />;
    case "ai-integrations":
      return <IntegrationsVisual />;
    case "ai-engineering-enablement":
      return <EngineeringEnablementVisual />;
    case "custom-software":
      return <CustomSoftwareVisual />;
    case "aeo":
      return <AeoVisual />;
    default:
      return <AgenticVisual />;
  }
}
