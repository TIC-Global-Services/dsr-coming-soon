import { attributionKeys, attributionMaxLength } from "@/lib/leads";

const storageKey = "dsr-attribution";

function pick(read: (key: string) => unknown) {
  const picked: Record<string, string> = {};
  for (const key of attributionKeys) {
    const value = read(key);
    if (typeof value === "string" && value) picked[key] = value.slice(0, attributionMaxLength);
  }
  return picked;
}

/** Campaign parameters from this visit's URL, falling back to the last saved visit. */
export function captureAttribution(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const current = pick((key) => params.get(key));
  const click = params.get("gclid") || params.get("fbclid") || params.get("gbraid") || params.get("wbraid");
  if (click && !current.ad_click_id) current.ad_click_id = click.slice(0, attributionMaxLength);

  try {
    if (Object.keys(current).length) {
      localStorage.setItem(storageKey, JSON.stringify(current));
      return current;
    }
    const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return pick((key) => stored?.[key]);
  } catch {
    return current;
  }
}
