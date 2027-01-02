"use client";

import InfoPage from "@/components/Reusable/InfoPage";
import { AnthropicSans_Display, Funnel_Display } from "@/font";
import "./globals.css";
import { errorPage } from "@/data/Content/Pages";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" className={`${AnthropicSans_Display.variable} ${Funnel_Display.variable} antialiased`}>
      <body>
        <InfoPage title={errorPage.title} eyebrow={errorPage.eyebrow}>
          <p>We couldn’t load the experience. Please try again or return home.</p>
          <button onClick={retry} className="rounded-full bg-white px-6 py-3 text-black transition-colors hover:bg-[#f87073] focus-visible:outline-2 focus-visible:outline-offset-4">{errorPage.retry}</button>
        </InfoPage>
      </body>
    </html>
  );
}
