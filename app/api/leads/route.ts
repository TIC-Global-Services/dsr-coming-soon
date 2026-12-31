const attributionKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_sourceType", "ad_id", "facebookAdId", "ad_name", "ad_set_id", "ad_set_name", "ad_campaign_id", "ad_campaign_name", "ad_form_id", "ad_form_name", "ad_medium", "ad_keyword", "ad_placement", "ad_device", "ad_click_id"];

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return Response.json({ error: "Invalid origin" }, { status: 403 });
  if (!request.headers.get("content-type")?.includes("application/json")) return Response.json({ error: "JSON required" }, { status: 415 });
  let data;
  try {
    const text = await request.text();
    if (text.length > 16000) return Response.json({ error: "Request too large" }, { status: 413 });
    data = JSON.parse(text);
  } catch { return Response.json({ error: "Invalid request" }, { status: 400 }); }
  if (!data || typeof data !== "object") return Response.json({ error: "Invalid request" }, { status: 400 });
  const { firstName, phoneNumber, countryCode, consent } = data;
  if (typeof firstName !== "string" || firstName.trim().length < 2 || firstName.length > 100 || typeof phoneNumber !== "string" || !/^\d{7,15}$/.test(phoneNumber) || typeof countryCode !== "string" || !/^\+[1-9]\d{0,3}$/.test(countryCode) || phoneNumber.length + countryCode.length - 1 > 15 || consent !== true) {
    return Response.json({ error: "Please check your contact details and consent." }, { status: 400 });
  }
  const secret = process.env.PROPFLO_SECRET_KEY?.trim();
  const uuid = process.env.PROPFLO_PROJECT_UUID?.trim();
  if (!secret || !uuid) return Response.json({ error: "Registration temporarily unavailable" }, { status: 503 });
  const attribution: Record<string, string> = {};
  if (data.attribution && typeof data.attribution === "object") {
    for (const key of attributionKeys) {
      const value = data.attribution[key];
      if (typeof value === "string" && value.trim()) attribution[key] = value.slice(0, 300);
    }
  }
  const body = {
    firstName: firstName.trim(), phoneNumber, countryCode,
    sourceTypeId: "63d0b9d334ab113dbd2c5923", sourceId: "6569c25fbe363264d495f9aa",
    campaignName: attribution.utm_campaign || "DSR Infinity Early Access",
    description: "Early access enquiry for DSR Infinity, Kondapur. Visitor consented to contact about this project.",
    ...attribution,
  };
  try {
    const response = await fetch("https://api.propflo.ai/api/leads/open-api", {
      method: "POST", headers: { "Content-Type": "application/json", secretkey: secret, uuid },
      body: JSON.stringify(body), signal: AbortSignal.timeout(15000), cache: "no-store",
    });
    const result = await response.json().catch(() => null);
    if (response.ok && (result?.data?.errorCode === "DUPLICATE_LEAD_EXISTS" || result?.errorCode === "DUPLICATE_LEAD_EXISTS")) {
      return Response.json({ success: true, alreadyRegistered: true });
    }
    if (!response.ok || !result || result?.success === false || result?.status === false || result?.error || result?.data?.status === false) {
      const code = response.status === 401 || response.status === 403 ? "CRM_AUTH_FAILED" : "CRM_REJECTED";
      console.error("PropFlo submission failed", { code, upstreamStatus: response.status, errorCode: typeof result?.errorCode === "number" ? result.errorCode : undefined });
      return Response.json({ error: "Registration could not be completed. Please try again shortly.", code }, { status: 502 });
    }
    return Response.json({ success: true });
  } catch (error) {
    const code = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError") ? "CRM_TIMEOUT" : "CRM_CONNECTION_FAILED";
    console.error("PropFlo connection failed", { code });
    return Response.json({ error: "Registration could not be completed. Please try again shortly.", code }, { status: code === "CRM_TIMEOUT" ? 504 : 502 });
  }
}
