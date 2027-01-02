"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const bars = [4, 10, 15, 20, 13, 9, 5];

export default function SoundButton({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  async function toggleSound() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    setError(false);
    audio.volume = 0.45;
    try {
      await audio.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setPlaying(false);
      setError(true);
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Background music"
        aria-pressed={playing}
        onClick={toggleSound}
        className="grid size-10 cursor-pointer place-items-center rounded-full bg-white text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-[transform,box-shadow] duration-[260ms] [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1.6),ease] motion-reduce:transition-none motion-safe:hover:[transform:translateY(-2px)_scale(1.12)] motion-safe:active:[transform:scale(0.92)] aria-pressed:text-[#a52134] aria-pressed:shadow-[0_0_0_3px_#df292d66]"
      >
        {playing ? (
          <span className="flex size-5 items-center justify-center gap-px" aria-hidden="true">
            {bars.map((height, index) => (
              <span
                key={index}
                className="w-0.5 rounded-[1px] bg-current motion-safe:animate-sound-bar"
                style={{ height, animationDelay: `${index * -95}ms` }}
              />
            ))}
          </span>
        ) : (
          <Image src="/assets/icons/sound-wave.svg" alt="" width={20} height={20} />
        )}
      </button>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setError(true);
        }}
      />
      {error && <span role="status" className="sr-only">Background music could not play.</span>}
    </>
  );
}
