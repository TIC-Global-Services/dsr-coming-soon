"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { readScrollProgress } from "@/components/Reusable/scrollProgress";

type FadeRange = readonly [number, number];
type Chapter = {
  id: string;
  fadeIn: FadeRange;
  fadeOut?: FadeRange;
  anchor?: number;
  content: ReactNode;
};

function dissolve(progress: number, [start, end]: FadeRange) {
  if (start === end) return Number(progress >= end);
  const t = Math.min(1, Math.max(0, (progress - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export default function InfinityPanels({ chapters }: { chapters: readonly Chapter[] }) {
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = track.current;
    if (!root) return;

    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter-panel]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-height: 420px), (max-width: 300px)");

    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    let animation = 0;
    let settling = false;
    let previous = window.scrollY;
    let direction = 1;
    let touching = false;

    function settle() {
      if (compact.matches || touching || document.querySelector("dialog[open]")) return;
      const progress = readScrollProgress();
      // Keep users in place while a chapter is fully revealed.
      if (chapters.some(chapter => progress >= chapter.fadeIn[1] && progress <= (chapter.fadeOut?.[0] ?? 1))) return;
      const next = direction > 0
        ? chapters.find(chapter => chapter.fadeIn[1] > progress)
        : [...chapters].reverse().find(chapter => chapter.fadeIn[1] <= progress);
      if (!next) return;
      const destination = next.anchor ?? (next.fadeIn[1] + (next.fadeOut?.[0] ?? 1)) / 2;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const start = window.scrollY;
      const distance = range * destination - start;
      if (reduced.matches) { window.scrollTo({ top: start + distance, behavior: "instant" }); return; }
      const duration = Math.min(2400, 1400 + Math.abs(distance) * 0.55);
      const started = performance.now();
      settling = true;
      function animate(now: number) {
        const t = Math.min(1, (now - started) / duration);
        const eased = t * t * t * (t * (t * 6 - 15) + 10);
        window.scrollTo({ top: start + distance * eased, behavior: "instant" });
        if (t < 1) animation = requestAnimationFrame(animate);
        else { settling = false; animation = 0; }
      }
      animation = requestAnimationFrame(animate);
    }

    function onScroll() {
      const y = window.scrollY;
      if (Math.abs(y - previous) > 0.5) direction = y > previous ? 1 : -1;
      previous = y;
      update();
      clearTimeout(settleTimer);
      if (!settling) settleTimer = setTimeout(settle, 400);
    }
    function interrupt() { cancelAnimationFrame(animation); animation = 0; settling = false; clearTimeout(settleTimer); }
    function touchStart() { touching = true; interrupt(); }
    function touchEnd() { touching = false; clearTimeout(settleTimer); settleTimer = setTimeout(settle, 400); }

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
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("keydown", interrupt);
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchend", touchEnd, { passive: true });
    window.addEventListener("touchcancel", touchEnd, { passive: true });
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", update);
    reduced.addEventListener("change", update);
    compact.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchend", touchEnd);
      window.removeEventListener("touchcancel", touchEnd);
      interrupt();
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("keydown", interrupt);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", update);
      reduced.removeEventListener("change", update);
      compact.removeEventListener("change", update);
    };
  }, [chapters]);

  return (
    <main ref={track} tabIndex={-1} className="relative z-1 min-h-[calc(100svh+var(--journey-distance))] [--journey-distance:620svh] focus:outline-none compact:min-h-auto">
      <div className="sticky top-0 h-svh compact:static compact:h-auto">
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
      {chapters.map((chapter) =>
        chapter.anchor !== undefined && (
          <div
            key={chapter.id}
            id={`go-${chapter.id}`}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 h-px w-px compact:hidden"
            style={{ top: `calc(var(--journey-distance) * ${chapter.anchor})` }}
          />
        ),
      )}
    </main>
  );
}
