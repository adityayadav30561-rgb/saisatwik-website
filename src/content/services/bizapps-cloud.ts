import type { ServicePage } from "./types";

const bizApproach: ServicePage["approach"] = {
  h2: ["Live in weeks,", "not years."],
  intro: "We start from the standard product and configure before we customise, so you get value early and upgrades stay easy.",
  steps: [
    { t: "Fit-gap workshops", d: "Your processes walked through the standard product; gaps listed with options and cost.", w: "1–3 weeks" },
    { t: "Configure and migrate", d: "Setup, data migration from your current system, integrations and reports.", w: "4–10 weeks" },
    { t: "Test and train", d: "End-to-end testing with your team and role-based training.", w: "2–3 weeks" },
    { t: "Go live", d: "Cutover, opening balances and hypercare with daily check-ins.", w: "2–4 weeks" },
    { t: "Support", d: "Ongoing help desk, updates and improvements.", w: "Ongoing" },
  ],
};
const cloudApproach: ServicePage["approach"] = {
  h2: ["Planned in waves,", "moved without surprises."],
  intro: "Every workload is assessed, grouped into waves and rehearsed before it moves.",
  steps: [
    { t: "Assess", d: "Inventory of applications, dependencies, licences and costs; a recommended path per workload.", w: "2–4 weeks" },
    { t: "Landing zone", d: "Accounts, networking, identity, security and monitoring set up to a standard.", w: "2–4 weeks" },
    { t: "Migrate in waves", d: "Workloads moved in groups with rehearsals, testing and a rollback plan.", w: "Per wave" },
    { t: "Optimise", d: "Right-sizing, reserved capacity and automation to cut run costs.", w: "Ongoing" },
    { t: "Operate", d: "Monitoring, patching, backups and incident response under an SLA.", w: "Optional" },
  ],
};

