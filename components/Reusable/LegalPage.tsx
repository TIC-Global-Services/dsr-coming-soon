import InfoPage from "./InfoPage";
import type { privacyPolicy } from "@/data/Content/Legal";

export default function LegalPage({ title, sections }: Pick<typeof privacyPolicy, "title" | "sections">) {
  return (
    <InfoPage title={title}>
      {sections.map(({ heading, body, link }) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{body}{link && <><a href={link.href}>{link.label}</a>{link.after}</>}</p>
        </section>
      ))}
    </InfoPage>
  );
}
