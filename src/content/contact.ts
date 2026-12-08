// Contact page content. Topic keys double as ?topic= values in links from the rest of the site.
export const TOPICS = [
  { k: "consultation", label: "Talk to a consultant", group: "General" },
  { k: "readiness-check", label: "Free S/4HANA readiness check", group: "SAP" },
  { k: "s4hana", label: "SAP S/4HANA implementation", group: "SAP" },
  { k: "eppm", label: "SAP EPPM / Project System", group: "SAP" },
  { k: "drc", label: "SAP DRC / ZATCA e-invoicing", group: "SAP" },
  { k: "successfactors", label: "SAP SuccessFactors", group: "SAP" },
  { k: "btp", label: "SAP BTP, integration & apps", group: "SAP" },
  { k: "sac", label: "SAP Analytics Cloud", group: "SAP" },
  { k: "b1", label: "SAP Business One", group: "SAP" },
  { k: "peoplesoft", label: "PeopleSoft → SAP migration", group: "SAP" },
  { k: "sap-support", label: "SAP support & AMS", group: "SAP" },
  { k: "software", label: "Web or mobile app", group: "Software" },
  { k: "business-apps", label: "Business Central / Salesforce", group: "Software" },
  { k: "cloud", label: "Cloud", group: "Software" },
  { k: "support-outsourcing", label: "Customer support outsourcing", group: "Teams" },
  { k: "hire-talent", label: "Hire SAP or tech talent", group: "Teams" },
  { k: "mavro", label: "MAVRO ERP", group: "Product" },
  { k: "other", label: "Something else", group: "General" },
] as const;
export type TopicKey = (typeof TOPICS)[number]["k"];
export const TOPIC_KEYS = TOPICS.map((t) => t.k) as readonly string[];

export const COUNTRIES = ["Saudi Arabia", "United Arab Emirates", "Qatar", "Oman", "Kuwait", "Bahrain", "India", "Other"];

/** Short, shown on the page: four quick-start intents that preselect the form. */
export const INTENTS = [
  { k: "consultation", t: "Talk to a consultant", d: "A 30-minute call about an SAP, app or cloud project.", icon: "call" },
  { k: "readiness-check", t: "S/4HANA readiness check", d: "Free, 2–3 weeks on your ECC system. You keep the report.", icon: "check" },
  { k: "hire-talent", t: "Hire talent", d: "SAP consultants and engineers on contract or permanent.", icon: "people" },
  { k: "mavro", t: "MAVRO demo", d: "See the Super ERP for Indian businesses.", icon: "app" },
] as const;

export const NEXT_STEPS = [
  { t: "A consultant reads it", d: "Not a sales queue: someone who works in that area replies within one working day." },
  { t: "A 30-minute call", d: "We ask about your systems, timeline and constraints, and say plainly if we are not the right fit." },
  { t: "A written plan", d: "Scope, team, timeline and price, usually within a week of the call." },
];

export const CALENDLY = "https://calendly.com/lalit-saisatwik/new-meeting";

export const OFFICES = [
  { k: "in", city: "Greater Noida", country: "India", role: "Head office & delivery hub", tz: "Asia/Kolkata", lines: ["Galaxy Blue Sapphire Plaza, 1105", "Greater Noida West Link Rd, Sector 4", "Greater Noida, Uttar Pradesh 201009"] },
  { k: "sa", city: "Riyadh", country: "Saudi Arabia", role: "Consultants on site", tz: "Asia/Riyadh" },
  { k: "ae", city: "Dubai", country: "UAE", role: "Consultants on site", tz: "Asia/Dubai" },
  { k: "qa", city: "Doha", country: "Qatar", role: "Consultants on site", tz: "Asia/Qatar" },
];
