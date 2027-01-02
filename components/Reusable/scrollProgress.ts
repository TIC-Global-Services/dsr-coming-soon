import { journeyTrack } from "@/data/Content/InfinityJourney";

/** Matches the `compact` variant in globals.css: sections stack as a normal page. */
export const compactQuery = "(max-height: 420px), (max-width: 300px)";

type Knot = (typeof journeyTrack)[number];

export const journeyDistance = journeyTrack[journeyTrack.length - 1].distance;

function convert(value: number, from: keyof Knot, to: keyof Knot) {
  const next = Math.max(1, journeyTrack.findIndex((knot) => knot[from] >= value));
  const end = journeyTrack[next];
  const start = journeyTrack[next - 1];
  const fraction = Math.min(1, Math.max(0, (value - start[from]) / (end[from] - start[from])));
  return start[to] + (end[to] - start[to]) * fraction;
}

/** Scroll distance in svh for a progress value. */
export const progressToDistance = (progress: number) => convert(progress, "progress", "distance");

// The stage is exactly 1svh × 100. Unlike window.innerHeight, it keeps its size when a
// phone's address bar slides away, so progress never jumps in the middle of a scroll.
const stageHeight = () => document.querySelector<HTMLElement>("[data-journey-stage]")?.offsetHeight ?? 0;

/** Scroll position in pixels for a progress value. */
export const progressToScroll = (progress: number) => (progressToDistance(progress) * stageHeight()) / 100;

export function readScrollProgress() {
  const stage = window.matchMedia(compactQuery).matches ? 0 : stageHeight();
  if (stage) {
    const distance = (window.scrollY / stage) * 100;
    return distance >= journeyDistance ? 1 : convert(distance, "distance", "progress");
  }
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  return scrollRange > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollRange)) : 0;
}

type ScrollCue = { at: number };

export function sampleScroll<Frames extends readonly [ScrollCue, ...ScrollCue[]]>(
  frames: Frames,
  progress: number,
): { from: Frames[number]; to: Frames[number]; mix: number; index: number; fraction: number } {
  const nextIndex = frames.findIndex(({ at }) => at > progress);
  if (nextIndex === 0) return { from: frames[0], to: frames[0], mix: 0, index: 0, fraction: 0 };

  const index = nextIndex < 0 ? frames.length - 1 : nextIndex - 1;
  const from = frames[index];
  const to = frames[nextIndex] ?? from;
  const fraction = from === to ? 0 : (progress - from.at) / (to.at - from.at);
  const mix = fraction * fraction * (3 - 2 * fraction);
  return { from, to, mix, index, fraction };
}
