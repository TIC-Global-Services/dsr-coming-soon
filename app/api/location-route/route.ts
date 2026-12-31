import { locationCategories } from "@/data/Content/ProjectLocation";
import { loadLocationRoute } from "./loadRoute";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("query");
  const place = locationCategories.flatMap(category => category.places).find(place => place.query === query);
  if (!place) return Response.json({ error: "Unknown destination" }, { status: 400 });
  try {
    const route = await loadLocationRoute(place, AbortSignal.timeout(14000));
    return Response.json(route, { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } });
  } catch {
    return Response.json({ error: "Map routing is temporarily unavailable. Please try again." }, { status: 502 });
  }
}
