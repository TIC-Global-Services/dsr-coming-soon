"use client";
import InfoPage from "@/components/Reusable/InfoPage";
export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return <InfoPage title="Let’s reconnect the loop." eyebrow="Something went wrong"><p>We couldn’t load this part of the experience. Please try again.</p><button onClick={retry} className="rounded-full bg-white px-6 py-3 text-black transition-colors hover:bg-[#f87073]">Try again</button></InfoPage>;
}
