import type { Metadata } from "next";
import InfoPage from "@/components/Reusable/InfoPage";
export const metadata: Metadata = { title: "Privacy Policy | Infinity by DSR", description: "Privacy information for the Infinity by DSR project website." };
export default function PrivacyPolicy() {
  return <InfoPage title="Privacy Policy" themed>
    <section><h2>About this website</h2><p>This website introduces the Infinity by DSR project in Kondapur, Hyderabad. This notice covers information associated with using this website.</p></section>
    <section><h2>Information you provide</h2><p>The early access form collects your name, email address, country code, and phone number, together with your consent to be contacted about Infinity by DSR. These details are sent to PropFlo CRM for the DSR group project so the project team can respond to your enquiry.</p></section>
    <section><h2>Maps and external services</h2><p>The location experience uses external map, place-search, and routing services, including OpenStreetMap, Photon, and OSRM. Requests to these services may include your IP address and the selected project or destination coordinates. Their own privacy terms apply. The map does not require your device’s location.</p></section>
    <section><h2>Local preferences</h2><p>Campaign and advertising parameters from your visit URL may be stored in your browser’s local storage and sent with your enquiry to attribute its source. This may include UTM tags and advertising click identifiers. You can clear this information using your browser’s site data settings.</p></section>
    <section><h2>Questions and requests</h2><p>A verified privacy contact and the process for access, correction, deletion, and consent requests will be published before personal information is collected through this website.</p></section>
  </InfoPage>;
}
