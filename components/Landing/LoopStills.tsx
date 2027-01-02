"use client";

import { useEffect, useRef, useState } from "react";
import { readScrollProgress, sampleScroll } from "@/components/Reusable/scrollProgress";
import { loopStills } from "@/data/Content/InfinityJourney";

/**
 * Pre-rendered loop. The hero still is in the HTML, so it shows even if scripts or WebGL never
 * start. The chapter stills load only when someone scrolls without a working 3D model.
 */
export default function LoopStills({ live }: { live: boolean }) {
  const layer = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (live) return;
    function update() {
      const progress = readScrollProgress();
      if (progress > 0.03) setScrolled(true);
      const { from, to, mix } = sampleScroll(loopStills, progress);
      const exit = 1 - Math.min(1, Math.max(0, (progress - 0.784) / 0.049));
      layer.current?.querySelectorAll<HTMLElement>("[data-still]").forEach((still) => {
        const id = still.dataset.still;
        const share = (id === from.id ? 1 - mix : 0) + (id === to.id ? mix : 0);
        still.style.opacity = String(share * exit);
      });
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [live, scrolled]);

  return (
    <div
      ref={layer}
      data-loop-stills
      className={`absolute inset-x-0 top-0 h-svh ${live ? "opacity-0 transition-opacity duration-500" : ""}`}
    >
      {loopStills.slice(0, scrolled ? undefined : 1).map(({ id }, index) => (
        <picture key={id} data-still={id} className="absolute inset-0" style={{ opacity: index ? 0 : 1 }}>
          <source media="(min-aspect-ratio: 1/1)" srcSet={`/assets/loop/${id}-wide.webp`} />
          <img
            src={`/assets/loop/${id}-tall.webp`}
            alt=""
            fetchPriority={index ? "auto" : "high"}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
      ))}
    </div>
  );
}
