/** Section 12 · Insights: real posts on the current site (moving to /blog/<slug>/). Read time = words / 200. */
export type Post = { slug: string; title: string; excerpt: string; date: string; cat: "SAP" | "App Development"; mins: number; motif: string };
export const POSTS: Post[] = [
  { slug: "project-controls-for-gulf-giga-projects", title: "Project Controls for Gulf Giga-Projects: What Actually Works", excerpt: "How giga-projects in Saudi Arabia, the UAE and Qatar control cost and schedule: the six project controls functions, tools, earned value and common failure points.", date: "2026-11-10", cat: "SAP", mins: 4, motif: "scurve" },
  { slug: "mobile-app-development-saudi-arabia", title: "Mobile App Development in Saudi Arabia: PDPL to Launch", excerpt: "PDPL rules for health and personal data, Nafath sign-in, mada payments, in-Kingdom hosting and Arabic-first design.", date: "2026-11-10", cat: "App Development", mins: 5, motif: "phone" },
  { slug: "sap-eppm-partner-bahrain", title: "SAP EPPM Partner in Bahrain: What Manama Enterprises Should Know", excerpt: "Economic Vision 2030 projects, lean phased rollouts, module choices, timelines and questions to ask in Manama.", date: "2026-11-09", cat: "SAP", mins: 4, motif: "bahrain" },
  { slug: "sap-ps-in-s4hana-key-differences", title: "SAP PS in S/4HANA: Key Differences from ECC Explained", excerpt: "The Universal Journal, cost elements as G/L accounts, planning, revenue recognition, Fiori apps and migration steps.", date: "2026-10-23", cat: "SAP", mins: 5, motif: "ecc" },
  { slug: "earned-value-management-in-sap-ps", title: "Earned Value Management in SAP PS: Progress Analysis Guide", excerpt: "Planned value, earned value, actual cost, CPI and SPI, progress measurement methods, CNE1, CNE2 and CNE5.", date: "2026-10-21", cat: "SAP", mins: 5, motif: "evm" },
  { slug: "sap-eppm-implementation-roadmap", title: "SAP EPPM Implementation Roadmap: Phases, Timeline, and Plan", excerpt: "The five phases, a realistic timeline, the prerequisites that decide success, and the mistakes that blow the budget.", date: "2026-07-10", cat: "SAP", mins: 7, motif: "roadmap" },
];
export const BLOG_CATS = [
  { label: "SAP guides", href: "/blog/category/sap/" },
  { label: "App development", href: "/blog/category/app-development/" },
];
export function fmtDate(d: string) {
  return new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** Section 13 · FAQ. PeopleSoft is now sold only as a move to SAP. */
export const FAQS: { q: string; a: string; cat: "SAP" | "Services" | "Working with us"; href?: string; link?: string }[] = [
  { cat: "SAP", q: "How long does an ECC to S/4HANA migration take?", a: "Most mid-size migrations take 9 to 18 months from readiness check to go-live. The range depends on the approach (greenfield, brownfield or selective), the number of company codes and how much custom code and data you carry. We give you a firm plan after a two to three week readiness check.", href: "/services/sap/s4hana-migration/", link: "ECC → S/4HANA migration" },
  { cat: "SAP", q: "Can you set up ZATCA Phase 2 e-invoicing on SAP?", a: "Yes. We configure SAP Document and Reporting Compliance for ZATCA clearance and reporting, including cryptographic stamps, QR codes and a workflow for rejected invoices. Billing systems outside SAP can be connected to the same flow.", href: "/services/sap/drc/", link: "SAP DRC" },
  { cat: "SAP", q: "We run PeopleSoft. Can you move us to SAP?", a: "Yes. We map your PeopleSoft HR and finance processes to SAP SuccessFactors and S/4HANA, migrate the history you need and run both systems side by side until cut-over. We no longer take on new PeopleSoft support work.", href: "/services/sap/peoplesoft-migration/", link: "PeopleSoft → SAP migration" },
  { cat: "SAP", q: "Do you support SAP after go-live?", a: "Yes. After hypercare we offer application management with agreed response times, covering incidents, small enhancements, release upgrades and a quarterly improvement plan.", href: "/services/sap/support-ams/", link: "SAP support & AMS" },
  { cat: "Services", q: "Do you only work on SAP?", a: "No. We also build web and mobile apps, implement Dynamics 365 Business Central and Salesforce, run cloud migrations, provide consulting, staff customer support desks and hire talent for clients.", href: "/services/", link: "All services" },
  { cat: "Services", q: "What is MAVRO, and does it replace SAP?", a: "MAVRO is our own ERP for Indian businesses, typically live in 25 to 30 days. It can run on its own or alongside SAP, Oracle or Tally, reading from them so teams get one app for daily work.", href: "https://mavro.tech/", link: "mavro.tech" },
  { cat: "Services", q: "Can we hire SAP consultants on contract?", a: "Yes. We place SAP and software consultants on contract, permanent or bulk hiring terms, either inside your team or as part of a project we deliver.", href: "/services/staff-augmentation/", link: "Hire consultants" },
  { cat: "Working with us", q: "Which countries do you work in?", a: "Saudi Arabia, the UAE and Qatar in the Gulf, and across India from our office in Greater Noida. Oman, Kuwait and Bahrain are next. Teams combine on-site consultants with delivery from India.", href: "/locations/", link: "Locations" },
  { cat: "Working with us", q: "How does an engagement start?", a: "With a free consultation call. For SAP work this usually becomes a short readiness check or discovery, followed by a proposal with scope, team, timeline and either a fixed price or time-and-materials terms.", href: "/contact/", link: "Book a consultation" },
];

/** Section 14 · Contact and footer. */
export const CONTACT = {
  email: "contact@saisatwik.com",
  phone: "+91 92114 29011",
  tel: "+919211429011",
  address: ["Galaxy Blue Sapphire Plaza, 1105", "Greater Noida West Link Rd, Sector 4", "Greater Noida, Uttar Pradesh 201009"],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/saisatwik-technologies/" },
    { label: "Facebook", href: "https://www.facebook.com/share/15mBpGYUsW/" },
    { label: "Instagram", href: "https://www.instagram.com/saisatwiktechnologies_?igsh=MWhiMWFhMG42N3Rrbg==" },
  ],
};

