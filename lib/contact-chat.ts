/**
 * Shared helpers for bringing the contact-page chat console into view.
 *
 * The anchor element (`#chat`) wraps the console without any transform, and
 * its `scroll-margin-top` (see `.ir-chat-anchor` in globals.css) accounts for
 * the sticky header, so native hash navigation and `scrollIntoView` both land
 * the console exactly in the visible area below the header.
 */

export const CONTACT_PATH = "/contact";
export const CHAT_ANCHOR_ID = "chat";
export const CONTACT_CHAT_HREF = `${CONTACT_PATH}#${CHAT_ANCHOR_ID}`;

/** Scroll the chat console into view. Returns false if it isn't on the page. */
export function scrollToContactChat(
  behavior: ScrollBehavior = "smooth",
): boolean {
  const anchor = document.getElementById(CHAT_ANCHOR_ID);
  if (!anchor) return false;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  anchor.scrollIntoView({
    behavior: reduceMotion ? "instant" : behavior,
    block: "start",
  });
  return true;
}

/**
 * Focus the chat input without scrolling, on devices with a fine pointer only
 * (on touch devices focusing would pop the on-screen keyboard and resize the
 * viewport, which is exactly the jank we're avoiding).
 */
export function focusContactChatInput() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const input = document.querySelector<HTMLInputElement>(
    `#${CHAT_ANCHOR_ID} [data-chat-input]`,
  );
  if (input && !input.disabled) input.focus({ preventScroll: true });
}
