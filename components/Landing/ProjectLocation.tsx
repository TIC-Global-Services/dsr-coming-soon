"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { locationCategories, locationCopy, projectSite } from "@/data/Content/ProjectLocation";
import CategoryDropdown from "./CategoryDropdown";
import LocationMap from "./LocationMap";
import PlacePicker from "./PlacePicker";
import { useChapterVisible } from "./useChapterVisible";
import { useLocationRoute } from "./useLocationRoute";

const categoryNames = locationCategories.map(({ name }) => name);

export default function ProjectLocation() {
  const [category, setCategory] = useState(0);
  const [selected, setSelected] = useState(0);
  const section = useRef<HTMLElement>(null);
  const visible = useChapterVisible(section);
  const group = locationCategories[category];
  const place = group.places[selected];
  const { route, error, retry } = useLocationRoute(place, visible);
  const destination = route ? route.destination.join("%2C") : encodeURIComponent(place.query);

  return (
    <section
      ref={section}
      aria-labelledby="location-heading"
      className="grid min-h-svh content-center gap-[22px] px-5 pt-[clamp(100px,16svh,150px)] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-white short:gap-3 short:pt-[92px] tiny:gap-1.5 tiny:pt-[82px] tiny:pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:grid-cols-[minmax(0,1fr)_minmax(0,2.55fr)_minmax(0,1fr)] lg:items-center lg:gap-8 lg:px-[clamp(1rem,3.5vw,3.125rem)] lg:pt-32 lg:pb-12"
    >
      <div className="opacity-[var(--chapter-reveal,1)] max-lg:mb-3 max-lg:text-center short:mb-0.5" data-chapter-copy>
        <p className="font-display text-[10px] tracking-widest uppercase lg:text-[11px]">
          <span className="lg:hidden">{locationCopy.shortEyebrow}</span><span className="hidden lg:inline">{locationCopy.eyebrow}</span>
        </p>
        <h2 id="location-heading" className="mt-1 font-display text-[20px] leading-[1.05] font-bold tracking-tight uppercase lg:text-[clamp(1.3rem,2.8vw,2.5rem)] lg:leading-tight">
          {locationCopy.city},<br /> <span className="text-[#eb5355] max-lg:text-[28px] max-lg:text-[#c42b2c]">{locationCopy.state}</span>.
        </h2>
      </div>
      <figure className="relative isolate h-[clamp(160px,27svh,240px)] w-full overflow-hidden rounded-[1.25rem] border border-[#ffffff20] bg-[#101112] motion-safe:transition-[border-color] motion-safe:duration-300 motion-safe:ease-[ease] motion-safe:hover:border-[#ffffff55] short:h-[24svh] short:min-h-[120px] tiny:h-[19svh] tiny:min-h-[100px] lg:aspect-[33/20] lg:h-auto lg:w-auto">
        {visible && <LocationMap route={route} name={place.name} />}
        <a href={`https://www.openstreetmap.org/directions?from=${projectSite.join("%2C")}&to=${destination}`} target="_blank" rel="noopener" aria-label="Open directions in OpenStreetMap" className="absolute top-3 right-3 z-500 grid size-10 place-items-center rounded-xl border border-white/20 bg-black/70 hover:bg-black">
          <Image src="/assets/location/expand.svg" alt="" width={40} height={40} className="rotate-180" />
        </a>
        <figcaption className="absolute inset-x-3 bottom-[1.6rem] z-500 w-fit max-w-[calc(100%-1.5rem)] rounded-lg bg-[#111e] px-[0.65rem] py-[0.35rem] text-[10px] leading-[1.4] text-white" aria-live="polite">
          {route ? `Map match · ${route.match}` : error ?? "Finding the driving route…"}
          {error && <button className="ml-2 underline" onClick={retry}>Retry</button>}
        </figcaption>
      </figure>
      <div className="min-w-0 text-center lg:self-center lg:text-right">
        <p className="mb-2 text-[10px] tracking-widest text-white/60 uppercase">{locationCopy.explore}</p>
        <CategoryDropdown names={categoryNames} selected={category} onSelect={(index) => { setCategory(index); setSelected(0); }} />
        <PlacePicker key={category} places={group.places} selected={selected} onSelect={setSelected} />
        <p aria-live="polite" className="mt-2 font-display text-sm"><strong className="text-lg">{place.distance}</strong><span className="mx-3 text-white/30">/</span>{place.time}</p>
        <p className="mt-1 text-[10px] leading-relaxed text-white/55 max-lg:text-[9px]">{locationCopy.note}</p>
      </div>
    </section>
  );
}
