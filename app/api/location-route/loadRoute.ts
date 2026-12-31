import "server-only";
import { projectSite } from "@/data/Content/ProjectLocation";
import type { Coordinates, Landmark } from "@/data/Content/ProjectLocation";

export type LocationRoute = {
  points: Coordinates[];
  destination: Coordinates;
  match: string;
};

const cache = new Map<string, LocationRoute>();

export async function loadLocationRoute(place: Landmark, signal: AbortSignal): Promise<LocationRoute> {
  const cached = cache.get(place.query);
  if (cached) return cached;

  const search = new URL("https://photon.komoot.io/api/");
  search.search = new URLSearchParams({
    q: place.query, lat: String(projectSite[0]), lon: String(projectSite[1]),
    bbox: "78.1,17.1,78.7,17.7", limit: "1",
  }).toString();
  const found = await fetch(search, { signal });
  if (!found.ok) throw new Error("Place search is unavailable. Try again.");
  const result = await found.json();
  const feature = result.features?.[0];
  const [longitude, latitude] = feature?.geometry?.coordinates ?? [];
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error("This place could not be located on OpenStreetMap. Try another place.");
  }
  const destination: Coordinates = [latitude, longitude];
  const origin = `${projectSite[1]},${projectSite[0]}`;
  const response = await fetch(
    `https://router.project-osrm.org/route/v1/driving/${origin};${longitude},${latitude}?overview=full&geometries=geojson`,
    { signal },
  );
  if (!response.ok) throw new Error("Road routing is unavailable. Try again.");
  const route = await response.json();
  const coordinates = route.routes?.[0]?.geometry?.coordinates;
  if (route.code !== "Ok" || !Array.isArray(coordinates) || coordinates.length < 2) {
    throw new Error("A driving route could not be found for this place.");
  }
  const properties = feature.properties;
  const loaded: LocationRoute = {
    points: coordinates.map(([lng, lat]: [number, number]): Coordinates => [lat, lng]),
    destination,
    match: [properties.name, properties.street, properties.suburb, properties.city].filter(Boolean).join(", "),
  };
  cache.set(place.query, loaded);
  return loaded;
}