export const BIZAPPS: ServicePage[] = [
  {
    slug: "business-applications", family: "bizapps", name: "Business Applications", icon: "layers",
    line: "Business Central and Salesforce, implemented and customised.",
    seo: { title: "Business Central & Salesforce Implementation Partner | SaiSatwik", description: "Implementation, customisation and support for Microsoft Dynamics 365 Business Central and Salesforce, for growing companies in the GCC and India." },
    hero: {
      eyebrow: "Business applications", h1: ["ERP and CRM", "sized for growing companies."],
      sub: "For companies that have outgrown accounting software but do not need a full SAP landscape, we implement Dynamics 365 Business Central for finance and operations and Salesforce for sales and service.",
      cta: "Talk to a consultant", screen: "bc-role-center",
      facts: [{ v: "Business Central", l: "Finance, inventory, purchasing" }, { v: "Salesforce", l: "Sales, service, marketing" }, { v: "Connected", l: "Quote to cash across both" }],
    },
    problems: {
      h2: ["Signs you have", "outgrown your tools."], intro: "Growth exposes the limits of entry-level accounting and spreadsheets first.",
      items: [
        { p: "Month-end takes two weeks and needs manual journals.", o: "Close in days with integrated sales, purchasing and inventory." },
        { p: "Sales pipeline lives in salespeople's heads and inboxes.", o: "A shared pipeline with forecasts managers can trust." },
        { p: "Each new branch or company adds another spreadsheet.", o: "Multi-company, multi-currency setup with consolidated reports." },
      ],
    },
    scope: {
      h2: ["What we", "implement."], intro: "Two platforms, one team that knows how they fit together.",
      groups: [
        { t: "Business Central", items: ["Finance and multi-company", "Sales, purchasing and inventory", "VAT and e-invoicing"] },
        { t: "Salesforce", items: ["Sales Cloud pipeline and forecasting", "Service Cloud cases", "Reports and dashboards"] },
        { t: "Integration", items: ["Salesforce to Business Central quote-to-cash", "E-commerce and POS", "Banks and payment gateways"] },
        { t: "Support", items: ["Help desk", "Updates and new features", "Admin training"] },
      ],
    },
    approach: bizApproach,
    stack: ["Dynamics 365 Business Central", "AL extensions", "Power Automate", "Power BI", "Salesforce Sales Cloud", "Service Cloud", "Apex", "Lightning Web Components"],
    industries: ["retail", "logistics", "manufacturing", "healthcare"],
    faqs: [
      { q: "Business Central or SAP Business One?", a: "Both fit growing companies. Business Central suits organisations already on Microsoft 365 and wanting cloud-first ERP; Business One suits companies in the SAP ecosystem. We implement both and will recommend one honestly." },
      { q: "Can Salesforce and Business Central work together?", a: "Yes. Customers, quotes, orders and invoices can flow between them, so sales and finance work from the same data." },
      { q: "Do you migrate data from our old system?", a: "Yes: customers, vendors, items, open documents and opening balances, with reconciliation reports." },
    ],
    related: ["business-central", "salesforce", "sap:b1", "bi-development"],
  },
  {
    slug: "business-central", family: "bizapps", name: "Business Central", icon: "layers",
    line: "Microsoft Dynamics 365 Business Central implementation and support.",
    seo: { title: "Dynamics 365 Business Central Implementation | SaiSatwik", description: "Microsoft Dynamics 365 Business Central implementation, migration, customisation and support: finance, inventory, purchasing, VAT and ZATCA e-invoicing for GCC and Indian companies." },
    hero: {
      eyebrow: "Dynamics 365 Business Central", h1: ["Finance and operations", "in one cloud ERP."],
      sub: "We implement Business Central for distributors, retailers, service companies and light manufacturers: finance, sales, purchasing and inventory, with the local tax and e-invoicing setup done properly.",
      cta: "Talk to a consultant", screen: "bc-role-center",
      facts: [{ v: "Cloud ERP", l: "Runs in Microsoft's cloud" }, { v: "Microsoft 365", l: "Works with Outlook, Excel, Teams" }, { v: "Local compliance", l: "VAT, ZATCA e-invoicing, GST" }],
    },
    problems: {
      h2: ["Moving from", "entry-level accounting."], intro: "Business Central is often the next step after Tally, QuickBooks or spreadsheets.",
      items: [
        { p: "Stock, sales and accounts live in separate tools.", o: "Inventory, orders and the ledger updated in the same transaction." },
        { p: "Reports are built by exporting to Excel.", o: "Live reports and Excel integration from the same data." },
        { p: "E-invoicing rules keep changing.", o: "E-invoicing set up with a supported extension and tested end to end." },
      ],
    },
    scope: {
      h2: ["Implementation", "scope."], intro: "A standard scope we tailor in fit-gap workshops.",
      groups: [
        { t: "Finance", items: ["Chart of accounts and dimensions", "Bank reconciliation", "Fixed assets and budgets"] },
        { t: "Trade", items: ["Sales and purchase orders", "Inventory and warehouses", "Pricing and discounts"] },
        { t: "Compliance", items: ["VAT setup", "ZATCA e-invoicing extensions", "Audit trails"] },
        { t: "Extensions", items: ["AL extensions for your processes", "Power Automate workflows", "Power BI reports"] },
      ],
    },
    approach: bizApproach,
    stack: ["Business Central online", "AL", "Power Automate", "Power BI", "Microsoft 365", "Azure"],
    industries: ["retail", "logistics", "manufacturing"],
    faqs: [
      { q: "How long does a Business Central implementation take?", a: "A standard implementation for a single company typically takes 8 to 16 weeks, depending on integrations and data migration." },
      { q: "Is Business Central compliant with ZATCA e-invoicing?", a: "Compliance comes through localisation and e-invoicing extensions. We help select a supported extension and configure and test it with you." },
      { q: "Can we customise it?", a: "Yes, with AL extensions that survive Microsoft's updates, rather than changes to the base code." },
    ],
    related: ["salesforce", "business-applications", "ecommerce-development", "bi-development"],
  },
  {
    slug: "salesforce", family: "bizapps", name: "Salesforce", icon: "users",
    line: "Salesforce Sales and Service Cloud, configured and integrated.",
    seo: { title: "Salesforce Implementation & Consulting Services | SaiSatwik", description: "Salesforce implementation and customisation: Sales Cloud pipelines and forecasting, Service Cloud cases, integrations with ERP, and ongoing admin support." },
    hero: {
      eyebrow: "Salesforce", h1: ["A pipeline", "your managers can trust."],
      sub: "We implement Salesforce so that every lead, opportunity and case is tracked the same way, forecasts are based on real stages, and sales and service connect to finance.",
      cta: "Talk to a consultant", screen: "sf-opportunity",
      facts: [{ v: "Sales Cloud", l: "Leads, opportunities, forecasts" }, { v: "Service Cloud", l: "Cases, SLAs, knowledge" }, { v: "ERP-integrated", l: "Quotes, orders and invoices" }],
    },
    problems: {
      h2: ["CRM that", "gets used."], intro: "Most CRM projects fail on adoption, not technology.",
      items: [
        { p: "Salespeople see CRM as admin work.", o: "Simple screens, mobile access and automation that saves them time." },
        { p: "Forecasts are opinions.", o: "Stages with exit criteria, so the forecast reflects evidence." },
        { p: "Customer data is duplicated across CRM and ERP.", o: "Accounts, products and orders synced in one direction of truth." },
      ],
    },
    scope: {
      h2: ["What we", "set up."], intro: "Configuration first, code only where it pays.",
      groups: [
        { t: "Sales", items: ["Lead and opportunity process", "Quotes and approvals", "Forecasting and dashboards"] },
        { t: "Service", items: ["Case management and SLAs", "Email and web-to-case", "Knowledge base"] },
        { t: "Platform", items: ["Flows and automation", "Lightning Web Components", "Data migration and deduplication"] },
        { t: "Integration", items: ["ERP: SAP, Business Central", "Email and calendar", "Telephony and WhatsApp"] },
      ],
    },
    approach: bizApproach,
    stack: ["Sales Cloud", "Service Cloud", "Flow", "Apex", "Lightning Web Components", "MuleSoft", "Salesforce Mobile"],
    industries: ["bfsi", "fintech", "healthcare", "travel"],
    faqs: [
      { q: "Do you need to customise Salesforce heavily?", a: "Rarely. Most needs are met with configuration and Flow. We write Apex or components only where configuration cannot do the job." },
      { q: "Can Salesforce connect to SAP?", a: "Yes, through APIs or middleware such as SAP Integration Suite or MuleSoft, for accounts, products, prices, orders and invoices." },
      { q: "Do you offer ongoing admin support?", a: "Yes: user changes, reports, small enhancements and release updates under a monthly plan." },
    ],
    related: ["business-central", "business-applications", "customer-service-outsourcing", "sap:btp"],
  },
];

