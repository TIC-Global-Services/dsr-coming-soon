import Timer from "@/components/Reusable/Timer";
import { launchDate } from "@/data/Content/Launch";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section
      aria-labelledby="launch-heading"
      className="relative flex min-h-svh flex-col items-center justify-end gap-[clamp(1.15rem,4.4svh,2.7rem)] px-4 pt-24 pb-[clamp(1.15rem,4.2svh,2.5rem)] text-center text-white"
    >
      <div className={`${styles.launch} flex w-full max-w-[27rem] flex-col items-center gap-3.5 sm:gap-4`}>
        <h1
          id="launch-heading"
          className="flex items-center gap-3 font-display text-[11px] font-semibold tracking-[0.24em] text-white/80 uppercase before:h-px before:w-5 before:bg-white/35 after:h-px after:w-5 after:bg-white/35"
        >
          Coming Soon
        </h1>
        <Timer targetDate={launchDate} />
        <p className="font-display text-xs tracking-wide text-white/75">
          Kondapur, Hyderabad
        </p>
      </div>
      <a
        href="#go-space"
        className={`${styles.cue} group flex flex-col items-center gap-2 font-display text-[11px] font-semibold tracking-[0.16em] text-[#f87073] uppercase hover:text-[#ff9b9d] focus-visible:outline-2 focus-visible:outline-offset-4`}
      >
        Scroll to enter the loop
        <span aria-hidden="true" className={`${styles.arrow} grid size-5 place-items-center rounded-full border border-current/70 text-[11px] leading-none`}>
          ↓
        </span>
      </a>
    </section>
  );
}
