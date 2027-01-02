type LegalSection = {
  heading: string;
  body: string;
  /** Optional link rendered inside the paragraph, between `body` and `after`. */
  link?: { label: string; href: string; after: string };
};

export const privacyPolicy: { title: string; description: string; sections: LegalSection[] } = {
  title: "Privacy Policy",
  description: "Privacy information for the Infinity by DSR project website.",
  sections: [
    { heading: "About this website", body: "This website introduces the Infinity by DSR project in Kondapur, Hyderabad. This notice covers information associated with using this website." },
    { heading: "Information you provide", body: "The early access form collects your name, country code, and phone number, together with your consent to be contacted about Infinity by DSR. These details are sent to PropFlo CRM for the DSR group project so the project team can respond to your enquiry." },
    { heading: "Maps and external services", body: "The location experience uses external map, place-search, and routing services, including OpenStreetMap, Photon, and OSRM. Requests to these services may include your IP address and the selected project or destination coordinates. Their own privacy terms apply. The map does not require your device’s location." },
    { heading: "Local preferences", body: "Campaign and advertising parameters from your visit URL may be stored in your browser’s local storage and sent with your enquiry to attribute its source. This may include UTM tags and advertising click identifiers. You can clear this information using your browser’s site data settings." },
    { heading: "Questions and requests", body: "A verified privacy contact and the process for access, correction, deletion, and consent requests will be published before personal information is collected through this website." },
  ],
};

export const termsOfService: { title: string; description: string; sections: LegalSection[] } = {
  title: "Terms of Service",
  description: "Terms for using the Infinity by DSR project website.",
  sections: [
    { heading: "Website information", body: "This website provides introductory information about Infinity by DSR in Kondapur, Hyderabad. Information may be updated as project details are confirmed." },
    { heading: "Project representations", body: "Visualisations, animations, amenity illustrations, and model views are indicative. Confirm specifications, availability, approvals, pricing, and contractual terms directly with the authorised project team before making a decision. Website content does not itself constitute a booking or sale agreement." },
    { heading: "Location information", body: "Distances and travel times are approximate and depend on the route, traffic, and service availability. External map results may identify a different branch or entrance; verify your destination before travelling." },
    { heading: "Acceptable use", body: "Use the website lawfully. Do not interfere with its operation, attempt unauthorised access, or misuse enquiry and registration services." },
    { heading: "External services", body: "Third-party websites and map services operate under their own terms. Their information and availability can change independently of this website." },
    { heading: "Privacy and updates", body: "Read our ", link: { label: "Privacy Policy", href: "/privacy-policy", after: " for information about website data practices. Final operator details and applicable legal terms must be confirmed before launch." } },
  ],
};