type L = { label: string; href: string; ext?: boolean };
export const FOOTER: { title: string; links: L[] }[] = [
  { title: "SAP", links: [
    { label: "SAP S/4HANA", href: "/services/sap/s4hana/" }, { label: "ECC → S/4HANA migration", href: "/services/sap/s4hana-migration/" },
    { label: "SAP EPPM", href: "/services/sap/eppm/" }, { label: "SAP PS", href: "/services/sap/ps/" },
    { label: "SAP DRC (ZATCA)", href: "/services/sap/drc/" }, { label: "SAP SuccessFactors", href: "/services/sap/successfactors/" },
    { label: "SAP support & AMS", href: "/services/sap/support-ams/" }, { label: "All SAP services", href: "/services/sap/" },
  ] },
  { title: "Services", links: [
    { label: "Software development", href: "/services/software-development/" }, { label: "Mobile apps", href: "/services/mobile-app-development/" },
    { label: "Business applications", href: "/services/business-applications/" }, { label: "Cloud", href: "/services/cloud-implementation/" },
    { label: "Consulting", href: "/services/consulting/" }, { label: "Customer support outsourcing", href: "/services/bpo/" },
    { label: "Hire talent", href: "/services/staff-augmentation/" }, { label: "All services", href: "/services/" },
  ] },
  { title: "Company", links: [
    { label: "About us", href: "/about/" }, { label: "Industries", href: "/industries/" }, { label: "Locations", href: "/locations/" },
    { label: "Insights", href: "/blog/" }, { label: "Careers", href: "https://jobs.spanbix.com/", ext: true },
    { label: "MAVRO ERP", href: "https://mavro.tech/", ext: true }, { label: "Contact", href: "/contact/" },
  ] },
];
export const LEGAL: L[] = [
  { label: "Privacy policy", href: "/privacy-policy/" },
  { label: "MAVRO app privacy", href: "/privacy-policy-mavro/" },
  { label: "MAVRO account deletion", href: "/mavro-delete/" },
];

