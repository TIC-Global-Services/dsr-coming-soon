"use client";

import { useEffect, useRef } from "react";
import type { Landmark } from "@/data/Content/ProjectLocation";

type Props = { places: Landmark[]; selected: number; onSelect: (index: number) => void };

/** Three-row wheel; the centred row is the selection. Remount (via `key`) to reset. */
export default function PlacePicker({ places, selected, onSelect }: Props) {
  const list = useRef<HTMLOListElement>(null);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(scrollTimer.current), []);

  const clamp = (index: number) => Math.max(0, Math.min(places.length - 1, index));
  const rowHeight = () => list.current?.firstElementChild?.getBoundingClientRect().height ?? 0;

  function select(index: number) {
    onSelect(index);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    list.current?.scrollTo({ top: rowHeight() * index, behavior });
  }

  return (
    <div className="relative">
      <p id="places-scroll-hint" className="sr-only">Scroll / swipe <span aria-hidden="true">·</span> {selected + 1} of {places.length}</p>
      <ol
        ref={list}
        aria-label="Nearby places"
        aria-describedby="places-scroll-hint"
        className="relative h-[calc(var(--row)*3)] snap-y snap-mandatory overflow-y-auto overscroll-y-contain py-[var(--row)] [--row:3.4rem] [scrollbar-width:none] short:[--row:2.8rem] tiny:[--row:2.3rem] lg:[--row:3.8rem]"
        onScroll={() => {
          clearTimeout(scrollTimer.current);
          scrollTimer.current = setTimeout(() => {
            const height = rowHeight();
            if (list.current && height) onSelect(clamp(Math.round(list.current.scrollTop / height)));
          }, 160);
        }}
        onKeyDown={(event) => {
          if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
          event.preventDefault();
          const step = event.key === "ArrowDown" ? 1 : -1;
          const index = event.key === "Home" ? 0 : event.key === "End" ? places.length - 1 : clamp(selected + step);
          select(index);
          list.current?.querySelectorAll("button")[index]?.focus({ preventScroll: true });
        }}
      >
        {places.map(({ name }, index) => (
          <li key={name} className="h-[var(--row)] snap-center">
            <button
              type="button"
              aria-pressed={index === selected}
              onClick={() => select(index)}
              className="flex h-full w-full cursor-pointer items-center justify-center gap-[0.65rem] px-[0.65rem] py-2 text-center text-[12px] leading-[1.3] text-white opacity-20 outline-[#f16f70] -outline-offset-2 transition-opacity duration-[280ms] ease-[ease] focus-visible:outline-1 aria-pressed:opacity-100! motion-reduce:transition-none lg:justify-end lg:text-right lg:text-[13px] lg:opacity-30 lg:focus-visible:opacity-70"
            >
              <span className="text-[10px] tracking-widest text-[#f16f70]">{String(index + 1).padStart(2, "0")}</span>
              <span>{name}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
