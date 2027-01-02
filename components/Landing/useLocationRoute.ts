"use client";

import { useEffect, useState } from "react";
import type { Landmark } from "@/data/Content/ProjectLocation";
import type { LocationRoute } from "@/lib/location";

const cache = new Map<string, LocationRoute>();

async function loadRoute(place: Landmark, signal: AbortSignal): Promise<LocationRoute> {
  const cached = cache.get(place.query);
  if (cached) return cached;
  const response = await fetch(`/api/location-route?query=${encodeURIComponent(place.query)}`, { signal });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Route unavailable. Try again.");
  cache.set(place.query, result);
  return result;
}

/** Driving route to the selected place, loaded only while the map is on screen. */
export function useLocationRoute(place: Landmark, enabled: boolean) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ query: string; route: LocationRoute | null; error?: string } | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 18000);
    const debounce = window.setTimeout(() => {
      void loadRoute(place, controller.signal).then(
        (route) => {
          if (!controller.signal.aborted) setResult({ query: place.query, route });
        },
        (error: unknown) => {
          if (controller.signal.aborted) return;
          setResult({ query: place.query, route: null, error: error instanceof Error ? error.message : "Route unavailable. Try again." });
        },
      ).finally(() => clearTimeout(timeout));
    }, 300);
    const timedOut = () => setResult({ query: place.query, route: null, error: "Route request timed out. Try again." });
    controller.signal.addEventListener("abort", timedOut, { once: true });
    return () => {
      controller.signal.removeEventListener("abort", timedOut);
      controller.abort();
      clearTimeout(timeout);
      clearTimeout(debounce);
    };
  }, [place, enabled, attempt]);

  const current = result?.query === place.query ? result : null;
  return {
    route: current?.route ?? null,
    error: current?.error,
    retry: () => setAttempt((value) => value + 1),
  };
}
