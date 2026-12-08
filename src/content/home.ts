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
