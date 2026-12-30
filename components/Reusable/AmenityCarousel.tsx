"use client";

import Image from "next/image";
import { useRef } from "react";
import styles from "./AmenityCarousel.module.css";

export type Amenity = string | { title: string; image: string; alt?: string };

export default function AmenityCarousel({ amenities, name }: { amenities: readonly Amenity[]; name: string }) {
  const placeholder = `/assets/amenities/${name.toLowerCase()}-placeholder.jpg`;
  const drag = useRef<{ x: number; scroll: number; moved: boolean } | null>(null);
  return <ul
    data-chapter-cards
    className={styles.track}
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
    {amenities.map((amenity, index) => {
      const item = typeof amenity === "string" ? { title: amenity, image: placeholder, alt: `${name} mood image — illustrative placeholder` } : amenity;
      return <li key={`${item.title}-${index}`} className={styles.card}>
        <div className={styles.banner}>
          <Image src={item.image || placeholder} alt={item.alt ?? item.title} fill sizes="(min-width: 1024px) 17vw, 48vw" className={styles.image} draggable={false} />
          <span className={styles.badge}>Soon</span>
          <p className={styles.caption}>{item.title}</p>
        </div>
      </li>;
    })}
  </ul>;
}
