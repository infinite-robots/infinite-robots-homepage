/**
 * Remembers the last known mouse position across client-side navigations.
 *
 * Pointer-reactive effects mount fresh on every route change and otherwise
 * have no idea where the cursor is until the next `pointermove`, so they
 * start centred and then visibly snap to the cursor. Reading this memory on
 * mount lets them start in the right place.
 */

export interface PointerPosition {
  /** Viewport X in CSS pixels. */
  x: number;
  /** Viewport Y in CSS pixels. */
  y: number;
}

let lastPointer: PointerPosition | null = null;
let listening = false;

function handleMove(event: PointerEvent) {
  if (event.pointerType !== "mouse") return;
  lastPointer = { x: event.clientX, y: event.clientY };
}

function handleOut(event: PointerEvent) {
  if (!event.relatedTarget) lastPointer = null;
}

/** Start tracking (idempotent; safe to call from many components). */
export function ensurePointerMemory() {
  if (listening || typeof window === "undefined") return;
  listening = true;
  // Capture phase so nothing that stops propagation can hide the pointer.
  window.addEventListener("pointermove", handleMove, {
    passive: true,
    capture: true,
  });
  document.documentElement.addEventListener("pointerout", handleOut, {
    passive: true,
  });
  window.addEventListener("blur", () => {
    lastPointer = null;
  });
}

/** Last known mouse position inside the viewport, or null if unknown/outside. */
export function getLastPointer(): PointerPosition | null {
  return lastPointer;
}
