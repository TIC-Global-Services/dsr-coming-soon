import type { Metadata } from "next";
import { AnthropicSans_Display, Funnel_Display } from "@/font";
import "./globals.css";

const title = "DSR Group Kondapur, Hyderabad | Coming Soon";
const description =
  "DSR Group’s upcoming project in Kondapur, Hyderabad, is coming soon. Check back for project details and launch updates.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    siteName: "DSR Group",
    locale: "en_IN",
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${AnthropicSans_Display.variable} ${Funnel_Display.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