/** Header mega menu, from the URL plan. */
export const MEGA = {
  sap: [
    { title: "SAP solutions", links: [
      { label: "SAP S/4HANA", href: "/services/sap/s4hana/", d: "One digital core" },
      { label: "SAP EPPM", href: "/services/sap/eppm/", d: "Portfolio & project management" },
      { label: "SAP PS", href: "/services/sap/ps/", d: "Project System" },
      { label: "SAP DRC", href: "/services/sap/drc/", d: "ZATCA e-invoicing & tax" },
      { label: "SAP FICO", href: "/services/sap/fico/", d: "Finance & controlling" },
      { label: "SAP MM & SD", href: "/services/sap/mm-sd/", d: "Supply chain & sales" },
      { label: "SAP SuccessFactors", href: "/services/sap/successfactors/", d: "HR & payroll" },
      { label: "SAP BTP", href: "/services/sap/btp/", d: "Integration & extensions" },
      { label: "SAP Analytics Cloud", href: "/services/sap/analytics-cloud/", d: "Planning & reporting" },
      { label: "SAP Business One", href: "/services/sap/b1/", d: "For growing companies" },
    ] },
    { title: "SAP services", links: [
      { label: "ECC → S/4HANA migration", href: "/services/sap/s4hana-migration/" },
      { label: "SAP implementation", href: "/services/sap/implementation/" },
      { label: "RISE / GROW with SAP", href: "/services/sap/rise-grow-with-sap/" },
      { label: "PeopleSoft → SAP migration", href: "/services/sap/peoplesoft-migration/" },
      { label: "SAP extensions & custom apps", href: "/services/sap/extensions-app-development/" },
      { label: "SAP support & AMS", href: "/services/sap/support-ams/" },
      { label: "Hire SAP consultants", href: "/services/staff-augmentation/" },
    ] },
    { title: "By industry", links: [
      { label: "Construction", href: "/industries/construction/" }, { label: "Oil & Gas", href: "/industries/oil-and-gas/" },
      { label: "Public sector", href: "/industries/public-sector/" }, { label: "Utilities", href: "/industries/utilities/" },
      { label: "Manufacturing", href: "/industries/manufacturing/" },
    ] },
    { title: "More", links: [
      { label: "Locations we serve", href: "/locations/" }, { label: "SAP guides & tutorials", href: "/blog/category/sap/" },
    ] },
  ],
  services: [
    { title: "Software development", href: "/services/software-development/", links: [
      { label: "Custom software", href: "/services/custom-software-development/" }, { label: "Web applications", href: "/services/web-application-development/" },
      { label: "Mobile apps", href: "/services/mobile-app-development/" }, { label: "Enterprise software", href: "/services/enterprise-software-development/" },
      { label: "E-commerce", href: "/services/ecommerce-development/" }, { label: "BI & dashboards", href: "/services/bi-development/" },
    ] },
    { title: "Business applications", href: "/services/business-applications/", links: [
      { label: "Dynamics 365 Business Central", href: "/services/business-central/" }, { label: "Salesforce", href: "/services/salesforce/" },
    ] },
    { title: "Cloud", href: "/services/cloud-implementation/", links: [
      { label: "Implementation & migration", href: "/services/cloud-implementation/" }, { label: "Cloud application upgrade", href: "/services/cloud-application-upgrade/" },
    ] },
    { title: "Consulting", href: "/services/consulting/", links: [
      { label: "Business consulting", href: "/services/business-consulting/" }, { label: "Digital transformation", href: "/services/digital-transformation-consulting/" },
      { label: "Process consulting", href: "/services/process-consulting/" }, { label: "Technology consulting", href: "/services/technology-consulting/" },
    ] },
    { title: "Customer support outsourcing", href: "/services/bpo/", links: [
      { label: "Customer service", href: "/services/customer-service-outsourcing/" }, { label: "Technical support", href: "/services/technical-support/" },
      { label: "Chat & email support", href: "/services/chat-support/" }, { label: "Data entry", href: "/services/data-entry/" },
      { label: "Telemarketing", href: "/services/telemarketing/" },
    ] },
    { title: "Hire talent", href: "/services/staff-augmentation/", links: [
      { label: "Staff augmentation", href: "/services/staff-augmentation/" }, { label: "Contract staffing", href: "/services/contract-staffing/" },
      { label: "Permanent staffing", href: "/services/permanent-staffing/" }, { label: "Bulk hiring", href: "/services/bulk-hiring/" },
    ] },
  ],
};
