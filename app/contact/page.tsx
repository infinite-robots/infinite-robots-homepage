import type { Metadata } from "next";

import { ContactChatAnchor } from "@/components/chat/ContactChatAnchor";
import { ChatConsole } from "@/components/chat/ChatWidget";
import { FooterSpeechBubble } from "@/components/common/FooterSpeechBubble";
import { SlimPageHeader } from "@/components/common/SlimPageHeader";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Chat with Infinite Robots about your project: AI agents, harness engineering, MCP integrations, or a free consultation.",
};

export default function ContactPage() {
  return (
    <main className="bg-white text-zinc-900 transition-colors duration-300 dark:bg-[#070b14] dark:text-zinc-100">
      <SlimPageHeader
        title="Contact"
        description="Chat directly with our AI assistant about what you're building. Leave your email or phone number and our engineers will follow up within one business day."
      />

      <section id="contact-chat" className="relative py-6 md:py-16">
        <div
          aria-hidden="true"
          className="ir-dot-matrix pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000_25%,transparent_100%)]"
        />
        <div className="container relative mx-auto px-3 sm:px-6">
          <ContactChatAnchor>
            <ScrollReveal variant="fade">
              <ChatConsole inline />
            </ScrollReveal>
          </ContactChatAnchor>

          <div className="mx-auto mt-6 max-w-3xl px-3 md:mt-8 space-y-2 text-center text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            <p>
              Every conversation goes straight to our engineering team. Share
              your goals and contact info in the chat and we&rsquo;ll follow up
              within one business day.
            </p>
          </div>
        </div>
      </section>

      <FooterSpeechBubble message="We look forward to working with you." />
    </main>
  );
}
