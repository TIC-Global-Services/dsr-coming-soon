"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./NavbarControls.module.css";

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
        className={`${styles.sound} grid size-10 cursor-pointer place-items-center rounded-full bg-white text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}
      >
        {playing ? (
          <span className={styles.equalizer} aria-hidden="true">
            {bars.map((height, index) => (
              <span
                key={index}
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
