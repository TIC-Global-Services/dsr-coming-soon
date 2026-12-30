export function readScrollProgress() {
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
