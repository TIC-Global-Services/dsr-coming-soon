type Coordinates = [latitude: number, longitude: number];

// Site centre reported from the environmental-clearance filing.
// https://dsrinfinity-kondapur.com/location/
export const projectSite: Coordinates = [17.483803, 78.340014];

type Landmark = { category: string; name: string; coordinates: Coordinates };

export const landmarks: readonly Landmark[] = [
  {
    category: "Shopping & Entertainment",
    name: "Sarath City Capital Mall",
    // https://en.wikipedia.org/wiki/Sarath_City_Capital_Mall
    coordinates: [17.457, 78.364],
  },
  {
    category: "Nature & Recreation",
    name: "Nerella Lake Walkway",
    // Hyderabad plus code F977+2VC, https://wanderlog.com/place/details/8531528
    coordinates: [17.462563, 78.364641],
  },
  {
    category: "Healthcare",
    name: "KIMS Hospitals, Kondapur",
    // https://www.latlong.net/poi/kims-hospital-378659
    coordinates: [17.466147, 78.367744],
  },
];

export function distanceFromSite([latitude, longitude]: Coordinates) {
  const radians = Math.PI / 180;
  const [siteLatitude, siteLongitude] = projectSite;
  const halfLat = (latitude - siteLatitude) * radians / 2;
  const halfLng = (longitude - siteLongitude) * radians / 2;
  const chord = Math.sin(halfLat) ** 2
    + Math.cos(siteLatitude * radians) * Math.cos(latitude * radians) * Math.sin(halfLng) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(chord));
}
