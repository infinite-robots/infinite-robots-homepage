import type { Metadata } from "next";
import Link from "next/link";

import { ProfileCard } from "@/components/about/ProfileCard";
import { FooterSpeechBubble } from "@/components/common/FooterSpeechBubble";
import { SlimPageHeader } from "@/components/common/SlimPageHeader";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team behind Infinite Robots: senior engineers building production AI agents, harness engineering, and AI integrations for real businesses.",
};

export default function AboutPage() {
  return (
    <main className="bg-white text-zinc-900 dark:bg-brand-surface dark:text-zinc-100">
      <SlimPageHeader
        title="About Us"
        description="We're a senior engineering team that helps businesses integrate AI: agents, the harnesses that keep them reliable, and the systems they plug into."
      />

      <section className="border-b border-zinc-100 py-16 dark:border-zinc-800 md:py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                The Team
              </span>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                The Humans of Infinite Robots
              </h2>
              <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
                We&rsquo;re a small, focused team. We value thoughtful
                engineering, steady collaboration, and systems that feel good to
                use.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-4 md:gap-12 md:*:col-span-2 md:[&>*:last-child:nth-child(odd)]:col-start-2">
              <ProfileCard
                name="Andrew"
                title="Founder / Product &amp; UI/UX"
                bio="Andrew is the founder and product lead, responsible for
                  setting the vision and ensuring everything we build is
                  thoughtful, polished, and effective. He brings over 10 years
                  of full-stack experience across startups and enterprise
                  systems. His strength is turning big ideas into software that
                  actually delivers."
                imageUrl="/drew.jpg"
              />
              <ProfileCard
                name="Christopher Sivori"
                title="Product &amp; Applied AI"
                bio="Christopher focuses on product and applied AI, making sure
                  what we build is useful, trustworthy, and fits how people
                  already work. He brings more than 15 years of experience
                  building software platforms, including six years leading
                  platform development for utility energy programs. His strength
                  is turning messy, real-world processes into AI products people
                  can rely on."
                imageUrl="/christopher.jpg"
                href="https://projects.sivori.xyz"
              />
              <ProfileCard
                name="Ralph"
                title="Distributed Systems &amp; Backend Engineering"
                bio="Ralph is our resident systems wizard, the kind of engineer
                  who can summon scalable architecture from thin air and tame
                  even the most unruly distributed systems. He's led teams,
                  built platforms, and guided products from vague idea to
                  production reality. Around here, we just say: if it's
                  complicated, give it to Ralph."
                imageUrl="/ralph.jpg"
              />
              <ProfileCard
                name="Stewart"
                title="Cloud Architecture & Agentic AI Engineering"
                bio="Stewart is a full-stack engineer with 15+ years spanning
                  datacenters, cloud, and product, including time at AWS as a Cloud
                  Architect. He builds the foundations and agentic AI systems behind
                  modern apps: orchestration, graph workflows, and deployment pipelines.
                  If it needs to scale, integrate, or think for itself, that's his
                  domain."
                imageUrl="/stewart.jpg"
              />
              <ProfileCard
                name="Will"
                title="Creative Design &amp; Visual Art"
                bio="Will brings the kind of creative vision and artistic sensibility
                  that makes everything we build not just functional, but genuinely
                  beautiful. He's the steady hand that keeps projects moving, the
                  creative problem-solver who makes the impossible feel
                  straightforward, and frankly, just the coolest person on the team."
                imageUrl="/will.jpg"
              />
              <ProfileCard
                name="Brad"
                title="Brand &amp; Marketing Strategy"
                bio="Brad brings a deep understanding of both the technical and
                  creative sides of digital presence. He's been building on the web
                  long enough to see it evolve from simple pages to complex
                  platforms, and he knows how to make businesses look and feel
                  as polished on the outside as they are solid underneath."
                imageUrl="/brad.jpg"
              />
              <ProfileCard
                name="Nicholas"
                title="Agentic AI &amp; Harness Engineering"
                bio="Nicholas builds the agents and the harnesses that keep them
                  honest: multi-agent planners, retrieval pipelines, and the eval
                  suites that decide what's allowed to ship. He's been shipping
                  production systems since 2017, including a sync service that
                  handles over a billion messages a month. When an agent says
                  it's done, Nicholas is the one who checks."
                imageUrl="/nicholas.jpg"
                href="https://nicholashopper.com"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col gap-6">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Philosophy
              </span>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Our Approach
              </h2>
              <div className="space-y-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
                <p>Technology should reduce friction, not create it.</p>
                <p>
                  Our goal is to understand how your business actually works day
                  to day, then build tools and systems that support that rhythm
                  reliably, quietly, and efficiently.
                </p>
                <p>
                  We believe people do their best work when they&rsquo;re not
                  buried in busywork, fragmented tools, or unclear systems.
                  Every business has tasks that need to happen consistently,
                  like follow-ups, reminders, handoffs, record-keeping, and
                  service delivery sequencing. These keep a business running,
                  but they don&rsquo;t need to be done by hand.
                </p>
                <p>
                  &ldquo;Infinite Robots&rdquo; is our way of describing the
                  systems we build: digital processes that run quietly in the
                  background, supporting your team without demanding constant
                  attention. They don&rsquo;t replace the human parts of your
                  work; they make more room for them. Increasingly, that means
                  AI agents working alongside your team to handle document
                  processing, surface insights, and automate workflows that used
                  to take hours of manual effort.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6 border-t border-zinc-100 pt-12 dark:border-zinc-800 md:border-l md:border-t-0 md:border-zinc-100 md:pl-12 md:pt-0 md:dark:border-zinc-800">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                How We Work
              </span>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                What You Can Expect Working With Us
              </h2>
              <p>
                We work in steady, transparent cycles, sharing progress early
                and often so there are no surprises. Every project starts by
                understanding your priorities and how your business actually
                runs day to day. From there, we design and build systems that
                are straightforward to use, dependable over time, and flexible
                enough to evolve as your needs change. Our work doesn&rsquo;t
                end at launch; we stay available to support, refine, and improve
                as your business grows.
              </p>
              <div className="space-y-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
                <div>
                  <p className="font-medium text-zinc-800 dark:text-zinc-100">
                    We focus on:
                  </p>
                  <ul className="mt-4 space-y-3 text-base text-zinc-700 dark:text-zinc-300 md:text-lg">
                    <li className="flex gap-3 leading-relaxed">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600"
                        aria-hidden="true"
                      />
                      <span>Straightforward workflows</span>
                    </li>
                    <li className="flex gap-3 leading-relaxed">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600"
                        aria-hidden="true"
                      />
                      <span>Clean, dependable design</span>
                    </li>
                    <li className="flex gap-3 leading-relaxed">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600"
                        aria-hidden="true"
                      />
                      <span>Systems that scale without breaking</span>
                    </li>
                    <li className="flex gap-3 leading-relaxed">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600"
                        aria-hidden="true"
                      />
                      <span>
                        Long-term partnerships over one-off deliveries
                      </span>
                    </li>
                  </ul>
                </div>
                <p>
                  AI moves fast. We keep up with it so you don&rsquo;t have to,
                  and we only ship what holds up in production.
                </p>
                <p>We care about solving real problems in ways that last.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            We&rsquo;d like to learn how your business works and where the
            biggest bottlenecks or opportunities are.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 md:text-xl">
            If you&rsquo;re ready to put AI to work in your operations:
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-brand px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              Schedule a Free Consultation
            </Link>
          </div>
        </div>
      </section>

      <FooterSpeechBubble message="Let’s design the systems and agents that keep your team moving." />
    </main>
  );
}
