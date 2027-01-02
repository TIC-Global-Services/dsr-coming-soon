// Shared by both forms (client) and the /api/leads route (server).
export const attributionKeys = [
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_sourceType",
  "ad_id", "facebookAdId", "ad_name", "ad_set_id", "ad_set_name", "ad_campaign_id", "ad_campaign_name",
  "ad_form_id", "ad_form_name", "ad_medium", "ad_keyword", "ad_placement", "ad_device", "ad_click_id",
];

export const attributionMaxLength = 300;

export const isValidName = (name: string) => name.trim().length >= 2 && name.length <= 100;

export const normalizePhone = (phone: string) => phone.replace(/[\s()-]/g, "");

export const isValidPhone = (countryCode: string, phoneNumber: string) =>
  /^\d{7,15}$/.test(phoneNumber) &&
  /^\+[1-9]\d{0,3}$/.test(countryCode) &&
  countryCode.length - 1 + phoneNumber.length <= 15;

export type Lead = {
  firstName: string;
  phoneNumber: string;
  countryCode: string;
  consent: boolean;
  attribution: Record<string, string>;
};

const submittedKey = "lead-submitted";

/** True once either form has been sent in this browser session. */
export function hasSubmittedLead() {
  try { return sessionStorage.getItem(submittedKey) === "1"; } catch { return false; }
}

export async function submitLead(lead: Lead) {
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  if (!response.ok) throw new Error("Lead submission failed");
  try { sessionStorage.setItem(submittedKey, "1"); } catch { /* Storage can be blocked. */ }
}
