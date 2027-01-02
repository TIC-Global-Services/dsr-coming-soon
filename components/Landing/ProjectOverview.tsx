"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useChapterVisible } from "./useChapterVisible";
import { overviewFacts as facts, overviewNote } from "@/data/Content/ProjectOverview";

export default function ProjectOverview() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function clearHover() {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  }
  useEffect(() => () => { if (hoverTimer.current) clearTimeout(hoverTimer.current); }, []);
  const section = useRef<HTMLElement>(null);
  const visible = useChapterVisible(section);

  useEffect(() => {
    if (!visible || hovering || focused || paused) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % facts.length), 5000);
    return () => window.clearTimeout(timer);
  }, [active, visible, hovering, focused, paused]);

  return (
    <section ref={section} className="relative grid min-h-svh place-items-center px-4 pt-24 pb-24 text-white sm:px-8" aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="sr-only">Project at a glance</h2>
      <div
        className="relative grid w-full max-w-[280px] grid-cols-1 opacity-[var(--chapter-reveal,1)] lg:h-[400px] lg:max-w-[1114px] lg:grid-cols-2 lg:gap-10"
        data-chapter-copy
        onPointerLeave={() => { clearHover(); setHovering(false); }}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="absolute inset-y-0 left-1/2 w-px">
            <Image src="/assets/overview/top.svg" alt="" width={180} height={1} className="absolute top-[89px] left-1/2 max-w-none -translate-x-1/2 rotate-90" />
            <Image src="/assets/overview/bottom.svg" alt="" width={180} height={1} className="absolute bottom-[89px] left-1/2 max-w-none -translate-x-1/2 rotate-90" />
          </div>
          <div className="absolute top-1/2 right-[calc(50%+20px)] left-0 overflow-hidden">
            <Image src="/assets/overview/left.svg" alt="" width={537} height={1} className="ml-auto max-w-none" />
          </div>
          <div className="absolute top-1/2 right-0 left-[calc(50%+20px)] overflow-hidden">
            <Image src="/assets/overview/right.svg" alt="" width={537} height={1} className="max-w-none" />
          </div>
        </div>
        {facts.map(({ label, value, detail }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === active}
            aria-label={`${label}, ${value}`}
            onClick={() => { clearHover(); setActive(index); }}
            onFocus={() => { clearHover(); setActive(index); }}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              setHovering(true);
              clearHover();
              hoverTimer.current = setTimeout(() => setActive(index), 140);
            }}
            onPointerLeave={clearHover}
            className={`group flex max-lg:relative cursor-pointer flex-col items-center justify-center gap-2.5 px-0 py-[18px] text-center outline-offset-6 motion-safe:transition-colors max-lg:aria-pressed:pb-5! max-lg:[@media(max-height:650px)]:py-3 lg:gap-2 lg:px-2 lg:pt-2 lg:pb-3 ${index % 2 === 0 ? "lg:items-end lg:text-right" : "lg:items-start lg:text-left"} ${index < 2 ? "lg:justify-end" : "lg:justify-start"} ${index > 0 ? `max-lg:before:absolute max-lg:before:top-0 max-lg:before:h-px max-lg:before:bg-[linear-gradient(90deg,transparent,#ffffff40,transparent)] ${index - 1 === active ? "max-lg:before:left-0 max-lg:before:w-full" : "max-lg:before:left-[calc(50%-50px)] max-lg:before:w-[100px]"}` : ""}`}
          >
            <span className="text-[10px] font-semibold tracking-widest text-white/85 uppercase transition-opacity duration-400 ease-[ease] group-aria-[pressed=false]:max-lg:hidden group-aria-[pressed=false]:lg:opacity-0 motion-reduce:transition-none lg:text-[11px]">{label}</span>
            <span className="font-display text-[28px] leading-none text-white uppercase transition-colors duration-[480ms] ease-[ease] motion-reduce:transition-none max-lg:[@media(max-height:650px)]:text-[24px] lg:text-[clamp(1.15rem,3vw,2.5rem)] lg:text-white/65 lg:group-aria-pressed:text-white">{value}</span>
            <span aria-hidden={index !== active} className="max-w-[280px] text-[12px] leading-4 opacity-0 transition-opacity duration-[260ms] ease-[ease-out] group-aria-pressed:opacity-100 group-aria-pressed:duration-[480ms] group-aria-[pressed=false]:max-lg:hidden motion-reduce:transition-none lg:min-h-[3lh] lg:max-w-sm lg:text-[14px] lg:leading-snug">{detail}</span>
          </button>
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-[5svh] text-center">
        <p className="font-display text-xs font-semibold tracking-widest text-[#f16f70] uppercase">{overviewNote}</p>
        <div className="mt-3 flex justify-center gap-5 text-xs tracking-widest uppercase">
          <button type="button" className="cursor-pointer uppercase hover:underline" onClick={() => setPaused((value) => !value)}>
            {paused ? "Resume rotation" : "Pause rotation"}
          </button>
          <a href="#go-location" className="hover:underline compact:hidden">Next: Location <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
