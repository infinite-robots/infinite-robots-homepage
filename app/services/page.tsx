import { Compass, Handshake, Milestone, SlidersHorizontal } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { FooterSpeechBubble } from "@/components/common/FooterSpeechBubble";
import { SlimPageHeader } from "@/components/common/SlimPageHeader";
import { IndustriesOverview } from "@/components/homepage/IndustriesOverview";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { ServicesNavigation } from "@/components/services/ServicesNavigation";
import { ServiceVisual } from "@/components/services/ServiceVisuals";
import { SERVICES as services, SKILLSETS } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Agentic AI development, harness engineering, AI integrations and MCP, AI-native engineering, custom AI software, and AEO for fintech, real estate, semiconductors, and more.",
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": services.map((service) => ({
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `https://infinite-robots.com/services#${service.id}`,
    provider: { "@type": "Organization", name: "Infinite Robots" },
  })),
};

export default function ServicesPage() {
  const navItems = services.map((service) => ({
    id: service.id,
    label: service.title,
  }));

  return (
    <main className="bg-white text-zinc-900 dark:bg-[#070b14] dark:text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <SlimPageHeader
        title="Services"
        description={
          <>
            Agents, harnesses, and integrations that bring AI into your business
            the right way, backed by real engineers.
          </>
        }
      />

      <ServicesNavigation items={navItems} />

      <div>
        {services.map((service, index) => {
          const isFirst = index === 0;
          const isEven = index % 2 === 0;
          const Icon = service.icon;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`relative scroll-mt-32 overflow-hidden py-18 transition-colors duration-300 md:py-24 ${
                isEven
                  ? "bg-white dark:bg-[#070b14]"
                  : "border-y border-zinc-200/70 bg-zinc-50/75 dark:border-white/8 dark:bg-[#0a1122]/80"
              }`}
            >
              <div className="container relative mx-auto px-6">
                <div
                  className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-12 ${
                    isFirst
                      ? "rounded-3xl border border-brand/20 bg-brand/[0.03] p-6 dark:border-sky-400/20 dark:bg-sky-400/[0.03] sm:p-10"
                      : ""
                  }`}
                >
                  {/* Copy column */}
                  <ScrollReveal
                    variant={isEven ? "right" : "left"}
                    className={`flex flex-col gap-6 lg:col-span-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-linear-to-br from-brand to-brand-accent text-white shadow-[0_6px_18px_rgba(0,108,221,0.3)]">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand-strong dark:text-brand-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {isFirst && (
                          <span className="rounded-full border border-brand/25 bg-brand/10 px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-strong dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-[#48d8ff]">
                            Specialty
                          </span>
                        )}
                      </div>

                      <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                        {service.title}
                      </h2>

                      <div className="flex flex-col gap-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300 md:text-[17px]">
                        {service.description.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>

                    {/* Scannable two-column highlights */}
                    <div className="grid gap-4 pt-1 sm:grid-cols-2">
                      {service.lists.map((list) => (
                        <div
                          key={list.heading}
                          className="rounded-2xl border border-zinc-200/80 bg-white/80 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                        >
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-strong dark:text-brand-accent">
                            {list.heading}
                          </span>
                          <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                            {list.items.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2.5 leading-snug"
                              >
                                <span
                                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                    isFirst
                                      ? "bg-brand dark:bg-[#48d8ff]"
                                      : "bg-brand-accent/80"
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </ScrollReveal>

                  {/* Interactive visual column */}
                  <ScrollReveal
                    variant={isEven ? "left" : "right"}
                    delay={100}
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <ServiceVisual serviceId={service.id} />
                  </ScrollReveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section id="skillsets" className="scroll-mt-32 py-20 md:py-24">
        <div className="container mx-auto flex flex-col gap-10 px-6">
          <ScrollReveal className="flex max-w-3xl flex-col gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-brand-strong dark:text-brand-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent shadow-[0_0_8px_#0ca8d3]" />
              AI Skillsets
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              The specialties behind every engagement.
            </h2>
          </ScrollReveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLSETS.map((skill, idx) => {
              const Icon = skill.icon;
              return (
                <ScrollReveal
                  key={skill.title}
                  delay={idx * 60}
                  className="h-full"
                >
                  <SpotlightCard
                    className="group h-full rounded-2xl border border-zinc-200/90 bg-white/95 p-6 shadow-xs hover:border-brand-accent/45 dark:border-white/10 dark:bg-[#0d1527]/85 dark:hover:border-sky-400/35"
                    spotlightColor="rgba(12, 168, 211, 0.14)"
                    tilt={2.5}
                  >
                    <div className="flex gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand-strong transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white dark:border-sky-400/20 dark:bg-brand-accent/15 dark:text-[#48d8ff]">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display font-semibold">
                          {skill.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {skill.summary}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <IndustriesOverview />

      <section className="relative overflow-hidden bg-[#060a14] py-24 text-white">
        <div
          aria-hidden="true"
          className="ir-cyber-grid pointer-events-none absolute inset-0 opacity-25"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/15 via-transparent to-brand-accent/12" />
        <div className="container relative mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#48d8ff]">
              How We Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Every engagement is scoped around your goals.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-zinc-300">
              No surprises and no confusing contracts. Just clear communication
              from kickoff to launch.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                icon: Compass,
                title: "AI Readiness Sprint",
                description:
                  "A short, focused engagement to map your highest-value AI opportunities, assess your data, and leave you with a prioritized roadmap.",
              },
              {
                icon: Milestone,
                title: "Fixed-Scope Projects",
                description:
                  "Clear deliverables and a clear cost. We define the scope together, build to spec, and ship on schedule.",
              },
              {
                icon: SlidersHorizontal,
                title: "Monthly Retainers",
                description:
                  "Ongoing support and steady improvements for teams that want a dependable engineering partner month to month.",
              },
              {
                icon: Handshake,
                title: "Long-Term Partnerships",
                description:
                  "Embedded engineering for growing businesses. We scale alongside your team and stay invested in the results.",
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <ScrollReveal
                  key={card.title}
                  delay={idx * 70}
                  className="h-full"
                >
                  <SpotlightCard
                    className="group h-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-sky-400/40"
                    spotlightColor="rgba(72, 216, 255, 0.16)"
                    tilt={3}
                  >
                    <div className="relative flex h-full flex-col gap-4 p-8">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-brand-accent/20 text-[#48d8ff] transition-all duration-300 group-hover:scale-105 group-hover:bg-brand-accent/30 group-hover:shadow-[0_0_20px_rgba(72,216,255,0.4)]">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {card.title}
                      </h3>
                      <p className="text-base leading-relaxed text-zinc-400 group-hover:text-zinc-300">
                        {card.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <div className="container relative mx-auto px-6 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Ready to build?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 md:text-xl">
            Tell us what you&apos;re working on and we&apos;ll help map the best
            path forward.
          </p>
          <div className="mt-8 flex justify-center">
            <MagneticButton>
              <Link
                href="/contact"
                className="ir-btn-sheen inline-flex items-center justify-center rounded-full bg-linear-to-r from-brand to-brand-accent px-8 py-3.5 text-base font-semibold text-white shadow-[0_0_28px_rgba(0,108,221,0.4)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(72,216,255,0.6)]"
              >
                Schedule a Free Consultation
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>

      <FooterSpeechBubble message="Let's scope the agent that will make the biggest impact." />
    </main>
  );
}
