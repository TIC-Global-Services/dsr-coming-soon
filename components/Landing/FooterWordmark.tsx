"use client";

import { useEffect, useRef } from "react";
import styles from "./Footer.module.css";

export default function FooterWordmark() {
  const wordmark = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const node = wordmark.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let x = 50;
    let y = 50;
    let targetX = 50;
    let targetY = 50;

    function animate() {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      node!.style.setProperty("--glow-x", `${x}%`);
      node!.style.setProperty("--glow-y", `${y}%`);
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.05) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    }

    function move(event: PointerEvent) {
      if (event.pointerType === "touch" || reduced.matches) return;
      const bounds = node!.getBoundingClientRect();
      targetX = (event.clientX - bounds.left) / bounds.width * 100;
      targetY = (event.clientY - bounds.top) / bounds.height * 100;
      node!.dataset.hovered = "true";
      if (!frame) frame = requestAnimationFrame(animate);
    }

    function leave() {
      delete node!.dataset.hovered;
      cancelAnimationFrame(frame);
      frame = 0;
    }

    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    reduced.addEventListener("change", leave);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
      reduced.removeEventListener("change", leave);
    };
  }, []);

  return <p ref={wordmark} className={styles.wordmark} aria-hidden="true">INFINITY<span className={styles.wordmarkGlow}>INFINITY</span></p>;
}
