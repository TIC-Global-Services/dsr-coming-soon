import Timer from "@/components/Reusable/Timer";
import { hero, launchDate } from "@/data/Content/Launch";

export default function Hero() {
  return (
    <section
      aria-labelledby="launch-heading"
      className="relative flex min-h-svh flex-col items-center justify-end gap-[clamp(1.15rem,4.4svh,2.7rem)] px-4 pt-24 pb-[clamp(1.15rem,4.2svh,2.5rem)] text-center text-white"
    >
      <div className="flex w-full max-w-[27rem] flex-col items-center gap-3.5 motion-safe:animate-arrive motion-safe:[animation-delay:180ms] sm:gap-4">
        <h1
          id="launch-heading"
          className="flex items-center gap-3 font-display text-[11px] font-semibold tracking-[0.24em] text-white/80 uppercase before:h-px before:w-5 before:bg-white/35 after:h-px after:w-5 after:bg-white/35"
        >
          {hero.heading}
        </h1>
        <Timer targetDate={launchDate} />
        <p className="font-display uppercase tracking-wide text-white/75">{hero.location}</p>
      </div>
      <a
        href="#go-space"
        className="group flex min-h-11 flex-col items-center justify-center gap-2 font-display text-[11px] font-semibold tracking-[0.16em] text-[#f87073] uppercase hover:text-[#ff9b9d] focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:animate-arrive motion-safe:[animation-delay:450ms] compact:hidden"
      >
        {hero.cue}
        <span aria-hidden="true" className="grid size-5 place-items-center rounded-full border border-current/70 leading-none tracking-normal motion-safe:animate-guide">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 2v8m-3-3 3 3 3-3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </a>
    </section>
  );
}
