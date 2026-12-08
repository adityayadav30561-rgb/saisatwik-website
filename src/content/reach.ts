/** Section 9 · How we deliver: SAP Activate phases plus the governance that runs through them. */
export const PHASES = [
  { k: "discover", t: "Discover", w: "2–3 wks", d: "Readiness check on your ECC or legacy system, business case and a fit-to-standard demo on S/4HANA.", out: ["Readiness report", "Business case", "Roadmap"] },
  { k: "prepare", t: "Prepare", w: "2–4 wks", d: "Project charter, joint team, landscape and a plan everyone signs, with risks and budget on one page.", out: ["Charter & plan", "Team & RACI", "Landscape"] },
  { k: "explore", t: "Explore", w: "4–8 wks", d: "Fit-to-standard workshops per process. Gaps are logged, priced and decided before anything is built.", out: ["Signed design", "Gap list", "Data plan"] },
  { k: "realize", t: "Realize", w: "8–20 wks", d: "Configure and build in sprints, migrate data in mock cycles and test end to end with your users.", out: ["Built system", "Mock loads", "UAT sign-off"] },
  { k: "deploy", t: "Deploy", w: "2–4 wks", d: "Cutover rehearsals, training and go-live, with a command centre for the first weeks.", out: ["Cutover plan", "Trained users", "Go-live"] },
  { k: "run", t: "Run", w: "Ongoing", d: "Hypercare, then application support with SLAs and a backlog of improvements.", out: ["Hypercare", "AMS with SLAs", "Release plan"] },
];

/** The eight governance practices from the current site, applied in every phase. */
export const GOVERNANCE = ["Analysis", "Resource planning", "Costing", "Risk management", "Change management", "Success review", "Project reporting", "Collaboration"];

/** Section 10 · Where we work. Coordinates are lon/lat. */
export const GCC = [
  { k: "sa", country: "Saudi Arabia", city: "Riyadh", lon: 46.72, lat: 24.71, href: "/services/sap/eppm/saudi-arabia/", line: "EPPM for giga-projects, ZATCA e-invoicing" },
  { k: "ae", country: "UAE", city: "Dubai", lon: 55.27, lat: 25.2, href: "/services/sap/eppm/uae/", line: "Project controls and S/4HANA for contractors" },
  { k: "qa", country: "Qatar", city: "Doha", lon: 51.53, lat: 25.29, href: "/services/sap/eppm/qatar/", line: "Capital programmes and asset owners" },
];
export const GCC_NEXT = [
  { k: "om", country: "Oman", city: "Muscat", lon: 58.4, lat: 23.59 },
  { k: "kw", country: "Kuwait", city: "Kuwait City", lon: 47.98, lat: 29.37 },
  { k: "bh", country: "Bahrain", city: "Manama", lon: 50.58, lat: 26.23 },
];
export const HQ = {
  name: "SaiSatwik Technologies",
  city: "Greater Noida West", lon: 77.43, lat: 28.6,
  address: ["Galaxy Blue Sapphire Plaza, 1105", "Greater Noida West Link Rd, Sector 4", "Greater Noida, Uttar Pradesh 201009"],
};
/** The 26 India location pages from the URL plan: /locations/india/<slug>/. */
export const INDIA_CITIES = [
  { s: "delhi", n: "Delhi", lon: 77.21, lat: 28.61 }, { s: "noida", n: "Noida", lon: 77.39, lat: 28.54 },
  { s: "gurugram", n: "Gurugram", lon: 77.03, lat: 28.46 }, { s: "mumbai", n: "Mumbai", lon: 72.88, lat: 19.08 },
  { s: "pune", n: "Pune", lon: 73.86, lat: 18.52 }, { s: "bangalore", n: "Bangalore", lon: 77.59, lat: 12.97 },
  { s: "hyderabad", n: "Hyderabad", lon: 78.49, lat: 17.39 }, { s: "kolkata", n: "Kolkata", lon: 88.36, lat: 22.57 },
  { s: "ahmedabad", n: "Ahmedabad", lon: 72.57, lat: 23.02 }, { s: "gandhinagar", n: "Gandhinagar", lon: 72.64, lat: 23.22 },
  { s: "jaipur", n: "Jaipur", lon: 75.79, lat: 26.91 }, { s: "chandigarh", n: "Chandigarh", lon: 76.78, lat: 30.73 },
  { s: "lucknow", n: "Lucknow", lon: 80.95, lat: 26.85 }, { s: "kanpur", n: "Kanpur", lon: 80.33, lat: 26.45 },
  { s: "indore", n: "Indore", lon: 75.86, lat: 22.72 }, { s: "bhopal", n: "Bhopal", lon: 77.41, lat: 23.26 },
];
export const INDIA_STATES = [
  { s: "uttar-pradesh", n: "Uttar Pradesh" }, { s: "haryana", n: "Haryana" }, { s: "punjab", n: "Punjab" },
  { s: "maharashtra", n: "Maharashtra" }, { s: "gujarat", n: "Gujarat" }, { s: "karnataka", n: "Karnataka" },
  { s: "telangana", n: "Telangana" }, { s: "tamil-nadu", n: "Tamil Nadu" }, { s: "kerala", n: "Kerala" },
  { s: "west-bengal", n: "West Bengal" },
];
