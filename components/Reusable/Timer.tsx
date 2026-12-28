"use client";

import { useEffect, useState } from "react";
import styles from "./Timer.module.css";

type TimerProps = {
  /** Launch timestamp in ISO 8601 format with a timezone offset. */
  targetDate: string;
};

export default function Timer({ targetDate }: TimerProps) {
  const targetTime = Date.parse(targetDate);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  useEffect(() => {
    if (!Number.isFinite(targetTime)) return;

    let timeout: ReturnType<typeof setTimeout>;

    function update() {
      const remaining = Math.max(0, targetTime - Date.now());
      setSecondsLeft(Math.ceil(remaining / 1000));

      if (remaining > 0) {
        timeout = setTimeout(update, remaining % 1000 || 1000);
      }
    }

    timeout = setTimeout(update, 0);
    return () => clearTimeout(timeout);
  }, [targetTime]);

  if (!Number.isFinite(targetTime)) return null;

  const remaining = secondsLeft ?? 0;
  const values = [
    { label: "Days", value: Math.floor(remaining / 86_400) },
    { label: "Hours", value: Math.floor(remaining / 3_600) % 24 },
    { label: "Mins", value: Math.floor(remaining / 60) % 60 },
    { label: "Secs", value: remaining % 60 },
  ];
  const digits = Math.max(3, String(values[0].value).length);

  return (
    <div
      role="timer"
      aria-label="Time until launch"
      className={`${styles.timer} w-full font-display tabular-nums`}
    >
      <div
        className="grid grid-cols-4"
        style={{ fontSize: `min(3.65rem, calc(37cqi / ${digits}))` }}
      >
        {values.map(({ label, value }) => (
          <div key={label} className={styles.unit}>
            <span
              key={secondsLeft === null ? "pending" : value}
              className={`${styles.number} ${label === "Secs" ? "text-[#f14b4f]" : ""}`}
            >
              {secondsLeft === null ? "––" : String(value).padStart(2, "0")}
            </span>
            <span className="text-[10px] leading-tight tracking-[0.14em] text-white/70 uppercase sm:text-xs">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
