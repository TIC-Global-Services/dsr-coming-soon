"use client";

import { useEffect, useState } from "react";
import type { RefObject } from "react";

export function useChapterVisible(ref: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    const panel = element?.closest<HTMLElement>("[data-chapter-panel]");
    if (!element) return;

    let intersects = false;
    const update = () => setVisible(intersects && !panel?.inert && !document.hidden);
    const viewport = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      update();
    });
    viewport.observe(element);

    const chapter = new MutationObserver(update);
    if (panel) chapter.observe(panel, { attributes: true, attributeFilter: ["inert"] });
    document.addEventListener("visibilitychange", update);
    return () => {
      viewport.disconnect();
      chapter.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref]);

  return visible;
}
