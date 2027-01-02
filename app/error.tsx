"use client";
import InfoPage from "@/components/Reusable/InfoPage";
import { errorPage } from "@/data/Content/Pages";
export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return <InfoPage title={errorPage.title} eyebrow={errorPage.eyebrow}><p>We couldn’t load this part of the experience. Please try again.</p><button onClick={retry} className="rounded-full bg-white px-6 py-3 text-black transition-colors hover:bg-[#f87073]">{errorPage.retry}</button></InfoPage>;
}
