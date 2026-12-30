import Footer from "@/components/Landing/Footer";
import Navbar from "@/components/Navigations/Navbar";
import LiquidGrainBackground from "./LiquidGrainBackground";
import Link from "next/link";
import type { ReactNode } from "react";

export default function InfoPage({ title, eyebrow = "Infinity by DSR", children, themed = true }: { title: string; eyebrow?: string; children: ReactNode; themed?: boolean }) {
  return <div className="relative isolate min-h-svh bg-[#080909] text-white">
    {themed && <>
      <LiquidGrainBackground scenes={[{ at: 0, scene: "hero" }]} warp={0.72} grain={0.09} />
      <div className="pointer-events-none fixed inset-0 z-0 bg-black/35" />
      <div className="relative z-10"><Navbar /></div>
    </>}
    <main className="relative z-1 min-h-[75svh] px-6 py-12 sm:px-12 sm:py-16">
    <div className="mx-auto max-w-3xl">
      <Link href="/" className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-white/35 px-5 py-2.5 font-display text-sm text-white transition-colors hover:border-[#f87073] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f87073]">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"><path d="M13 8H3m4-4L3 8l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        Back to home
      </Link>
      <p className="mt-16 text-xs tracking-[.2em] text-[#f87073] uppercase">{eyebrow}</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
      <div className="mt-10 space-y-7 text-base leading-relaxed text-white/75 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_a]:underline [&_a]:underline-offset-4">{children}</div>

    </div>
  </main>
    <div className="relative z-1"><Footer /></div>
  </div>;
}
