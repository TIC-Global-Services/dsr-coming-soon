import type { Metadata } from "next";
import LegalPage from "@/components/Reusable/LegalPage";
import { termsOfService } from "@/data/Content/Legal";

export const metadata: Metadata = { title: `${termsOfService.title} | Infinity by DSR`, description: termsOfService.description };

export default function Terms() {
  return <LegalPage {...termsOfService} />;
}
