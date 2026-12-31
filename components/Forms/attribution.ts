const trackingKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_sourceType", "ad_id", "facebookAdId", "ad_name", "ad_set_id", "ad_set_name", "ad_campaign_id", "ad_campaign_name", "ad_form_id", "ad_form_name", "ad_medium", "ad_keyword", "ad_placement", "ad_device", "ad_click_id"];

export function captureAttribution(): Record<string, string> {
  let attribution: Record<string, string> = {};
    const params = new URLSearchParams(window.location.search);
    const current: Record<string, string> = {};
    trackingKeys.forEach(key => { const value = params.get(key); if (value) current[key] = value.slice(0, 300); });
    const click = params.get("gclid") || params.get("fbclid") || params.get("gbraid") || params.get("wbraid");
    if (click && !current.ad_click_id) current.ad_click_id = click.slice(0, 300);
    try {
      const stored = JSON.parse(localStorage.getItem("dsr-attribution") || "{}");
      const saved: Record<string, string> = {};
      if (stored && typeof stored === "object") trackingKeys.forEach(key => {
        if (typeof stored[key] === "string") saved[key] = stored[key].slice(0, 300);
      });
      attribution = Object.keys(current).length ? current : saved;
      if (Object.keys(current).length) localStorage.setItem("dsr-attribution", JSON.stringify(current));
    } catch { attribution = current; }
  return attribution;
}
