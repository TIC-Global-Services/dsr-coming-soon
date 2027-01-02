import { useEffect, useRef } from "react";
import { hasSubmittedLead } from "@/lib/leads";

const idleDelay = 5000;
/** Most times the form opens by itself on one page load. */
const maxPrompts = 3;
/** How far, in screens, the visitor must move on before being asked again. */
const movedOn = 0.8;
const activity = ["scroll", "wheel", "pointerdown", "pointermove", "touchstart", "touchmove", "keydown"] as const;

/**
 * Calls `onIdle` after five seconds without any interaction. Once the form has been closed,
 * it waits until the visitor has scrolled somewhere else before asking again.
 */
export function useIdlePrompt(onIdle: () => void, open: boolean) {
  const callback = useRef(onIdle);
  useEffect(() => { callback.current = onIdle; });
  const prompts = useRef(0);
  /** Scroll position where the form was last opened. */
  const openedAt = useRef<number | null>(null);

  useEffect(() => {
    if (open) {
      openedAt.current = window.scrollY;
      return;
    }
    if (hasSubmittedLead()) return;
    let timer: ReturnType<typeof setTimeout>;

    function restart() {
      clearTimeout(timer);
      if (!document.hidden && prompts.current < maxPrompts) timer = setTimeout(prompt, idleDelay);
    }

    function prompt() {
      if (hasSubmittedLead()) return;
      const last = openedAt.current;
      if (last !== null && Math.abs(window.scrollY - last) < window.innerHeight * movedOn) return;
      // Never cover a form that someone is filling in.
      if (document.activeElement?.matches("input, textarea, select")) { restart(); return; }
      prompts.current += 1;
      callback.current();
    }

    restart();
    activity.forEach((name) => window.addEventListener(name, restart, { passive: true, capture: true }));
    document.addEventListener("visibilitychange", restart);
    return () => {
      clearTimeout(timer);
      activity.forEach((name) => window.removeEventListener(name, restart, { capture: true }));
      document.removeEventListener("visibilitychange", restart);
    };
  }, [open]);
}
