const ITEMS = [
  { label: "Agents in Production", code: "SYS.01" },
  { label: "Harness Engineered", code: "SYS.02" },
  { label: "Humans in the Loop", code: "SYS.03" },
  { label: "Dependable Support", code: "SYS.04" },
];

const TICKER_ITEMS = [
  "MCP SERVERS",
  "AGENT EVALS",
  "GUARDRAIL POLICIES",
  "RAG PIPELINES",
  "HUMAN-IN-THE-LOOP",
  "TRACE OBSERVABILITY",
  "MULTI-MODEL ROUTING",
  "TOOL SANDBOXING",
  "AEO ARCHITECTURE",
  "ZERO-DRIFT MONITORING",
];

export function ValueStripe() {
  return (
    <section className="relative overflow-hidden border-y border-zinc-200/80 bg-zinc-50/90 transition-colors duration-300 dark:border-sky-400/15 dark:bg-[#09101f]">
      {/* Core 4 pillars with interactive hover laser accents */}
      <div className="container mx-auto px-0 sm:px-6">
        <div className="mx-auto grid max-w-none grid-cols-1 divide-y divide-zinc-200/80 text-center transition-colors duration-300 dark:divide-white/10 lg:max-w-6xl lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className="group relative flex items-center justify-center gap-2.5 overflow-hidden px-4 py-4 text-center transition-colors duration-300 hover:bg-brand/5 dark:hover:bg-sky-400/8 sm:px-3"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] scale-x-0 bg-linear-to-r from-brand via-[#48d8ff] to-brand-accent transition-transform duration-300 group-hover:scale-x-100"
              />
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-150 ${
                  idx % 2 === 0
                    ? "bg-brand-accent shadow-[0_0_8px_rgba(12,168,211,0.8)]"
                    : "bg-brand shadow-[0_0_8px_rgba(0,108,221,0.8)]"
                }`}
              />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-zinc-700 transition-colors group-hover:text-brand-strong dark:text-zinc-300 dark:group-hover:text-white">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle scrolling tech telemetry marquee (pauses on hover) */}
      <div className="ir-marquee-wrap relative border-t border-zinc-200/70 bg-white/70 py-2.5 dark:border-white/8 dark:bg-[#060a14]/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-white to-transparent dark:from-[#060a14]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-white to-transparent dark:from-[#060a14]"
        />
        <div className="ir-marquee-track font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-sky-300/70">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((tag, i) => (
            <span
              key={`${tag}-${i}`}
              className="mx-5 inline-flex items-center gap-3 whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-brand-accent/70"
              />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
