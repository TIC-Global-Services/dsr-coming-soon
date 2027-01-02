"use client";

import Image from "next/image";
import { useRef } from "react";

export type Amenity = { title: string; image: string; alt?: string };

export default function AmenityCarousel({ amenities, name }: { amenities: readonly Amenity[]; name: string }) {
  const drag = useRef<{ x: number; scroll: number; moved: boolean } | null>(null);
  return <ul
    data-chapter-cards
    className="flex w-full min-w-0 cursor-grab snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain outline-offset-5 [scrollbar-width:none] data-dragging:cursor-grabbing data-dragging:snap-none data-dragging:select-none lg:gap-4 [&::-webkit-scrollbar]:hidden"
    tabIndex={0}
    aria-label={`${name} amenities. Swipe or scroll horizontally to explore.`}
    onKeyDown={event => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const list = event.currentTarget;
      const item = list.firstElementChild as HTMLElement | null;
      const distance = item ? item.offsetWidth + parseFloat(getComputedStyle(list).columnGap) : list.clientWidth;
      const left = event.key === "Home" ? 0 : event.key === "End" ? list.scrollWidth : list.scrollLeft + (event.key === "ArrowRight" ? distance : -distance);
      list.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }}
    onPointerDown={event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag.current = { x: event.clientX, scroll: event.currentTarget.scrollLeft, moved: false };
    }}
    onPointerMove={event => {
      const start = drag.current;
      if (!start) return;
      if (!start.moved && Math.abs(event.clientX - start.x) < 5) return;
      start.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
      event.currentTarget.scrollLeft = start.scroll - (event.clientX - start.x);
    }}
    onPointerUp={event => {
      drag.current = null;
      delete event.currentTarget.dataset.dragging;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    }}
    onPointerCancel={event => { drag.current = null; delete event.currentTarget.dataset.dragging; }}
    onPointerLeave={event => { if (!event.currentTarget.hasPointerCapture(event.pointerId)) drag.current = null; }}
  >
    {amenities.map((item, index) => (
      <li
        key={`${item.title}-${index}`}
        className="group/card min-w-0 flex-[0_0_calc((100%-12px)/2)] snap-start overflow-hidden rounded-xl border border-[#ffffff33] bg-[#ffffff0d] opacity-[clamp(0,calc(var(--chapter-reveal,1)*1.5-var(--card-lag,0)),1)] nth-2:[--card-lag:0.2] nth-3:[--card-lag:0.4] lg:basis-[calc((100%-32px)/3)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[linear-gradient(135deg,#ffffff10,#ffffff03)] max-lg:[@media(max-height:680px)]:aspect-[2/1]">
          <Image src={item.image} alt={item.alt ?? `${name} mood image — illustrative placeholder`} fill sizes="(min-width: 1024px) 17vw, 48vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[ease] motion-safe:group-hover/card:scale-[1.035]" draggable={false} />
          <span className="absolute top-2.5 right-2.5 rounded-[100px] bg-[#0006] px-2.5 py-1 text-[9px] text-white uppercase">Soon</span>
          <p className="absolute inset-x-0 bottom-0 z-1 bg-[linear-gradient(transparent,#000b)] px-3 pt-8 pb-3 text-[12px] leading-[1.35] text-white [text-shadow:0_1px_4px_#0008] lg:px-3.5 lg:pt-10 lg:pb-3.5 lg:text-[14px] max-lg:[@media(max-height:680px)]:px-2.5 max-lg:[@media(max-height:680px)]:pt-7 max-lg:[@media(max-height:680px)]:pb-2.5 max-lg:[@media(max-height:680px)]:text-[11px]">{item.title}</p>
        </div>
      </li>
    ))}
  </ul>;
}
