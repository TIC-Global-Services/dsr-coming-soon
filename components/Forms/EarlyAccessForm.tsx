"use client";

import { useEffect, useRef, useState } from "react";
import { captureAttribution } from "./attribution";
import Image from "next/image";
import Link from "next/link";
import { defaultCountryCode, earlyAccessSteps as steps } from "@/data/Content/Forms";
import { isValidName, isValidPhone, normalizePhone, submitLead } from "@/lib/leads";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f87073]";
const progress = "mb-7 ml-[41px] text-[11px] tracking-[.16em] text-[#ffffff80] max-[601px]:ml-[30px]";
const heading = "text-[24px] leading-8 font-normal max-[601px]:text-[21px]";
const indent = "ml-[41px] max-[601px]:ml-[30px]";
const next = `min-h-10 min-w-[90px] rounded-[200px] bg-white px-6 py-2 text-[16px] font-semibold text-black transition-[background-color,box-shadow] duration-250 ease-[ease] hover:bg-[#f7d5d5] hover:shadow-[0_0_28px_#c42b2c35] disabled:opacity-60 ${focusRing}`;
const textInput = "min-w-0 rounded-none border-0 border-b border-[#ffffff4d] bg-transparent pt-2 pb-3 font-sans text-[20px] outline-none transition-[border-color] duration-250 ease-[ease] placeholder:text-[#ffffff45] focus:border-white";

type Props = {
  open: boolean;
  /** Opened by the idle timer rather than by the visitor. */
  prompted?: boolean;
  onClose: () => void;
};

export default function EarlyAccessForm({ open, prompted = false, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ firstName: "", phoneNumber: "", countryCode: defaultCountryCode });
  const [consent, setConsent] = useState(false);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const attribution = useRef<Record<string, string>>({});
  const busy = useRef(false);

  useEffect(() => {
    attribution.current = captureAttribution();
  }, []);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (!open) { node.close(); return; }
    node.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; node.close(); };
  }, [open]);
  useEffect(() => {
    // An unasked-for form must not also bring up a phone's keyboard.
    if (open && !done && !(prompted && step === 0)) input.current?.focus();
  }, [step, open, done, prompted]);

  const field = steps[step];
  async function advance(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    setError("");
    if (step === 0 && !isValidName(values.firstName)) { setError("Please enter your name."); return; }
    if (step < 1) { setStep(step + 1); return; }
    const phone = normalizePhone(values.phoneNumber);
    if (!isValidPhone(values.countryCode, phone)) { setError("Please enter a valid country code and mobile number."); return; }
    if (!consent) { setError("Please confirm that we may contact you."); return; }
    busy.current = true;
    setPending(true);
    try {
      await submitLead({ ...values, phoneNumber: phone, consent, attribution: attribution.current });
      setDone(true);
    } catch { setError("Unable to send your request. Please try again shortly."); }
    finally { busy.current = false; setPending(false); }
  }

  return (
    <dialog
      ref={dialog}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-[#000c] p-6 font-display text-white backdrop:bg-transparent open:grid open:place-items-center max-[601px]:p-5"
      onCancel={event => { event.preventDefault(); if (!pending) onClose(); }}
      aria-labelledby="access-title"
    >
      <button type="button" className={`absolute top-6 right-[max(24px,4vw)] size-11 rounded-full border border-[#ffffff50] text-[28px] leading-none transition-[background-color] duration-250 ease-[ease] hover:bg-[#ffffff20] disabled:opacity-60 ${focusRing}`} onClick={onClose} disabled={pending} aria-label="Close early access form">×</button>
      <div className="w-[min(100%,760px)] py-[60px]">
        {done ? (
          <div role="status">
            <p className={progress}>YOU’RE IN THE LOOP</p>
            <h2 id="access-title" className={heading}>Thank you, {values.firstName.trim()}.</h2>
            <p className="mt-5 mb-7 leading-[1.6] text-[#ffffffb3]">Your interest has been registered. Our team will be in touch.</p>
            <button className={next} onClick={onClose}>Back to Infinity</button>
          </div>
        ) : (
          <form onSubmit={advance}>
            <p className={progress}>EARLY ACCESS · {step + 1} / {steps.length}</p>
            <div key={step} className="motion-safe:animate-reveal">
              <div className="flex items-baseline gap-[18px] max-[601px]:gap-3">
                <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-2 text-[16px]">{step + 1}<Image src="/assets/form/step-arrow.svg" width={16} height={16} alt="" /></span>
                <h2 id="access-title" className={heading}>{field.title}</h2>
              </div>
              <div className={`mt-8 flex gap-4 ${indent}`}>
                {step === 1 && <><label className="sr-only" htmlFor="access-code">Country code</label><input id="access-code" className={`${textInput} w-[78px] shrink-0`} type="tel" aria-label="Country code" value={values.countryCode} onChange={e => setValues({ ...values, countryCode: e.target.value })} required disabled={pending} maxLength={5} /></>}
                <label className="sr-only" htmlFor={`access-${field.key}`}>{field.placeholder}</label>
                <input ref={input} id={`access-${field.key}`} className={`${textInput} w-full`} type={field.type} autoComplete={field.autoComplete} placeholder={field.placeholder} value={values[field.key]} onChange={e => setValues({ ...values, [field.key]: e.target.value })} required disabled={pending} maxLength={field.key === "firstName" ? 100 : 20} aria-describedby={error ? "access-error" : undefined} aria-invalid={!!error} />
              </div>
              {step === 1 && (
                <label className={`mt-6 flex max-w-[620px] items-start gap-2.5 text-[12px] leading-[1.6] text-[#ffffffb3] ${indent}`}>
                  <input type="checkbox" className="mt-1 accent-[#c42b2c]" checked={consent} onChange={e => setConsent(e.target.checked)} required disabled={pending} />
                  <span>I agree to be contacted about Infinity by DSR and have read the <Link href="/privacy-policy" target="_blank" className={`underline underline-offset-3 ${focusRing}`}>Privacy Policy</Link>.</span>
                </label>
              )}
              <p id="access-error" className={`mt-2 min-h-5 text-[12px] text-[#ff9b9d] ${indent}`} role="alert">{error}</p>
              <div className={`flex flex-wrap items-center gap-3.5 ${indent}`}>
                {step > 0 && <button type="button" className={`min-h-10 px-3 py-2 text-[#ffffffaa] disabled:opacity-60 ${focusRing}`} disabled={pending} onClick={() => { setError(""); setStep(step - 1); }}>Back</button>}
                <button type="submit" className={next} disabled={pending}>{pending ? "Sending…" : step === 1 ? "Get early access" : "Next"}</button>
                {!pending && <span className="text-[12px] max-[601px]:hidden">press <strong>Enter ↵</strong></span>}
              </div>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
