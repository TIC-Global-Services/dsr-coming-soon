import type { Coordinates, Landmark } from "@/data/Content/ProjectLocation";

export type LocationRoute = { points: Coordinates[]; destination: Coordinates; match: string };
const cache = new Map<string, LocationRoute>();
export async function loadLocationRoute(place: Landmark, signal: AbortSignal): Promise<LocationRoute> {
  const cached = cache.get(place.query);
  if (cached) return cached;
  const response = await fetch(`/api/location-route?query=${encodeURIComponent(place.query)}`, { signal });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Route unavailable. Try again.");
  cache.set(place.query, result);
  return result;
}
