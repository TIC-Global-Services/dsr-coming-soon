"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { compactQuery, journeyDistance, progressToDistance, progressToScroll, readScrollProgress } from "@/components/Reusable/scrollProgress";

type FadeRange = readonly [number, number];
type Chapter = {
  id: string;
  fadeIn: FadeRange;
  fadeOut?: FadeRange;
  /** Progress values where the page comes to rest. */
  stops: readonly number[];
  /** One scroll gesture moves exactly one stop. Guided chapters must come last. */
  guided?: boolean;
  /** Milliseconds to stay on this chapter before another scroll is accepted. */
  hold?: number;
  content: ReactNode;
};

const stepDuration = 900;
const chapterDuration = 2600;
/** A pause this long between wheel events means a new gesture, not leftover momentum. */
const wheelGap = 140;
const swipeDistance = 24;
const arrivalRest = 700;

function dissolve(progress: number, [start, end]: FadeRange) {
  if (start === end) return Number(progress >= end);
  const t = Math.min(1, Math.max(0, (progress - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

/** True when the gesture belongs to something else: a list, the map or a form field. */
function ownsGesture(target: EventTarget | null) {
  if (document.querySelector("dialog[open]") || (window.visualViewport?.scale ?? 1) > 1.01) return true;
  if (document.activeElement?.matches("input, textarea, select")) return true;
  for (let node = target instanceof Element ? target : null; node && node !== document.body; node = node.parentElement) {
    if (node.matches(".leaflet-container")) return true;
    if (node.scrollHeight > node.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(node).overflowY)) return true;
  }
  return false;
}

export default function InfinityPanels({ chapters }: { chapters: readonly Chapter[] }) {
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = track.current;
    if (!root) return;

    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter-panel]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia(compactQuery);
    const guidedStops = chapters.flatMap((chapter) =>
      chapter.guided ? chapter.stops.map((progress) => ({ progress, chapter })) : [],
    );
    const guideStart = () => progressToScroll(guidedStops[0].progress);

    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    let animation = 0;
    let settling = false;
    let guiding = false;
    let lockedUntil = 0;
    let previous = window.scrollY;
    let direction = 1;
    let touching = false;
    // A free scroll that began above the guided chapters. It may not carry past their first stop.
    let arriving: "wheel" | "touch" | undefined;
    let wheelTime = 0;
    let wheelDelta = 0;
    let touchX = 0;
    let touchY = 0;
    let swipe: "undecided" | "free" | "guided" | "done" = "free";

    function glide(destination: number, duration: number, onEnd?: () => void) {
      cancelAnimationFrame(animation);
      clearTimeout(settleTimer);
      const start = window.scrollY;
      const distance = destination - start;
      if (reduced.matches) {
        window.scrollTo({ top: destination, behavior: "instant" });
        onEnd?.();
        return;
      }
      const started = performance.now();
      settling = true;
      function animate(now: number) {
        const t = Math.min(1, Math.max(0, (now - started) / duration));
        const eased = t * t * t * (t * (t * 6 - 15) + 10);
        window.scrollTo({ top: start + distance * eased, behavior: "instant" });
        if (t < 1) animation = requestAnimationFrame(animate);
        else { settling = false; animation = 0; onEnd?.(); }
      }
      animation = requestAnimationFrame(animate);
    }

    function settle() {
      if (compact.matches || touching || settling || document.querySelector("dialog[open]")) return;
      const progress = readScrollProgress();
      // Keep users in place while a chapter is fully revealed.
      if (chapters.some(chapter => progress >= chapter.fadeIn[1] && progress <= (chapter.fadeOut?.[0] ?? 1))) return;
      const next = direction > 0
        ? chapters.find(chapter => chapter.fadeIn[1] > progress)
        : [...chapters].reverse().find(chapter => chapter.fadeIn[1] <= progress);
      if (!next) return;
      const destination = progressToScroll(next.stops[direction > 0 ? 0 : next.stops.length - 1]);
      glide(destination, Math.min(2400, 1400 + Math.abs(destination - window.scrollY) * 0.55));
    }

    /** The next stop in this direction, or undefined when the page should scroll freely. */
    function nextStop(step: number) {
      const y = window.scrollY;
      if (compact.matches || y < guideStart() - 2) return undefined;
      const ahead = ({ progress }: { progress: number }) => (progressToScroll(progress) - y) * step > 2;
      return step > 0 ? guidedStops.find(ahead) : guidedStops.findLast(ahead);
    }

    function guide(stop: (typeof guidedStops)[number]) {
      const within = stop.chapter.stops;
      const progress = readScrollProgress();
      const sameChapter = progress > within[0] - 0.002 && progress < within[within.length - 1] + 0.002;
      arriving = undefined;
      guiding = true;
      glide(progressToScroll(stop.progress), sameChapter ? stepDuration : chapterDuration, () => {
        guiding = false;
        lockedUntil = performance.now() + (stop.chapter.hold ?? 0);
      });
    }

    const busy = () => guiding || performance.now() < lockedUntil;

    /** Ends a flick at the first guided stop, including the phone's own momentum. */
    function catchArrival() {
      const start = guideStart();
      if (!arriving || compact.matches || settling || window.scrollY <= start + 1) return;
      if (arriving === "touch") {
        document.documentElement.style.overflow = "hidden";
        requestAnimationFrame(() => document.documentElement.style.removeProperty("overflow"));
      }
      window.scrollTo({ top: start, behavior: "instant" });
      // The rest of this flick must not open the next stop as well.
      lockedUntil = performance.now() + arrivalRest;
    }

    function onScroll() {
      catchArrival();
      const y = window.scrollY;
      if (Math.abs(y - previous) > 0.5) direction = y > previous ? 1 : -1;
      previous = y;
      update();
      clearTimeout(settleTimer);
      if (!settling) settleTimer = setTimeout(settle, 400);
    }

    function interrupt() {
      cancelAnimationFrame(animation);
      animation = 0;
      settling = false;
      guiding = false;
      clearTimeout(settleTimer);
    }

    function onWheel(event: WheelEvent) {
      // The event's own time, so a slow frame can't make one flick look like several.
      const now = event.timeStamp;
      const delta = Math.abs(event.deltaY) * (event.deltaMode ? 40 : 1);
      // Trackpad momentum only fades. A pause, or a strong push that isn't fading, is a new gesture.
      const paused = now - wheelTime > wheelGap;
      const fresh = paused || (delta >= 50 && delta >= wheelDelta);
      wheelTime = now;
      wheelDelta = delta;

      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || ownsGesture(event.target)) return;
      const stop = nextStop(Math.sign(event.deltaY));
      if (!stop) {
        if (guiding) { event.preventDefault(); return; }
        interrupt();
        if (window.scrollY < guideStart() - 2) arriving = "wheel";
        else if (paused) arriving = undefined;
        return;
      }
      event.preventDefault();
      // A flick can reach the first stop before its scroll event fires. Rest there first.
      if (arriving === "wheel" && !guiding) {
        arriving = undefined;
        if (!paused) {
          window.scrollTo({ top: guideStart(), behavior: "instant" });
          lockedUntil = performance.now() + arrivalRest;
          return;
        }
      }
      if (fresh && !busy()) guide(stop);
    }

    function touchStart(event: TouchEvent) {
      touching = true;
      arriving = undefined;
      touchX = event.touches[0].clientX;
      touchY = event.touches[0].clientY;
      swipe = event.touches.length > 1 || ownsGesture(event.target) ? "free" : "undecided";
      if (!guiding) interrupt();
    }

    function touchMove(event: TouchEvent) {
      if (event.touches.length > 1) swipe = "free";
      if (swipe === "free") return;
      const dx = touchX - event.touches[0].clientX;
      const dy = touchY - event.touches[0].clientY;
      if (!dx && !dy) return;
      if (swipe === "undecided") {
        const vertical = Math.abs(dy) >= Math.abs(dx);
        if (!vertical || (!guiding && !nextStop(Math.sign(dy)))) {
          swipe = "free";
          if (vertical && window.scrollY < guideStart() - 2) arriving = "touch";
          return;
        }
        swipe = "guided";
      }
      if (event.cancelable) event.preventDefault();
      if (swipe === "guided" && Math.abs(dy) >= swipeDistance && !busy()) {
        const stop = nextStop(Math.sign(dy));
        swipe = "done";
        if (stop) guide(stop);
      }
    }

    function touchEnd(event: TouchEvent) {
      if (event.touches.length) return;
      touching = false;
      if (settling) return;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 400);
    }

    function onKey(event: KeyboardEvent) {
      const back = event.key === "ArrowUp" || event.key === "PageUp" || (event.key === " " && event.shiftKey);
      const forward = event.key === "ArrowDown" || event.key === "PageDown" || (event.key === " " && !event.shiftKey);
      const control = event.key === " " && event.target instanceof Element && event.target.closest("button, a, summary");
      const modified = event.ctrlKey || event.metaKey || event.altKey;
      if ((back || forward) && !modified && !control && !event.defaultPrevented && !ownsGesture(event.target)) {
        const stop = nextStop(forward ? 1 : -1);
        if (stop || guiding) {
          event.preventDefault();
          if (stop && !busy()) guide(stop);
          return;
        }
      }
      arriving = undefined;
      if (!guiding) interrupt();
    }

    // Links and buttons may move the page themselves, so they take over from any glide.
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element) || !event.target.closest("a, button")) return;
      arriving = undefined;
      if (!settling) return;
      interrupt();
      settleTimer = setTimeout(settle, 400);
    }

    function update() {
      const progress = readScrollProgress();
      panels.forEach((panel, index) => {
        const chapter = chapters[index];
        const entrance = dissolve(progress, chapter.fadeIn);
        const exit = chapter.fadeOut ? dissolve(progress, chapter.fadeOut) : 0;
        const opacity = entrance * (1 - exit);
        const visible = reduced.matches ? Number(opacity >= 0.5) : opacity;

        if (panel.contains(document.activeElement) && visible < 0.5 && !compact.matches) {
          root?.focus({ preventScroll: true });
        }

        panel.inert = !compact.matches && visible < 0.5;
        panel.dataset.visible = String(visible > 0);
        panel.style.setProperty("--chapter-opacity", String(visible));
        panel.style.setProperty("--chapter-reveal", String(reduced.matches ? 1 : Math.max(0, entrance * 1.4 - 0.4)));
      });
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchmove", touchMove, { passive: false });
    window.addEventListener("touchend", touchEnd, { passive: true });
    window.addEventListener("touchcancel", touchEnd, { passive: true });
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", update);
    reduced.addEventListener("change", update);
    compact.addEventListener("change", update);
    return () => {
      interrupt();
      document.documentElement.style.removeProperty("overflow");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchmove", touchMove);
      window.removeEventListener("touchend", touchEnd);
      window.removeEventListener("touchcancel", touchEnd);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", update);
      reduced.removeEventListener("change", update);
      compact.removeEventListener("change", update);
    };
  }, [chapters]);

  return (
    <main
      ref={track}
      tabIndex={-1}
      // 100lvh: the full distance stays reachable once a phone's address bar has slid away.
      className="relative z-1 min-h-[calc(100lvh+var(--journey-distance))] focus:outline-none compact:min-h-auto"
      style={{ "--journey-distance": `${journeyDistance}svh` } as CSSProperties}
    >
      <div data-journey-stage className="sticky top-0 h-svh compact:static compact:h-auto">
        {chapters.map((chapter) => (
          <div
            key={chapter.id}
            data-chapter-panel={chapter.id}
            className="pointer-events-none invisible absolute inset-0 opacity-[var(--chapter-opacity,0)] data-[visible=true]:pointer-events-auto data-[visible=true]:visible data-[visible=true]:opacity-[var(--chapter-opacity,1)] [&:first-child:not([data-visible])]:pointer-events-auto [&:first-child:not([data-visible])]:visible [&:first-child:not([data-visible])]:opacity-[var(--chapter-opacity,1)] compact:pointer-events-auto! compact:visible! compact:relative compact:opacity-100! compact:[--chapter-reveal:1]!"
          >
            {chapter.content}
          </div>
        ))}
      </div>
      {chapters.map((chapter) => (
        <div
          key={chapter.id}
          id={`go-${chapter.id}`}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 h-px w-px compact:hidden"
          style={{ top: `${progressToDistance(chapter.stops[0])}svh` }}
        />
      ))}
    </main>
  );
}
