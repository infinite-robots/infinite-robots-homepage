"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

import {
  CHAT_ANCHOR_ID,
  CONTACT_CHAT_HREF,
  CONTACT_PATH,
  focusContactChatInput,
  scrollToContactChat,
} from "@/lib/contact-chat";

type ContactLinkProps = Omit<ComponentProps<typeof Link>, "href">;

/**
 * Link to the contact page that always lands on the chat console.
 *
 * From another page it navigates to `/contact#chat` (Next scrolls to the
 * anchor, whose scroll-margin clears the sticky header). When already on the
 * contact page it smoothly scrolls the console back into view instead of
 * doing a no-op same-URL navigation.
 */
export function ContactLink({ onClick, children, ...props }: ContactLinkProps) {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    // Let modified clicks (new tab/window) behave normally.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    if (pathname !== CONTACT_PATH) return;

    if (scrollToContactChat("smooth")) {
      event.preventDefault();
      if (window.location.hash !== `#${CHAT_ANCHOR_ID}`) {
        window.history.replaceState(
          window.history.state,
          "",
          CONTACT_CHAT_HREF,
        );
      }
      focusContactChatInput();
    }
  };

  return (
    <Link href={CONTACT_CHAT_HREF} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}

/**
 * Drop-in replacement for `next/link` in nav lists: renders a ContactLink for
 * the contact page (so it lands on the chat) and a plain Link otherwise.
 */
export function SiteNavLink({ href, ...props }: ComponentProps<typeof Link>) {
  if (href === CONTACT_PATH) return <ContactLink {...props} />;
  return <Link href={href} {...props} />;
}
