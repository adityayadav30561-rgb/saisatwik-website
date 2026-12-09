/** Content for homepage sections 2–14. Facts come from the current saisatwik.com and the URL migration sheet. */

export const CLIENTS: { name: string; logo?: string; w?: number }[] = [
  { name: "KPMG", logo: "/clients/kpmg.png", w: 92 },
  { name: "Tech Mahindra" },
  { name: "FLSmidth", logo: "/clients/flsmidth.png", w: 150 },
  { name: "JK Cement" },
  { name: "Gemini Consulting", logo: "/clients/gemini.png", w: 150 },
  { name: "CITIXSYS" },
  { name: "Hewa Holdings" },
  { name: "Liberty" },
  { name: "Raiply" },
];

export const RATING = { score: 4.8, reviews: "100+" };

/** SAP ECC 6.0 mainstream maintenance ends 31 Dec 2027; optional extended maintenance runs to end of 2030. */
export const ECC_END = "2027-12-31T23:59:59+03:00";

export const MIGRATION_PATHS = [
  { name: "Brownfield", sub: "System conversion", body: "Convert your ECC system in place. Keeps history and custom code; fastest route for stable processes." },
  { name: "Greenfield", sub: "New implementation", body: "Start clean on S/4HANA with SAP best practices. Right when processes need a redesign." },
  { name: "Selective", sub: "Data transition", body: "Move chosen company codes, years or processes. Suits carve-outs and multi-entity groups." },
];

export const MIGRATION_STEPS = [
  { n: "01", t: "Readiness check", d: "Custom code, add-ons and data quality scanned against S/4HANA." },
  { n: "02", t: "Roadmap & business case", d: "Path, phasing, licences (RISE or on-premise) and cost." },
  { n: "03", t: "Migrate & test", d: "Mock conversions, integration and user acceptance tests." },
  { n: "04", t: "Go-live & hypercare", d: "Cutover, stabilisation and AMS support afterwards." },
];

export type ServiceGroup = { key: string; title: string; blurb: string; href: string; items: { label: string; href: string }[]; icon: string };
export const SERVICES: ServiceGroup[] = [
  { key: "software", title: "Software Development", icon: "code", href: "/services/software-development/", blurb: "Custom, web and mobile products, built to scale from MVP to enterprise.",
    items: [
      { label: "Custom Software", href: "/services/custom-software-development/" },
      { label: "Web Applications", href: "/services/web-application-development/" },
      { label: "Mobile Apps", href: "/services/mobile-app-development/" },
      { label: "E-commerce", href: "/services/ecommerce-development/" },
      { label: "Enterprise Software", href: "/services/enterprise-software-development/" },
      { label: "BI & Dashboards", href: "/services/bi-development/" },
    ] },
  { key: "bizapps", title: "Business Applications", icon: "layers", href: "/services/business-applications/", blurb: "Dynamics 365 Business Central and Salesforce, implemented and customised.",
    items: [
      { label: "Business Central", href: "/services/business-central/" },
      { label: "Salesforce", href: "/services/salesforce/" },
    ] },
  { key: "cloud", title: "Cloud", icon: "cloud", href: "/services/cloud-implementation/", blurb: "Implementation, migration and upgrades on AWS, Azure and Google Cloud.",
    items: [
      { label: "Cloud Implementation & Migration", href: "/services/cloud-implementation/" },
      { label: "Cloud Application Upgrade", href: "/services/cloud-application-upgrade/" },
    ] },
  { key: "consulting", title: "Consulting", icon: "compass", href: "/services/consulting/", blurb: "Technology, business, process and digital transformation advice.",
    items: [
      { label: "Technology Consulting", href: "/services/technology-consulting/" },
      { label: "Business Consulting", href: "/services/business-consulting/" },
      { label: "Process Consulting", href: "/services/process-consulting/" },
      { label: "Digital Transformation", href: "/services/digital-transformation-consulting/" },
    ] },
  { key: "bpo", title: "Customer Support Outsourcing", icon: "headset", href: "/services/bpo/", blurb: "Trained teams for customer service, chat, email, technical support and data.",
    items: [
      { label: "Customer Service", href: "/services/customer-service-outsourcing/" },
      { label: "Chat Support", href: "/services/chat-support/" },
      { label: "Email Support", href: "/services/email-support/" },
      { label: "Technical Support", href: "/services/technical-support/" },
      { label: "Telemarketing", href: "/services/telemarketing/" },
      { label: "Data Entry", href: "/services/data-entry/" },
    ] },
  { key: "talent", title: "Hire Talent", icon: "users", href: "/services/staff-augmentation/", blurb: "SAP consultants and engineers on contract, permanent or in bulk.",
    items: [
      { label: "Staff Augmentation", href: "/services/staff-augmentation/" },
      { label: "Contract Staffing", href: "/services/contract-staffing/" },
      { label: "Permanent Staffing", href: "/services/permanent-staffing/" },
      { label: "Bulk Hiring", href: "/services/bulk-hiring/" },
    ] },
];

