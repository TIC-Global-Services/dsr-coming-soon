import type { Metadata } from "next";
import LegalPage from "@/components/Reusable/LegalPage";
import { privacyPolicy } from "@/data/Content/Legal";

export const metadata: Metadata = { title: `${privacyPolicy.title} | Infinity by DSR`, description: privacyPolicy.description };

export default function PrivacyPolicy() {
  return <LegalPage {...privacyPolicy} />;
}
