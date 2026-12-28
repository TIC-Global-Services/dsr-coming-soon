"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { distanceFromSite, landmarks } from "@/data/Content/ProjectLocation";
import LocationMap from "./LocationMap";
import styles from "./ProjectLocation.module.css";
import { useChapterVisible } from "./useChapterVisible";

function centerRow(list: HTMLOListElement, index: number, behavior: ScrollBehavior) {
  const rowHeight = list.children[index]?.getBoundingClientRect().height ?? 0;
  list.scrollTo({ top: rowHeight * index, behavior });
}

export default function ProjectLocation() {
  const [selected, setSelected] = useState(1);
  const section = useRef<HTMLElement>(null);
  const picker = useRef<HTMLOListElement>(null);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const visible = useChapterVisible(section);
  const landmark = landmarks[selected];
  const distance = distanceFromSite(landmark.coordinates).toFixed(1);
  const [latitude, longitude] = landmark.coordinates;
  const fullMap = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=15/${latitude}/${longitude}`;

  useEffect(() => {
    if (picker.current) centerRow(picker.current, 1, "instant");
    return () => clearTimeout(scrollTimer.current);
  }, []);

  function select(index: number) {
    const list = picker.current;
    if (!list) return;
    setSelected(index);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    centerRow(list, index, reduced ? "instant" : "smooth");
  }

  function selectCentered() {
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      const list = picker.current;
      const rowHeight = list?.firstElementChild?.getBoundingClientRect().height;
      if (!list || !rowHeight) return;
      setSelected(Math.max(0, Math.min(landmarks.length - 1, Math.round(list.scrollTop / rowHeight))));
    }, 120);
  }

  return (
    <section ref={section} aria-labelledby="location-heading" className="grid min-h-svh content-center gap-3 px-4 pt-20 pb-5 text-white sm:px-6 lg:grid-cols-[1fr_minmax(0,2.55fr)_1fr] lg:items-center lg:gap-8 lg:px-[50px] lg:pb-20">
      <div data-chapter-copy>
        <p className="font-display text-[11px] uppercase">Location</p>
        <h2 id="location-heading" className="mt-1 font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.1] font-bold tracking-tight uppercase">
          Kondapur,<br className="hidden lg:block" />{" "}
          <span className="text-[#eb5355]">Hyderabad</span>.
        </h2>
      </div>
      <figure className="relative isolate aspect-[33/20] max-h-[34svh] w-full overflow-hidden rounded-[20px] bg-[#101112] lg:max-h-none">
        {visible && <LocationMap destination={landmark} />}
        <a href={fullMap} target="_blank" rel="noopener" aria-label="Open selected place in OpenStreetMap" className="absolute top-3 right-3 z-[500] grid size-10 place-items-center rounded-[10px] border border-white/20 bg-black/60 hover:bg-black lg:top-5 lg:right-5">
          <Image src="/assets/location/expand.svg" alt="" width={40} height={40} className="rotate-180" />
        </a>
      </figure>
      <div className="min-w-0 lg:text-right" data-chapter-copy>
        <ol
          ref={picker}
          aria-label="Nearby places"
          className={styles.picker}
          onScroll={selectCentered}
          onKeyDown={(event) => {
            if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
            event.preventDefault();
            const index = Math.max(0, Math.min(landmarks.length - 1, selected + (event.key === "ArrowDown" ? 1 : -1)));
            select(index);
            picker.current?.querySelectorAll("button")[index]?.focus({ preventScroll: true });
          }}
        >
          {landmarks.map(({ category, name }, index) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={index === selected}
                onClick={() => select(index)}
                className="flex size-full cursor-pointer flex-col justify-center px-2 text-left text-white/65 hover:text-white aria-pressed:text-white lg:items-end lg:text-right"
              >
                <span className="text-[10px] font-semibold tracking-widest text-[#f16f70] uppercase">0{index + 1} · {category}</span>
                <span className="mt-1 font-display text-sm leading-tight">{name}</span>
              </button>
            </li>
          ))}
        </ol>
        <p aria-live="polite" className="px-2 text-xs text-white/85"><strong className="text-white">{distance} km</strong> straight-line from the site centre</p>
      </div>
    </section>
  );
}
