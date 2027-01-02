"use client";

import { useEffect, useRef } from "react";
import { footerCopy } from "@/data/Content/Footer";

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

  return (
    <p
      ref={wordmark}
      aria-hidden="true"
      className="group relative cursor-default [@container(max-height:36px)]:invisible bg-[linear-gradient(#a8a8a8_8%,#a0a0a04d_54%,#98989800)] bg-clip-text text-[length:min(14vw,200px,88cqh)] leading-[1.1] font-bold text-transparent max-md:text-[length:min(17vw,88cqh)]"
    >
      {footerCopy.wordmark}
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_190px_110px_at_var(--glow-x,50%)_var(--glow-y,50%),#fff5e9_0%,#f1b9b0_24%,#c42b2c_50%,transparent_100%)] bg-clip-text pt-[inherit] text-transparent opacity-0 transition-opacity duration-[550ms] ease-[ease] group-data-[hovered=true]:opacity-100 motion-reduce:hidden [@media(hover:none)]:hidden">
        {footerCopy.wordmark}
      </span>
    </p>
  );
}
