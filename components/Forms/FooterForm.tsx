"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { captureAttribution } from "./attribution";
import { defaultCountryCode } from "@/data/Content/Forms";
import { isValidName, isValidPhone, normalizePhone, submitLead } from "@/lib/leads";

const input = "min-w-0 font-sans text-[13px] placeholder:text-[#ffffff99] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#f87073]";
const box = "h-11 w-full min-w-0 rounded-[32px] border border-[#ffffff65] bg-[#0001]";
const phoneInput = "h-full border-0 bg-transparent px-[18px]";

export default function FooterForm() {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false);
  const attribution = useRef<Record<string, string>>({});
  useEffect(() => { attribution.current = captureAttribution(); }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const data = new FormData(event.currentTarget);
    const firstName = String(data.get("firstName") || "").trim();
    const phoneNumber = normalizePhone(String(data.get("phoneNumber") || ""));
    const countryCode = String(data.get("countryCode") || defaultCountryCode).trim();
    if (!isValidName(firstName)) { setError("Please enter your full name."); return; }
    if (!isValidPhone(countryCode, phoneNumber)) { setError("Please enter a valid country code and phone number."); return; }
    busy.current = true;
    setPending(true);
    setError("");
    try {
      await submitLead({ firstName, phoneNumber, countryCode, consent: data.get("consent") === "on", attribution: attribution.current });
      setDone(true);
    } catch { setError("We couldn’t send your enquiry. Please try again shortly."); }
    finally { busy.current = false; setPending(false); }
  }

  if (done) return <p className="mt-8 rounded-2xl border border-[#ffffff30] p-6 leading-[1.6]" role="status">Thank you for your interest. You’re in the loop—our team will be in touch.</p>;

  return (
    <form className="mx-auto mt-8 max-w-[580px]" onSubmit={submit}>
      <fieldset disabled={pending} className="grid min-w-0 grid-cols-1 gap-3 border-0 disabled:opacity-65">
        <label className="sr-only" htmlFor="footer-name">Full name</label>
        <input id="footer-name" name="firstName" autoComplete="name" placeholder="Your full name" required minLength={2} maxLength={100} className={`${input} ${box} px-[18px]`} />
        <div className={`${box} col-span-full flex items-center`}>
          <label className="sr-only" htmlFor="footer-code">Country code</label>
          <input id="footer-code" name="countryCode" type="tel" autoComplete="tel-country-code" defaultValue={defaultCountryCode} required maxLength={5} aria-label="Country code" className={`${input} ${phoneInput} w-[82px] shrink-0 rounded-l-[32px] border-r border-[#ffffff30]`} />
          <label className="sr-only" htmlFor="footer-phone">Phone number</label>
          <input id="footer-phone" name="phoneNumber" type="tel" autoComplete="tel-national" placeholder="Phone number" required maxLength={20} className={`${input} ${phoneInput} w-full rounded-[32px]`} />
        </div>
        <label className="col-span-full flex items-center justify-center gap-[9px] px-2 py-1 text-center text-[11px] leading-[1.6] text-[#ffffffb3]">
          <input type="checkbox" name="consent" required className="m-0 shrink-0 accent-[#c42b2c] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#f87073]" />
          <span>I agree to be contacted about Infinity by DSR and have read the <Link href="/privacy-policy" target="_blank" className="underline underline-offset-3">Privacy Policy</Link>.</span>
        </label>
        <button type="submit" className="col-span-full min-h-11 justify-self-center rounded-[32px] bg-white px-8 py-2.5 text-[15px] text-[#111] transition-[background-color] duration-250 ease-[ease] hover:bg-[#f5c6c8]">
          {pending ? "Sending…" : "Get Updates"}
        </button>
      </fieldset>
      <p className="mt-2 min-h-[18px] text-[12px] text-[#ff9b9d]" role="alert">{error}</p>
    </form>
  );
}
