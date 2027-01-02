import { useEffect, useRef } from "react";
import { hasSubmittedLead } from "@/lib/leads";

const idleDelay = 5000;
const activity = ["scroll", "wheel", "pointerdown", "pointermove", "touchstart", "touchmove", "keydown"] as const;

/** Calls `onIdle` once per page load, after five seconds without any interaction. */
export function useIdlePrompt(onIdle: () => void, dismissed: boolean) {
  const callback = useRef(onIdle);
  useEffect(() => { callback.current = onIdle; });

  useEffect(() => {
    if (dismissed || hasSubmittedLead()) return;
    let timer: ReturnType<typeof setTimeout>;

    function restart() {
      clearTimeout(timer);
      if (!document.hidden) timer = setTimeout(prompt, idleDelay);
    }

    function prompt() {
      if (hasSubmittedLead()) return;
      // Never cover a form that someone is filling in.
      if (document.activeElement?.matches("input, textarea, select")) { restart(); return; }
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
  }, [dismissed]);
}