export const CLOUD: ServicePage[] = [
  {
    slug: "cloud-implementation", family: "cloud", name: "Cloud Implementation & Migration", icon: "cloud",
    line: "Landing zones and migrations to AWS, Azure and Google Cloud.",
    seo: { title: "Cloud Migration & Implementation Services: AWS, Azure | SaiSatwik", description: "Cloud implementation and migration services: assessments, secure landing zones, application and database migration in waves, cost optimisation and managed operations on AWS, Azure and Google Cloud." },
    hero: {
      eyebrow: "Cloud implementation & migration", h1: ["Move to the cloud", "with a plan, not a leap."],
      sub: "We assess your applications, build a secure foundation, and move workloads in rehearsed waves, then keep costs and security under control once you are there.",
      cta: "Plan your migration", screen: "cloud-arch",
      facts: [{ v: "AWS, Azure, GCP", l: "Including GCC regions" }, { v: "Landing zones", l: "Security and identity first" }, { v: "Wave-based", l: "Rehearsed, with rollback plans" }],
    },
    problems: {
      h2: ["What goes wrong", "without a plan."], intro: "Lift-and-shift without design usually costs more and secures less.",
      items: [
        { p: "Servers are reaching end of life and the data centre lease is ending.", o: "A dated migration plan that lands before the deadline." },
        { p: "Cloud bills grew faster than expected.", o: "Right-sized resources, reservations and budgets per workload." },
        { p: "Security and data residency are unclear.", o: "A landing zone with identity, network controls and in-region hosting." },
      ],
    },
    scope: {
      h2: ["End to", "end."], intro: "From the first inventory to steady operations.",
      groups: [
        { t: "Assessment", items: ["Application and dependency inventory", "Total cost comparison", "Migration path per workload"] },
        { t: "Foundation", items: ["Landing zone and networking", "Identity and access", "Logging, monitoring and backup"] },
        { t: "Migration", items: ["Servers and databases", "Containers and modernisation", "SAP workloads on hyperscalers"] },
        { t: "Operations", items: ["Cost optimisation", "Patching and security", "24/7 monitoring options"] },
      ],
    },
    approach: cloudApproach,
    stack: ["AWS", "Microsoft Azure", "Google Cloud", "Terraform", "Kubernetes", "Docker", "Entra ID", "GitHub Actions"],
    industries: ["public-sector", "bfsi", "healthcare", "retail"],
    faqs: [
      { q: "Can our data stay in the region?", a: "Yes. AWS, Azure and Google Cloud all have regions in the GCC, and India has several. We design the landing zone around your residency and classification rules." },
      { q: "Do you migrate SAP systems to the cloud?", a: "Yes. We move SAP workloads to hyperscalers and also support RISE with SAP. See our SAP services for details." },
      { q: "How do you avoid downtime?", a: "By rehearsing each migration, syncing data ahead of cutover and scheduling the final switch in an agreed window with a rollback plan." },
    ],
    related: ["cloud-application-upgrade", "sap:rise-grow-with-sap", "web-application-development", "technology-consulting"],
  },
  {
    slug: "cloud-application-upgrade", family: "cloud", name: "Cloud Application Upgrade", icon: "cloud",
    line: "Upgrade and modernise applications as they move to the cloud.",
    seo: { title: "Application Modernisation & Cloud Upgrade Services | SaiSatwik", description: "Upgrade legacy applications to supported runtimes and cloud-native services: framework and database upgrades, containerisation, regression testing and planned cutovers." },
    hero: {
      eyebrow: "Cloud application upgrade", h1: ["Off unsupported versions,", "onto modern cloud services."],
      sub: "We upgrade ageing applications, runtimes and databases, move them onto managed cloud services, and prove nothing broke with automated regression tests before each cutover.",
      cta: "Plan your upgrade", screen: "upgrade-plan",
      facts: [{ v: "Runtime upgrades", l: ".NET, Java, Node, PHP" }, { v: "Managed services", l: "Databases, containers, functions" }, { v: "Regression-tested", l: "Before every cutover" }],
    },
    problems: {
      h2: ["The risk of", "standing still."], intro: "Unsupported software is a security risk that grows every month.",
      items: [
        { p: "Applications run on versions that no longer get security patches.", o: "Supported runtimes and a patching routine." },
        { p: "Nobody wants to touch the old code in case it breaks.", o: "Automated tests that make change safe." },
        { p: "Servers are maintained by hand.", o: "Managed cloud services and infrastructure as code." },
      ],
    },
    scope: {
      h2: ["What we", "upgrade."], intro: "Application, data and platform.",
      groups: [
        { t: "Application", items: ["Framework and runtime upgrades", "Dependency clean-up", "Refactoring hotspots"] },
        { t: "Data", items: ["Database version upgrades", "Move to managed databases", "Data validation"] },
        { t: "Platform", items: ["Containerisation", "Serverless jobs", "CI/CD pipelines"] },
        { t: "Assurance", items: ["Regression test suites", "Performance tests", "Cutover and rollback plans"] },
      ],
    },
    approach: cloudApproach,
    stack: [".NET", "Java", "Node.js", "PHP", "SQL Server", "PostgreSQL", "Docker", "Kubernetes", "Azure", "AWS"],
    industries: ["bfsi", "logistics", "public-sector", "healthcare"],
    faqs: [
      { q: "Do we have to rewrite the application?", a: "Rarely. Most applications can be upgraded and moved with targeted changes. We recommend a rewrite only when the cost of keeping the old code is clearly higher." },
      { q: "How do you test an application nobody documented?", a: "We record how it behaves today, build automated tests around the critical journeys, then upgrade against those tests." },
      { q: "Can this be done in stages?", a: "Yes. Applications are grouped into waves, so risk and effort are spread out." },
    ],
    related: ["cloud-implementation", "enterprise-software-development", "technology-consulting"],
  },
];
