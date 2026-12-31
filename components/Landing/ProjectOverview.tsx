"use client";

import styles from "./ProjectOverview.module.css";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useChapterVisible } from "./useChapterVisible";

const facts = [
  { label: "Land parcel", value: "11 acres", detail: "An expansive 11-acre development thoughtfully planned to bring together open spaces, nature and elevated living." },
  { label: "Towers", value: "5 towers", detail: "Space, Earth, Fire, Water and Air are the five towers at DSR Infinity." },
  { label: "Home configurations", value: "3 & 4 BHK", detail: "Explore three- and four-bedroom home configurations across the development." },
  { label: "Home sizes", value: "1,550–3,060 sq ft", detail: "Spacious homes with well-planned layouts, crafted to complement modern lifestyles." },
];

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
        className={`${styles.facts} relative grid w-full max-w-[1114px] grid-cols-2 gap-x-3 gap-y-5 lg:h-[400px] lg:gap-10`}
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
            className={`${styles.fact} group flex min-h-24 cursor-pointer flex-col justify-center gap-2 border-b border-white/30 px-1 py-2 text-left motion-safe:transition-colors sm:px-2 lg:min-h-0 lg:border-0 lg:pb-3 ${index % 2 === 0 ? "lg:items-end lg:text-right" : "lg:items-start"} ${index < 2 ? "lg:justify-end" : "lg:justify-start"}`}
          >
            <span className={`${styles.label} text-[11px] font-semibold tracking-widest text-white/85 uppercase`}>{label}</span>
            <span className={`${styles.value} font-display text-[clamp(1.15rem,3vw,2.5rem)] leading-none text-white/65 uppercase group-aria-[pressed=true]:text-white`}>{value}</span>
            <span aria-hidden={index !== active} className={`${styles.detail} max-w-sm text-xs leading-snug sm:text-sm`}>{detail}</span>
          </button>
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-[5svh] text-center">
        <p className="font-display text-xs font-semibold tracking-widest text-[#f16f70] uppercase">Sizes as per current plans and subject to approvals</p>
        <div className="mt-3 flex justify-center gap-5 text-xs tracking-widest uppercase">
          <button type="button" className="cursor-pointer uppercase hover:underline" onClick={() => setPaused((value) => !value)}>
            {paused ? "Resume rotation" : "Pause rotation"}
          </button>
          <a href="#go-location" className="hover:underline">Next: Location <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
