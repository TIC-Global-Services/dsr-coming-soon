"use client";

import { useEffect, useRef, useState } from "react";
import { captureAttribution } from "./attribution";
import Image from "next/image";
import Link from "next/link";
import styles from "./EarlyAccessForm.module.css";

const steps = [
  { key: "firstName", title: "Tell us a little about yourself.", placeholder: "What should we call you?", type: "text", autoComplete: "name" },
  { key: "email", title: "Where can we reach you?", placeholder: "Your email address", type: "email", autoComplete: "email" },
  { key: "phoneNumber", title: "Let’s stay connected.", placeholder: "Your mobile number", type: "tel", autoComplete: "tel-national" },
] as const;


export default function EarlyAccessForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ firstName: "", email: "", phoneNumber: "", countryCode: "+91" });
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
  useEffect(() => { if (open && !done) input.current?.focus(); }, [step, open, done]);

  const field = steps[step];
  async function advance(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    setError("");
    if (step === 0 && values.firstName.trim().length < 2) { setError("Please enter your name."); return; }
    if (step < 2) { setStep(step + 1); return; }
    const phone = values.phoneNumber.replace(/[\s()-]/g, "");
    if (!/^\d{7,15}$/.test(phone) || !/^\+[1-9]\d{0,3}$/.test(values.countryCode) || values.countryCode.replace('+', '').length + phone.length > 15) { setError("Please enter a valid country code and mobile number."); return; }
    if (!consent) { setError("Please confirm that we may contact you."); return; }
    busy.current = true;
    setPending(true);
    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, phoneNumber: phone, consent, attribution: attribution.current }) });
      if (!response.ok) throw new Error("Unable to send your request. Please try again shortly.");
      setDone(true);
    } catch { setError("Unable to send your request. Please try again shortly."); }
    finally { busy.current = false; setPending(false); }
  }

  return <dialog ref={dialog} className={styles.dialog} onCancel={event => { event.preventDefault(); if (!pending) onClose(); }} aria-labelledby="access-title">
    <button type="button" className={styles.close} onClick={onClose} disabled={pending} aria-label="Close early access form">×</button>
    <div className={styles.content}>
      {done ? <div role="status"><p className={styles.progress}>YOU’RE IN THE LOOP</p><h2 id="access-title">Thank you, {values.firstName.trim()}.</h2><p className={styles.message}>Your interest has been registered. Our team will be in touch.</p><button className={styles.next} onClick={onClose}>Back to Infinity</button></div> :
        <form onSubmit={advance}>
          <p className={styles.progress}>EARLY ACCESS · {step + 1} / {steps.length}</p>
          <div key={step} className={styles.step}>
            <div className={styles.heading}><span aria-hidden="true" className={styles.stepNumber}>{step + 1}<Image src="/assets/form/step-arrow.svg" width={16} height={16} alt="" /></span><h2 id="access-title">{field.title}</h2></div>
            <div className={styles.fields}>
              {step === 2 && <><label className="sr-only" htmlFor="access-code">Country code</label><input id="access-code" className={styles.code} type="tel" aria-label="Country code" value={values.countryCode} onChange={e => setValues({ ...values, countryCode: e.target.value })} required disabled={pending} maxLength={5} /></>}
              <label className="sr-only" htmlFor={`access-${field.key}`}>{field.placeholder}</label>
              <input ref={input} id={`access-${field.key}`} type={field.type} autoComplete={field.autoComplete} placeholder={field.placeholder} value={values[field.key]} onChange={e => setValues({ ...values, [field.key]: e.target.value })} required disabled={pending} maxLength={field.key === "firstName" ? 100 : field.key === "email" ? 254 : 20} aria-describedby={error ? "access-error" : undefined} aria-invalid={!!error} />
            </div>
            {step === 2 && <label className={styles.consent}><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required disabled={pending} /><span>I agree to be contacted about Infinity by DSR and have read the <Link href="/privacy-policy" target="_blank">Privacy Policy</Link>.</span></label>}
            <p id="access-error" className={styles.error} role="alert">{error}</p>
            <div className={styles.actions}>
              {step > 0 && <button type="button" className={styles.back} disabled={pending} onClick={() => { setError(""); setStep(step - 1); }}>Back</button>}
              <button type="submit" className={styles.next} disabled={pending}>{pending ? "Sending…" : step === 2 ? "Get early access" : "Next"}</button>
              {!pending && <span className={styles.enter}>press <strong>Enter ↵</strong></span>}
            </div>
          </div>
        </form>}
    </div>
  </dialog>;
}
