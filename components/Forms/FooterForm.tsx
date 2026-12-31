"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { captureAttribution } from "./attribution";
import styles from "./FooterForm.module.css";

export default function FooterForm() {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false);
  const attribution = useRef<Record<string, string>>({});
  useEffect(() => { attribution.current = captureAttribution(); }, []);

  if (done) return <p className={styles.success} role="status">Thank you for your interest. You’re in the loop—our team will be in touch.</p>;
  return <form className={styles.form} onSubmit={async event => {
    event.preventDefault();
    if (busy.current) return;
    const data = new FormData(event.currentTarget);
    const firstName = String(data.get("firstName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phoneNumber = String(data.get("phoneNumber") || "").replace(/[\s()-]/g, "");
    const countryCode = String(data.get("countryCode") || "+91").trim();
    if (firstName.length < 2) { setError("Please enter your full name."); return; }
    if (!/^\d{7,15}$/.test(phoneNumber) || !/^\+[1-9]\d{0,3}$/.test(countryCode) || countryCode.length - 1 + phoneNumber.length > 15) { setError("Please enter a valid country code and phone number."); return; }
    busy.current = true;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ firstName, email, phoneNumber, countryCode, consent: data.get("consent") === "on", attribution: attribution.current }) });
      if (!response.ok) throw new Error("Submission failed");
      setDone(true);
    } catch { setError("We couldn’t send your enquiry. Please try again shortly."); }
    finally { busy.current = false; setPending(false); }
  }}>
    <fieldset disabled={pending} className={styles.fields}>
      <label className="sr-only" htmlFor="footer-name">Full name</label>
      <input id="footer-name" name="firstName" autoComplete="name" placeholder="Your full name" required minLength={2} maxLength={100} />
      <label className="sr-only" htmlFor="footer-email">Email address</label>
      <input id="footer-email" name="email" type="email" autoComplete="email" placeholder="Email address" required maxLength={254} />
      <div className={styles.phone}>
        <label className="sr-only" htmlFor="footer-code">Country code</label>
        <input id="footer-code" name="countryCode" type="tel" autoComplete="tel-country-code" defaultValue="+91" required maxLength={5} aria-label="Country code" />
        <label className="sr-only" htmlFor="footer-phone">Phone number</label>
        <input id="footer-phone" name="phoneNumber" type="tel" autoComplete="tel-national" placeholder="Phone number" required maxLength={20} />
      </div>
      <label className={styles.consent}><input type="checkbox" name="consent" required /><span>I agree to be contacted about Infinity by DSR and have read the <Link href="/privacy-policy" target="_blank">Privacy Policy</Link>.</span></label>
      <button type="submit">{pending ? "Sending…" : "Get Updates"}</button>
    </fieldset>
    <p className={styles.error} role="alert">{error}</p>
  </form>;
}
