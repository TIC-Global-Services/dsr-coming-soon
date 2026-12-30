import type { Metadata } from "next";
import InfoPage from "@/components/Reusable/InfoPage";
export const metadata: Metadata = { title: "Terms of Service | Infinity by DSR", description: "Terms for using the Infinity by DSR project website." };
export default function Terms() {
  return <InfoPage title="Terms of Service" themed>
    <section><h2>Website information</h2><p>This website provides introductory information about Infinity by DSR in Kondapur, Hyderabad. Information may be updated as project details are confirmed.</p></section>
    <section><h2>Project representations</h2><p>Visualisations, animations, amenity illustrations, and model views are indicative. Confirm specifications, availability, approvals, pricing, and contractual terms directly with the authorised project team before making a decision. Website content does not itself constitute a booking or sale agreement.</p></section>
    <section><h2>Location information</h2><p>Distances and travel times are approximate and depend on the route, traffic, and service availability. External map results may identify a different branch or entrance; verify your destination before travelling.</p></section>
    <section><h2>Acceptable use</h2><p>Use the website lawfully. Do not interfere with its operation, attempt unauthorised access, or misuse enquiry and registration services.</p></section>
    <section><h2>External services</h2><p>Third-party websites and map services operate under their own terms. Their information and availability can change independently of this website.</p></section>
    <section><h2>Privacy and updates</h2><p>Read our <a href="/privacy-policy">Privacy Policy</a> for information about website data practices. Final operator details and applicable legal terms must be confirmed before launch.</p></section>
  </InfoPage>;
}
