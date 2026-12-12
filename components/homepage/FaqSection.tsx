import { ChevronDown } from "lucide-react";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { FAQS } from "@/lib/site-content";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative py-24 transition-colors duration-300 md:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <ScrollReveal className="flex flex-col gap-3 lg:sticky lg:top-28 lg:self-start">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-brand-strong dark:text-brand-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent shadow-[0_0_8px_#0ca8d3]" />
            FAQ
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Straight answers about AI.
          </h2>
          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            No buzzwords, no hype. If your question isn&rsquo;t here, ask our
            robot in the chat, or a human on a free consultation.
          </p>
        </ScrollReveal>

        <div className="flex flex-col gap-3.5">
          {FAQS.map((faq, index) => (
            <ScrollReveal key={faq.question} delay={index * 55}>
              <details className="group rounded-2xl border border-zinc-200/90 bg-white/90 px-6 py-5 shadow-xs transition-all duration-300 hover:border-brand-accent/45 hover:shadow-md open:border-brand/40 open:bg-brand/[0.02] dark:border-white/10 dark:bg-[#0c1426]/80 dark:hover:border-sky-400/35 dark:open:border-sky-400/45 dark:open:bg-sky-400/[0.05]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-3.5">
                    <span className="font-mono text-xs font-semibold text-brand-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-500 transition-all duration-300 group-hover:border-brand-accent/40 group-hover:text-brand-accent group-open:rotate-180 group-open:border-brand-accent/45 group-open:bg-brand-accent/15 group-open:text-brand-accent dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
                    <ChevronDown aria-hidden="true" className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-4 pl-8 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {faq.answer}
                </p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
