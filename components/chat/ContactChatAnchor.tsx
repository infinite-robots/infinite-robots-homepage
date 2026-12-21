"use client";

import { type ReactNode, useEffect } from "react";

import {
  CHAT_ANCHOR_ID,
  focusContactChatInput,
  scrollToContactChat,
} from "@/lib/contact-chat";

/**
 * Untransformed scroll target around the contact chat console. Its CSS sets
 * the console height to fit the viewport below the sticky header and a
 * matching scroll-margin, so a scroll lands it perfectly framed.
 *
 * When the page is opened with `#chat` (header Contact link, CTAs, a shared
 * link), it re-aligns once layout has settled, in case fonts or images shifted
 * things after the initial anchor jump, and focuses the input on desktop.
 */
export function ContactChatAnchor({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.location.hash !== `#${CHAT_ANCHOR_ID}`) return;

    let frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(() => {
        scrollToContactChat("instant");
        focusContactChatInput();
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div id={CHAT_ANCHOR_ID} className="ir-chat-anchor">
      {children}
    </div>
  );
}
