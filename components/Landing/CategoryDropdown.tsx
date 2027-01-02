"use client";

import { useEffect, useRef } from "react";

type Props = { names: string[]; selected: number; onSelect: (index: number) => void };

export default function CategoryDropdown({ names, selected, onSelect }: Props) {
  const dropdown = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function outside(event: PointerEvent) {
      const menu = dropdown.current;
      if (menu && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  function close() {
    if (!dropdown.current) return;
    dropdown.current.open = false;
    dropdown.current.querySelector("summary")?.focus();
  }

  return (
    <details
      ref={dropdown}
      className="group relative z-2 max-lg:mx-auto max-lg:max-w-[335px]"
      onKeyDown={(event) => { if (event.key === "Escape") close(); }}
      onBlur={(event) => {
        // Close when focus moves elsewhere (Tab). Safari doesn't focus tapped buttons; it
        // focuses their nearest focusable ancestor (<main>), which must not close the menu.
        const menu = event.currentTarget;
        const next = event.relatedTarget;
        if (next instanceof Node && !menu.contains(next) && !next.contains(menu)) menu.open = false;
      }}
    >
      <summary
        aria-label={`Location category, ${names[selected]}`}
        className="flex min-h-11 w-full cursor-pointer list-none items-center justify-between gap-2 rounded-xl border border-[#ffffff40] bg-[#141718] px-3 py-2 text-[13px] text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#f16f70] max-lg:bg-[#ffffff08] max-lg:font-display max-lg:text-[12px] [&::-webkit-details-marker]:hidden"
      >
        <span>{names[selected]}</span>
        <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true" fill="none" className="shrink-0 transition-transform duration-[240ms] ease-[ease] group-open:rotate-180">
          <path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </summary>
      <div
        role="group"
        aria-label="Location categories"
        className="absolute inset-x-0 bottom-[calc(100%+0.5rem)] max-h-[min(330px,47svh)] overflow-y-auto overscroll-contain rounded-[0.85rem] border border-[#ffffff30] bg-[#15191af5] p-[0.3rem] shadow-[0_16px_44px_#0009] backdrop-blur-lg motion-safe:animate-dropdown-in lg:top-[calc(100%+0.5rem)] lg:bottom-auto lg:left-auto lg:w-[max(100%,270px)]"
      >
        {names.map((name, index) => (
          <button
            type="button"
            key={name}
            aria-pressed={selected === index}
            onClick={() => { onSelect(index); close(); }}
            className="flex min-h-11 w-full cursor-pointer items-center gap-[0.6rem] rounded-lg p-[0.6rem] text-left text-[12px] leading-[1.4] text-[#ffffffb0] hover:bg-[#ffffff0d] hover:text-white focus-visible:bg-[#ffffff0d] focus-visible:text-white aria-pressed:bg-[#ffffff0d] aria-pressed:text-white"
          >
            <span className="text-[10px] text-[#f16f70]">{String(index + 1).padStart(2, "0")}</span>
            <span>{name}</span>
            {selected === index && <span aria-hidden="true" className="ml-auto text-[#f16f70]">✓</span>}
          </button>
        ))}
      </div>
    </details>
  );
}
