export type Coordinates = [latitude: number, longitude: number];

export const projectSite: Coordinates = [17.483803, 78.340014];

export const locationCopy = {
  eyebrow: "Your neighbourhood",
  shortEyebrow: "Location",
  city: "Kondapur",
  state: "Hyderabad",
  explore: "Explore nearby",
  note: "Approximate travel figures. Times vary with traffic.",
};

export type Landmark = { name: string; distance: string; time: string; query: string };
type LocationCategory = { name: string; places: Landmark[] };

export const locationCategories: LocationCategory[] = [
  { name: "Connectivity & Transportation", places: [
    {"name": "Rajiv Gandhi International Airport (RGI)", "distance": "37 km", "time": "46 min", "query": "Rajiv Gandhi International Airport Hyderabad"},
    {"name": "Lingampally Railway Station", "distance": "5.2 km", "time": "12 min", "query": "Lingampally railway station Hyderabad"},
    {"name": "Chandanagar Railway Station", "distance": "4.6 km", "time": "12 min", "query": "Chandanagar railway station Hyderabad"},
    {"name": "Gachibowli ORR", "distance": "7.4 km", "time": "16 min", "query": "Gachibowli ORR junction Hyderabad"},
    {"name": "Raidurg Metro Station", "distance": "8.4 km", "time": "23 min", "query": "Raidurg metro station Hyderabad"},
    {"name": "Miyapur Metro Station", "distance": "6.9 km", "time": "17 min", "query": "Miyapur metro station Hyderabad"},
  ] },
  { name: "Education", places: [
    {"name": "CHIREC International School", "distance": "1.4 km", "time": "3 min", "query": "CHIREC International School Kondapur Hyderabad"},
    {"name": "Arbor International School", "distance": "2.3 km", "time": "5 min", "query": "Arbor International School Kondapur Hyderabad"},
    {"name": "Sancta Maria International School", "distance": "4.8 km", "time": "11 min", "query": "Sancta Maria International School Serilingampally Hyderabad"},
    {"name": "EuroKids Preschool", "distance": "4.5 km", "time": "12 min", "query": "EuroKids Preschool Kondapur Hyderabad"},
    {"name": "Vidyanjali High School", "distance": "4.4 km", "time": "10 min", "query": "Vidyanjali High School Hyderabad"},
    {"name": "IIIT – H | International Institute of Information Technology", "distance": "6.4 km", "time": "14 min", "query": "International Institute of Information Technology Gachibowli Hyderabad"},
    {"name": "ISB Hyderabad", "distance": "7.3 km", "time": "15 min", "query": "Indian School of Business Hyderabad"},
    {"name": "University of Hyderabad", "distance": "3.6 km", "time": "8 min", "query": "University of Hyderabad Hyderabad"},
    {"name": "NIFT (National Institute of Fashion Technology)", "distance": "7.5 km", "time": "20 min", "query": "National Institute of Fashion Technology Madhapur Hyderabad"},
  ] },
  { name: "Malls & Shopping", places: [
    {"name": "Sarath City Capital", "distance": "5.1 km", "time": "12 min", "query": "Sarath City Capital Mall Hyderabad"},
    {"name": "SLN Terminus", "distance": "6 km", "time": "18 min", "query": "SLN Terminus Hyderabad"},
    {"name": "Inorbit Mall", "distance": "9 km", "time": "28 min · traffic dependent", "query": "Inorbit Mall Cyberabad Hyderabad"},
    {"name": "GSM Mall", "distance": "5 km", "time": "13 min", "query": "GSM Mall Hyderabad"},
    {"name": "IKEA", "distance": "10 km", "time": "20 min", "query": "IKEA Hyderabad Hyderabad"},
    {"name": "Nexus Hyderabad Mall", "distance": "7.9 km", "time": "21 min", "query": "Nexus Hyderabad Mall Hyderabad"},
    {"name": "Aparna Neo Mall", "distance": "7.4 km", "time": "16 min", "query": "Aparna Neo Mall Hyderabad"},
  ] },
  { name: "Entertainment & Recreation", places: [
    {"name": "Pala Pitta Cycling Park", "distance": "4.1 km", "time": "10 min", "query": "Pala Pitta Cycling Park Hyderabad"},
    {"name": "Hitex Exhibition Center", "distance": "8.2 km", "time": "19 min", "query": "HITEX Exhibition Centre Hyderabad"},
    {"name": "Supreme Trampoline Park", "distance": "2.3 km", "time": "5 min", "query": "Supreme Trampoline Park Hyderabad"},
    {"name": "Botanical Gardens", "distance": "5.3 km", "time": "13 min", "query": "Botanical Garden Kondapur Hyderabad"},
    {"name": "Shilparamam", "distance": "7.5 km", "time": "22 min", "query": "Shilparamam Madhapur Hyderabad"},
    {"name": "Madinaguda Cheruvu", "distance": "600 m", "time": "2 min", "query": "Madinaguda Cheruvu Hyderabad"},
    {"name": "Gopi Cheruvu", "distance": "5.7 km", "time": "16 min", "query": "Gopi Cheruvu Hyderabad"},
  ] },
  { name: "Corporate & IT Companies", places: [
    {"name": "TCS Synergy Park", "distance": "6.3 km", "time": "13 min", "query": "TCS Synergy Park Hyderabad"},
    {"name": "Google", "distance": "6.1 km", "time": "13 min", "query": "Google Kondapur Hyderabad"},
    {"name": "Microsoft", "distance": "8.1 km", "time": "17 min", "query": "Microsoft Gachibowli Hyderabad"},
    {"name": "Deloitte", "distance": "8.1 km", "time": "18 min", "query": "Deloitte Gachibowli Hyderabad"},
    {"name": "Infosys", "distance": "7.6 km", "time": "16 min", "query": "Infosys Gachibowli Hyderabad"},
    {"name": "Wipro", "distance": "8.3 km", "time": "16 min", "query": "Wipro Gachibowli Hyderabad"},
    {"name": "DLF Cybercity", "distance": "8 km", "time": "19 min", "query": "DLF Cybercity Gachibowli Hyderabad"},
    {"name": "Genpact", "distance": "3.3 km", "time": "8 min", "query": "Genpact Kondapur Hyderabad"},
    {"name": "ICICI Bank Towers", "distance": "9.9 km", "time": "24 min", "query": "ICICI Bank Towers Gachibowli Hyderabad"},
    {"name": "Amazon", "distance": "9.4 km", "time": "23 min", "query": "Amazon Financial District Hyderabad"},
    {"name": "Wells Fargo", "distance": "11 km", "time": "22 min", "query": "Wells Fargo Nanakramguda Hyderabad"},
    {"name": "Capgemini", "distance": "9.5 km", "time": "24 min", "query": "Capgemini Gachibowli Hyderabad"},
    {"name": "Accenture", "distance": "8.8 km", "time": "22 min", "query": "Accenture Gachibowli Hyderabad"},
  ] },
  { name: "Hospitals & Healthcare", places: [
    {"name": "Citizens Specialty Hospital", "distance": "7.1 km", "time": "16 min", "query": "Citizens Specialty Hospital Nallagandla Hyderabad"},
    {"name": "KIMS Hospitals", "distance": "12 km", "time": "23 min", "query": "KIMS Hospitals Hyderabad Hyderabad"},
    {"name": "AIG Hospitals", "distance": "7.2 km", "time": "22 min · traffic dependent", "query": "AIG Hospitals Gachibowli Hyderabad"},
    {"name": "Shreya Hospital", "distance": "4.6 km", "time": "10 min", "query": "Shreya Hospital Hyderabad"},
    {"name": "Pace Madinaguda", "distance": "3.8 km", "time": "10 min", "query": "Pace Hospitals Madinaguda Hyderabad"},
    {"name": "Vanaja Maternity Hospital", "distance": "4.6 km", "time": "11 min", "query": "Vanaja Maternity Hospital Hyderabad"},
  ] },
  { name: "Banks", places: [
    {"name": "ICICI Bank", "distance": "2.8 km", "time": "6 min", "query": "ICICI Bank Kondapur Hyderabad"},
    {"name": "HDFC Bank", "distance": "2.8 km", "time": "6 min", "query": "HDFC Bank Kondapur Hyderabad"},
  ] },
];
