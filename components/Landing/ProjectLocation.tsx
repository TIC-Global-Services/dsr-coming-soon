"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { locationCategories } from "@/data/Content/ProjectLocation";
import LocationMap from "./LocationMap";
import { loadLocationRoute } from "./locationRoute";
import type { LocationRoute } from "./locationRoute";
import styles from "./ProjectLocation.module.css";
import { useChapterVisible } from "./useChapterVisible";

function centerRow(list: HTMLOListElement, index: number, behavior: ScrollBehavior) {
  const height = list.children[index]?.getBoundingClientRect().height ?? 0;
  list.scrollTo({ top: height * index, behavior });
}

export default function ProjectLocation() {
  const [category, setCategory] = useState(0);
  const [selected, setSelected] = useState(0);
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{ query: string; route: LocationRoute | null; error?: string } | null>(null);
  const section = useRef<HTMLElement>(null);
  const picker = useRef<HTMLOListElement>(null);
  const dropdown = useRef<HTMLDetailsElement>(null);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const visible = useChapterVisible(section);
  const group = locationCategories[category];
  const place = group.places[selected];
  const currentResult = result?.query === place.query ? result : null;
  const route = currentResult?.route ?? null;

  useEffect(() => {
    if (!visible) return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 18000);
    const debounce = window.setTimeout(() => {
      void loadLocationRoute(place, controller.signal).then(
        (loaded) => {
          if (!controller.signal.aborted) setResult({ query: place.query, route: loaded });
        },
        (error: unknown) => {
          if (controller.signal.aborted) return;
          setResult({ query: place.query, route: null, error: error instanceof Error ? error.message : "Route unavailable. Try again." });
        },
      ).finally(() => clearTimeout(timeout));
    }, 300);
    const timedOut = () => setResult({ query: place.query, route: null, error: "Route request timed out. Try again." });
    controller.signal.addEventListener("abort", timedOut, { once: true });
    return () => {
      controller.signal.removeEventListener("abort", timedOut);
      controller.abort();
      clearTimeout(timeout);
      clearTimeout(debounce);
    };
  }, [place, visible, retry]);

  useEffect(() => () => clearTimeout(scrollTimer.current), []);

  function select(index: number) {
    setSelected(index);
    if (picker.current) centerRow(picker.current, index, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth");
  }

  return (
    <section ref={section} aria-labelledby="location-heading" className={styles.section}>
      <div className={styles.heading} data-chapter-copy>
        <p className="font-display text-[11px] tracking-widest uppercase"><span className="lg:hidden">Location</span><span className="hidden lg:inline">Your neighbourhood</span></p>
        <h2 id="location-heading" className="mt-1 font-display text-2xl leading-tight font-bold tracking-tight uppercase lg:text-4xl">
          Kondapur,<br /> <span className="text-[#eb5355]">Hyderabad</span>.
        </h2>
      </div>
      <figure className={styles.figure}>
        {visible && <LocationMap route={route} name={place.name} />}
        <a href={`https://www.openstreetmap.org/directions?from=17.483803%2C78.340014&to=${route ? route.destination.join("%2C") : encodeURIComponent(place.query)}`} target="_blank" rel="noopener" aria-label="Open directions in OpenStreetMap" className="absolute top-3 right-3 z-[500] grid size-10 place-items-center rounded-xl border border-white/20 bg-black/70 hover:bg-black">
          <Image src="/assets/location/expand.svg" alt="" width={40} height={40} className="rotate-180" />
        </a>
        <figcaption className={styles.status} aria-live="polite">
          {route ? `Map match · ${route.match}` : currentResult?.error ?? "Finding the driving route…"}
          {currentResult?.error && <button className="ml-2 underline" onClick={() => setRetry(value => value + 1)}>Retry</button>}
        </figcaption>
      </figure>
      <div className={styles.places}>
        <p className="mb-2 text-[10px] tracking-widest text-white/60 uppercase">Explore nearby</p>
        <details ref={dropdown} className={styles.dropdown} onKeyDown={(event) => {
          if (event.key === "Escape" && dropdown.current) {
            dropdown.current.open = false;
            dropdown.current.querySelector("summary")?.focus();
          }
        }} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}>
          <summary aria-label={`Location category, ${group.name}`} className={styles.category}>
            <span>{group.name}</span>
            <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true" fill="none">
              <path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </summary>
          <div className={styles.categoryOptions} role="group" aria-label="Location categories">
            {locationCategories.map(({ name }, index) => (
              <button type="button" key={name} aria-pressed={category === index} onClick={() => {
                clearTimeout(scrollTimer.current);
                setCategory(index);
                setSelected(0);
                if (picker.current) centerRow(picker.current, 0, "instant");
                if (dropdown.current) {
                  dropdown.current.open = false;
                  dropdown.current.querySelector("summary")?.focus();
                }
              }}>
                <span className="text-[10px] text-[#f16f70]">{String(index + 1).padStart(2, "0")}</span>
                <span>{name}</span>
                {category === index && <span aria-hidden="true" className="ml-auto text-[#f16f70]">✓</span>}
              </button>
            ))}
          </div>
        </details>
        <div className={styles.pickerFrame}>
          <p id="places-scroll-hint" className="sr-only">Scroll / swipe <span aria-hidden="true">·</span> {selected + 1} of {group.places.length}</p>
          <ol ref={picker} aria-label="Nearby places" aria-describedby="places-scroll-hint" className={styles.picker} onScroll={() => {
            clearTimeout(scrollTimer.current);
            scrollTimer.current = setTimeout(() => {
              const list = picker.current;
              const height = list?.firstElementChild?.getBoundingClientRect().height;
              if (list && height) setSelected(Math.max(0, Math.min(group.places.length - 1, Math.round(list.scrollTop / height))));
            }, 160);
          }} onKeyDown={(event) => {
            if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const step = event.key === "ArrowDown" ? 1 : -1;
            const index = event.key === "Home" ? 0 : event.key === "End" ? group.places.length - 1 : Math.max(0, Math.min(group.places.length - 1, selected + step));
            select(index);
            picker.current?.querySelectorAll("button")[index]?.focus({ preventScroll: true });
          }}>
            {group.places.map(({ name }, index) => <li key={name}>
              <button type="button" aria-pressed={index === selected} onClick={() => select(index)} className={styles.place}>
                <span className="text-[10px] tracking-widest text-[#f16f70]">{String(index + 1).padStart(2, "0")}</span>
                <span>{name}</span>
              </button>
            </li>)}
          </ol>

        </div>
        <p aria-live="polite" className="mt-2 font-display text-sm"><strong className="text-lg">{place.distance}</strong><span className="mx-3 text-white/30">/</span>{place.time}</p>
        <p className="mt-1 text-[10px] leading-relaxed text-white/55">Approximate travel figures. Times vary with traffic.</p>
      </div>
    </section>
  );
}