/** Testimonials as published on saisatwik.com (quote → company), with typos fixed. */
export const TESTIMONIALS = [
  { who: "CITIXSYS", topic: "SAP HANA support", short: "They swiftly identified and addressed the problems, providing invaluable support throughout the process.",
    quote: "When I encountered issues with my SAP HANA implementation, I was in desperate need of a quick resolution. SaiSatwik Technologies came to the rescue! Their team responded promptly, showing great professionalism and courtesy. They swiftly identified and addressed the problems, providing invaluable support throughout the process." },
  { who: "Hewa Holdings", topic: "SAP consulting", short: "Their team’s relevant experience and expertise have brought immense value to our organization.",
    quote: "SaiSatwik Technologies has been an incredible discovery for our SAP consulting and support needs. Their team’s relevant experience and expertise have brought immense value to our organization. The dedication and quality of their work have surpassed our expectations." },
  { who: "Tech Mahindra", topic: "Digital delivery", short: "Our business has experienced exponential growth and a surge in market interest.",
    quote: "Thanks to SaiSatwik Technologies, our business has experienced exponential growth and a surge in market interest. The changes they have implemented have allowed us to provide relevant, targeted, and valuable information, resulting in increased engagement and satisfaction." },
  { who: "JK Cement", topic: "Recruitment", short: "With their assistance, we were able to recruit top-notch talent.",
    quote: "We are extremely grateful to SaiSatwik Technologies for their invaluable support in our recruitment process. With their assistance, we were able to recruit top-notch talent for our financial and wealth management solutions. SaiSatwik’s expertise and efficient approach greatly contributed to our success." },
  { who: "Raiply", topic: "IT solutions", short: "They delivered our IT solutions within the agreed-upon timeframe.",
    quote: "Initially, we had reservations about choosing a younger company, but after seeing the impressive team at SaiSatwik Technologies, we decided to proceed. The services they provided exceeded our expectations, and they delivered our IT solutions within the agreed-upon timeframe." },
  { who: "Liberty", topic: "Staffing", short: "Their swift response and delivery of outstanding candidates have truly impressed us.",
    quote: "Working with SaiSatwik Technologies for our staffing requirements has been a fantastic experience. Their swift response and delivery of outstanding candidates have truly impressed us. They are attentive to our needs and provide us with exceptional talent that aligns perfectly with our requirements." },
];

/** Credit line for app case studies built with Nirman Digital. Final wording is pending the owner's decision. */
export const WORK_CREDIT = "App case studies delivered with Nirman Digital";

export type AppCase = { key: string; name: string; kind: string; place: string; stack: string; bg: string; dark: boolean; summary: string; features: string[]; screens: { src: string; label: string }[] };
export const APP_CASES: AppCase[] = [
  { key: "ayurveda", name: "Maharishi Ayurveda", kind: "Wellness shopping app", place: "India", stack: "React Native · Expo · iOS & Android", bg: "#2b1d12", dark: true,
    summary: "Shop by how you want to feel, book an online Vaidya consultation and follow a daily wellness routine, all in one app.",
    features: ["Shop by concern", "₹499 Vaidya video consults", "Daily routines & streaks"],
    screens: [
      { src: "/screens/app-ayurveda-1.webp", label: "Home" }, { src: "/screens/app-ayurveda-2.webp", label: "Product" },
      { src: "/screens/app-ayurveda-3.webp", label: "Consult" }, { src: "/screens/app-ayurveda-4.webp", label: "My Wellness" },
    ] },
  { key: "events", name: "Event Intelligence India", kind: "Enterprise events app", place: "India", stack: "React Native · Expo · offline-first", bg: "#0d1633", dark: true,
    summary: "Find SAP, ERP and AI events by city and interest, register in a tap and carry the event day offline: agenda, map and checklist.",
    features: ["Smart event search", "Works without signal", "Agenda, speakers, exhibitors"],
    screens: [
      { src: "/screens/app-events-dark-1.webp", label: "Home" }, { src: "/screens/app-events-dark-2.webp", label: "Explore" },
      { src: "/screens/app-events-dark-3.webp", label: "Event" }, { src: "/screens/app-events-dark-4.webp", label: "Event day" },
    ] },
];

