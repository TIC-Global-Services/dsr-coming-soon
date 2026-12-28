"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { readScrollProgress } from "@/components/Reusable/scrollProgress";
import styles from "./InfinityPanels.module.css";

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
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", update);
    reduced.addEventListener("change", update);
    compact.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", update);
      reduced.removeEventListener("change", update);
      compact.removeEventListener("change", update);
    };
  }, [chapters]);

  return (
    <main ref={track} tabIndex={-1} className={styles.track}>
      <div className={styles.stage}>
        {chapters.map((chapter) => (
          <div
            key={chapter.id}
            data-chapter-panel={chapter.id}
            className={styles.panel}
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
            className={styles.anchor}
            style={{ top: `calc(var(--journey-distance) * ${chapter.anchor})` }}
          />
        ),
      )}
    </main>
  );
}
