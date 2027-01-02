"use client";

import { useState } from "react";
import EarlyAccessForm from "@/components/Forms/EarlyAccessForm";
import { useIdlePrompt } from "@/components/Forms/useIdlePrompt";

export default function EarlyAccessButton() {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  const [prompted, setPrompted] = useState(false);

  function show(unasked: boolean) {
    setPrompted(unasked);
    setOpen(true);
    setOpened(true);
  }

  useIdlePrompt(() => show(true), opened);

  return (
    <>
    <span className="group/access inline-flex">
      <button
        type="button"
        onClick={() => show(false)}
        aria-haspopup="dialog"
        className="relative isolate grid cursor-pointer h-10 w-[118px] place-items-center overflow-hidden rounded-full border border-[#a8a8a8] font-display text-[13px] leading-[18px] font-medium tracking-[-0.01em] whitespace-nowrap text-[#fefefe] sm:w-40 sm:text-base transition-[border-color,box-shadow] [transition-duration:240ms,350ms] ease-[ease] motion-reduce:transition-none before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] before:bg-[linear-gradient(120deg,#6e1825,#bd2739_55%,#a52134)] before:opacity-0 before:transition-opacity before:duration-[240ms] before:ease-[ease] motion-reduce:before:transition-none after:absolute after:inset-0 after:-z-1 after:bg-[linear-gradient(105deg,transparent_35%,#fff5_50%,transparent_65%)] after:[transform:translateX(-100%)] group-hover/access:border-[#ef7484] group-hover/access:shadow-[0_0_24px_#df292d65] group-hover/access:before:opacity-100 motion-safe:group-hover/access:after:animate-shine"
      >
        <span className="transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none motion-safe:group-hover/access:[transform:translateY(-1px)_scale(1.04)]">
          Get Early Access
        </span>
      </button>
    </span>
    <EarlyAccessForm open={open} prompted={prompted} onClose={() => setOpen(false)} />
    </>
  );
}