export const MAVRO = {
  url: "https://mavro.tech/",
  tagline: "The Super ERP for Indian businesses",
  body: "Our own ERP: core finance, sales, buying, stock, production and people, plus vendor and channel portals, on one platform with one set of business data.",
  points: ["Live in 25–30 days", "GST e-invoicing & India payroll built in", "Works alongside SAP, Oracle and Tally"],
  tabs: [
    { key: "leadership", label: "Leadership", src: "/screens/mavro-leadership.webp", caption: "The whole business on one screen: order book, revenue, delivery and cash." },
    { key: "sales", label: "Sales", src: "/screens/mavro-sales.webp", caption: "Every document on an order, from quotation to payment, in one flow." },
    { key: "production", label: "Production", src: "/screens/mavro-production.webp", caption: "Work orders, BOMs and shop-floor progress, live." },
    { key: "stores", label: "Stores", src: "/screens/mavro-stores.webp", caption: "Batch, lot and serial stock across warehouses." },
    { key: "finance", label: "Finance", src: "/screens/mavro-finance.webp", caption: "Receivables, payables and cash, matched to the bank." },
  ],
  modules: ["Accounting", "Order to Cash", "CRM", "Procure to Pay", "Inventory", "Gate Entry", "Production", "Quality & Vendor Audit", "HRMS & Payroll", "Asset Management", "Travel & Expense", "Project Management", "Vendor Portal", "Dealer Portal", "Data Analytics", "Warehouse Management"],
  erps: ["SAP S/4HANA · ECC", "Oracle EBS · Fusion", "TallyPrime · ERP 9", "Any legacy ERP"],
};

export type Industry = { slug: string; name: string; line: string; icon: string; img?: string; sap?: boolean; tint: string };
/** Industries with their own page link to it; the rest go to the overview. */
export const industryHref = (i: { slug: string; sap?: boolean }) => (i.sap ? `/industries/${i.slug}/` : "/industries/");

export const INDUSTRIES: Industry[] = [
  { slug: "construction", name: "Construction", line: "Project controls, subcontractor billing, equipment.", icon: "crane", img: "/industries/construction.webp", sap: true, tint: "#f59e0b" },
  { slug: "oil-and-gas", name: "Oil & Gas", line: "Capex portfolios, turnarounds, joint ventures.", icon: "oil", img: "/industries/oil-and-gas.webp", sap: true, tint: "#0ea5e9" },
  { slug: "public-sector", name: "Public Sector", line: "Programme governance and budget control.", icon: "gov", img: "/industries/public-sector.webp", sap: true, tint: "#6366f1" },
  { slug: "utilities", name: "Utilities", line: "Asset-intensive capital works and maintenance.", icon: "bolt", img: "/industries/utilities.webp", sap: true, tint: "#10b981" },
  { slug: "manufacturing", name: "Manufacturing", line: "Plants, BOMs, quality and supply chain.", icon: "factory", img: "/industries/manufacturing-line.webp", sap: true, tint: "#ef4444" },
  { slug: "logistics", name: "Logistics & Transport", line: "Fleet, warehousing and delivery visibility.", icon: "truck", img: "/industries/logistics.webp", tint: "#f97316" },
  { slug: "bfsi", name: "Banking & Finance", line: "Secure, compliant core and customer apps.", icon: "bank", img: "/industries/bfsi.webp", tint: "#2563eb" },
  { slug: "fintech", name: "Fintech", line: "Payments, lending and wallets that scale.", icon: "coin", img: "/industries/fintech.webp", tint: "#8b5cf6" },
  { slug: "healthcare", name: "Healthcare", line: "Clinics, pharma and patient apps.", icon: "heart", img: "/industries/healthcare.webp", tint: "#ec4899" },
  { slug: "retail", name: "Retail & E-commerce", line: "Stores, marketplaces and loyalty.", icon: "cart", img: "/industries/retail.webp", tint: "#14b8a6" },
  { slug: "travel", name: "Travel & Tourism", line: "Booking engines and guest experiences.", icon: "plane", img: "/industries/travel.webp", tint: "#06b6d4" },
];
