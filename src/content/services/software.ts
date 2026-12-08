import type { ServicePage } from "./types";

const approach: ServicePage["approach"] = {
  h2: ["Small releases,", "from week two."],
  intro: "You see working software early and often, so scope decisions are made on something real.",
  steps: [
    { t: "Discovery", d: "Users, workflows, integrations and the first release scope, written up as stories with acceptance criteria.", w: "1–3 weeks" },
    { t: "Design", d: "Clickable prototypes tested with real users; architecture and data model agreed.", w: "2–4 weeks" },
    { t: "Build in sprints", d: "Two-week sprints with a demo at the end of each. Automated tests and code review on every change.", w: "Ongoing" },
    { t: "Launch", d: "Staged rollout, monitoring, app store or production release, and handover documentation.", w: "1–2 weeks" },
    { t: "Run and improve", d: "Support, security updates and a backlog of improvements under a monthly retainer.", w: "Optional" },
  ],
};

const s = (p: Omit<ServicePage, "family" | "approach"> & { approach?: ServicePage["approach"] }): ServicePage => ({ family: "software", approach, ...p });

export const SOFTWARE: ServicePage[] = [
  s({
    slug: "software-development", name: "Software Development", icon: "code",
    line: "Custom, web and mobile products, from MVP to enterprise.",
    seo: { title: "Software Development Company in India & the GCC | SaiSatwik", description: "Custom software, web applications, mobile apps, e-commerce and BI dashboards, designed and built by SaiSatwik's engineering team for companies in India, Saudi Arabia, the UAE and Qatar." },
    hero: {
      eyebrow: "Software development", h1: ["Software built around", "how your business works."],
      sub: "We design, build and run web platforms, mobile apps and internal tools for companies whose needs off-the-shelf software does not meet, with weekly progress you can see and use.",
      cta: "Discuss your project", screen: "ops-portal",
      facts: [{ v: "Web, mobile, data", l: "One team across the stack" }, { v: "Two-week sprints", l: "A working demo every sprint" }, { v: "You own the code", l: "Full IP and repository access" }],
    },
    problems: {
      h2: ["Why teams come", "to us."], intro: "Most projects start because something important is held together by spreadsheets, email or a tool that no longer fits.",
      items: [
        { p: "Core work runs on spreadsheets and email, and nobody trusts the numbers.", o: "One application with the workflow, the rules and an audit trail." },
        { p: "Off-the-shelf tools force workarounds for the processes that make you different.", o: "Software shaped around your process, integrated with what you keep." },
        { p: "A previous vendor delivered late, or delivered code nobody can maintain.", o: "Small, visible releases, documented code and a repository you own." },
        { p: "Customers expect an app or portal, and competitors already have one.", o: "A product your customers use, measured and improved after launch." },
      ],
    },
    scope: {
      h2: ["What we", "build."], intro: "Six kinds of work, one engineering team and one way of delivering.",
      groups: [
        { t: "Custom software", items: ["Internal tools and workflow apps", "Customer and partner portals", "Replacing legacy and spreadsheet systems"] },
        { t: "Web applications", items: ["SaaS products and dashboards", "Progressive web apps", "Booking, ordering and scheduling systems"] },
        { t: "Mobile apps", items: ["iOS and Android with React Native", "Offline-first field apps", "App store release and updates"] },
        { t: "E-commerce", items: ["Custom storefronts and headless commerce", "Payments, Mada, Apple Pay and COD", "Order, stock and delivery integrations"] },
        { t: "Enterprise software", items: ["Integrations with SAP, Business Central and Salesforce", "Role-based access and audit trails", "High-availability architecture"] },
        { t: "BI and dashboards", items: ["Power BI and custom dashboards", "Data pipelines and warehouses", "KPI design with business owners"] },
      ],
    },
    stack: ["React", "Next.js", "React Native", "Expo", "Node.js", ".NET", "Python", "PostgreSQL", "SQL Server", "AWS", "Azure", "Power BI"],
    industries: ["logistics", "healthcare", "retail", "bfsi", "construction", "travel"],
    faqs: [
      { q: "How much does custom software cost?", a: "It depends on scope. We usually start with a short paid discovery that produces a prioritised backlog, a clickable prototype and a fixed estimate for the first release, so you can decide with real numbers." },
      { q: "Fixed price or time and materials?", a: "Both. Fixed price works for a well-defined first release; a monthly team works better for products that will keep evolving. Many clients do discovery fixed-price, then move to a monthly team." },
      { q: "Who owns the code?", a: "You do. Code lives in your repository from day one, and intellectual property transfers to you under the contract." },
      { q: "Can you take over an existing application?", a: "Yes. We start with a code and infrastructure review, fix the riskiest issues first, then continue development or support." },
    ],
    related: ["custom-software-development", "web-application-development", "mobile-app-development", "bi-development"],
  }),
  s({
    slug: "custom-software-development", name: "Custom Software", icon: "code",
    line: "Internal tools, portals and systems built for your process.",
    seo: { title: "Custom Software Development Services | SaiSatwik", description: "Custom software for operations, finance, HR and customers: workflow apps, portals and system replacements, built with modern web technology and integrated with your ERP." },
    hero: {
      eyebrow: "Custom software development", h1: ["Replace the spreadsheet", "with a system people use."],
      sub: "We build the internal tools and portals that standard software never quite fits: approvals, field operations, scheduling, quoting, compliance. Integrated with your ERP, used daily.",
      cta: "Discuss your project", screen: "ops-portal",
      facts: [{ v: "Workflow first", l: "Designed with the people who use it" }, { v: "ERP-connected", l: "SAP, Business Central, Salesforce" }, { v: "Audit-ready", l: "Roles, approvals and history" }],
    },
    problems: {
      h2: ["The cost of", "working around it."], intro: "Workarounds feel cheap until you count the hours, the errors and the decisions made on stale data.",
      items: [
        { p: "Approvals and requests travel by email and get lost.", o: "Requests with owners, deadlines and an approval trail." },
        { p: "Every team keeps its own spreadsheet, and month-end is reconciliation.", o: "One system of record, with reports that agree." },
        { p: "The ERP cannot be customised further without risk.", o: "Side-by-side apps that extend the ERP without touching its core." },
      ],
    },
    scope: {
      h2: ["Typical", "systems."], intro: "Examples of custom software we design and build.",
      groups: [
        { t: "Operations", items: ["Field service and dispatch", "Inspections and checklists", "Asset and maintenance logs"] },
        { t: "Commercial", items: ["Quoting and pricing tools", "Customer and dealer portals", "Contract and renewal tracking"] },
        { t: "Back office", items: ["Approval workflows", "Document and compliance registers", "HR requests and onboarding"] },
        { t: "Integration", items: ["ERP and CRM connectors", "Single sign-on", "Data sync and reporting feeds"] },
      ],
    },
    stack: ["React", "Next.js", "Node.js", ".NET", "PostgreSQL", "SQL Server", "Azure", "AWS", "SAP BTP", "REST and OData APIs"],
    industries: ["construction", "logistics", "manufacturing", "healthcare"],
    faqs: [
      { q: "How long does a first release take?", a: "Most internal tools reach a first usable release in 8 to 14 weeks, depending on integrations. We agree the scope of that first release during discovery." },
      { q: "Will it work with our ERP?", a: "Yes. We regularly integrate with SAP S/4HANA and ECC, Business Central and Salesforce through their standard APIs." },
      { q: "Can users work on mobile?", a: "Yes. Web apps are built responsive by default, and offline-capable mobile apps are available where field teams need them." },
    ],
    related: ["web-application-development", "enterprise-software-development", "mobile-app-development", "sap:extensions-app-development"],
  }),
  s({
    slug: "web-application-development", name: "Web Applications", icon: "code",
    line: "SaaS products, portals and dashboards that scale.",
    seo: { title: "Web Application Development Company | SaiSatwik", description: "Web application development with React, Next.js and Node.js: SaaS products, customer portals, booking systems and dashboards, built for performance, security and scale." },
    hero: {
      eyebrow: "Web application development", h1: ["Fast, secure web apps,", "built to grow."],
      sub: "From a first SaaS release to a portal used by thousands of customers, we build web applications with modern frameworks, automated testing and the monitoring you need in production.",
      cta: "Discuss your project", screen: "ops-portal",
      facts: [{ v: "React & Next.js", l: "Modern, fast front ends" }, { v: "Cloud-native", l: "AWS or Azure, autoscaling" }, { v: "Tested", l: "Automated tests on every change" }],
    },
    problems: {
      h2: ["What good", "looks like."], intro: "A web app succeeds when it is quick, dependable and easy to change.",
      items: [
        { p: "Pages are slow and users drop off.", o: "Fast first load and responsive screens, measured in production." },
        { p: "Every release breaks something else.", o: "Automated tests and staged releases you can roll back." },
        { p: "Security is an afterthought.", o: "Authentication, roles, encryption and dependency scanning built in." },
      ],
    },
    scope: {
      h2: ["What's", "included."], intro: "Everything from design to production operations.",
      groups: [
        { t: "Product design", items: ["User research and prototypes", "Design system", "Accessibility"] },
        { t: "Engineering", items: ["Front end and APIs", "Multi-tenant SaaS architecture", "Payments and subscriptions"] },
        { t: "Quality", items: ["Unit and end-to-end tests", "Performance budgets", "Security reviews"] },
        { t: "Operations", items: ["CI/CD pipelines", "Monitoring and alerts", "Backups and disaster recovery"] },
      ],
    },
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "Redis", "AWS", "Azure", "Docker", "GitHub Actions"],
    industries: ["fintech", "travel", "healthcare", "logistics"],
    faqs: [
      { q: "Do you build SaaS products for start-ups?", a: "Yes. We help founders scope an MVP that tests the riskiest assumption first, then scale the architecture as customers arrive." },
      { q: "Where is the application hosted?", a: "Usually on your own AWS or Azure account, so you keep control. We can also host and manage it for you." },
      { q: "Can you support Arabic and right-to-left layouts?", a: "Yes. We build bilingual Arabic and English interfaces with proper right-to-left layouts." },
    ],
    related: ["custom-software-development", "ecommerce-development", "cloud-implementation", "bi-development"],
  }),
  s({
    slug: "mobile-app-development", name: "Mobile Apps", icon: "phone",
    line: "iOS and Android apps with React Native and Expo.",
    seo: { title: "Mobile App Development Company: iOS & Android | SaiSatwik", description: "Mobile app development for iOS and Android with React Native and Expo: shopping, wellness, booking and field apps, from design to app store release and updates." },
    hero: {
      eyebrow: "Mobile app development", h1: ["Apps people keep", "on their home screen."],
      sub: "We design and build iOS and Android apps from one codebase, with the polish of native apps: shopping, bookings, wellness, field work. Then we release, measure and improve them.",
      cta: "Discuss your app", screen: "phones",
      facts: [{ v: "iOS & Android", l: "One React Native codebase" }, { v: "Store-ready", l: "Release and review handled" }, { v: "Over-the-air updates", l: "Fixes without waiting for review" }],
    },
    problems: {
      h2: ["What makes an app", "worth keeping."], intro: "Downloads are easy to buy. Daily use has to be earned.",
      items: [
        { p: "Two separate native apps double the cost and drift apart.", o: "One codebase for iOS and Android, released together." },
        { p: "The app feels like a website in a wrapper.", o: "Native navigation, gestures and performance users expect." },
        { p: "Nobody knows which features are used.", o: "Analytics and crash reporting from the first release." },
      ],
    },
    scope: {
      h2: ["From idea to", "app store."], intro: "Design, build, release and ongoing updates.",
      groups: [
        { t: "Design", items: ["User flows and prototypes", "iOS and Android design patterns", "Arabic and English"] },
        { t: "Build", items: ["React Native and Expo", "Payments, maps, notifications", "Offline mode and sync"] },
        { t: "Release", items: ["App Store and Google Play listings", "Beta testing with TestFlight", "Review and compliance"] },
        { t: "Grow", items: ["Analytics and crash reports", "Over-the-air updates", "Feature roadmap"] },
      ],
    },
    stack: ["React Native", "Expo", "TypeScript", "Firebase", "Node.js", "Stripe", "Apple Pay", "Google Maps", "Sentry"],
    industries: ["healthcare", "retail", "travel", "fintech"],
    faqs: [
      { q: "Why React Native instead of fully native?", a: "One codebase for both platforms costs less to build and maintain, and modern React Native apps perform close to native. Where a feature needs native code, we write it." },
      { q: "How long does an app take?", a: "A focused first version usually takes 10 to 16 weeks including design and app store release." },
      { q: "Do you publish the app for us?", a: "Yes. We prepare listings, handle submission and review, and publish under your developer accounts." },
    ],
    related: ["web-application-development", "ecommerce-development", "custom-software-development"],
  }),
  s({
    slug: "ecommerce-development", name: "E-commerce", icon: "cart",
    line: "Storefronts, marketplaces and the systems behind them.",
    seo: { title: "E-commerce Development: Stores, Apps & Integrations | SaiSatwik", description: "E-commerce development for GCC and Indian retailers: custom and headless storefronts, mobile shopping apps, local payments, delivery and ERP integration." },
    hero: {
      eyebrow: "E-commerce development", h1: ["Online stores that", "sell, ship and reconcile."],
      sub: "We build storefronts and shopping apps connected to your stock, payments, couriers and ERP, so marketing can sell and operations can keep up.",
      cta: "Discuss your store", screen: "store-admin",
      facts: [{ v: "Web and app", l: "Storefront plus iOS and Android" }, { v: "Local payments", l: "Mada, Apple Pay, cards, COD" }, { v: "ERP-connected", l: "Stock, orders and invoices" }],
    },
    problems: {
      h2: ["Where online", "stores leak."], intro: "Most e-commerce problems are integration problems.",
      items: [
        { p: "Stock on the website is wrong, so orders get cancelled.", o: "Stock synced from the ERP or warehouse, near real time." },
        { p: "Checkout drops customers at payment.", o: "Local payment methods and a short, tested checkout." },
        { p: "Orders are re-keyed into the ERP by hand.", o: "Orders, invoices and refunds posted automatically." },
      ],
    },
    scope: {
      h2: ["What we", "deliver."], intro: "Front of house and back of house.",
      groups: [
        { t: "Storefront", items: ["Custom or headless storefront", "Search, filters and merchandising", "Arabic and English"] },
        { t: "Checkout", items: ["Mada, Apple Pay, cards, COD", "Promotions and loyalty", "Tax invoices"] },
        { t: "Operations", items: ["Courier and delivery integration", "Returns and refunds", "Admin dashboards"] },
        { t: "Integration", items: ["ERP and POS sync", "Marketplace feeds", "Analytics and tracking"] },
      ],
    },
    stack: ["Next.js", "Shopify", "React Native", "Node.js", "PostgreSQL", "Payment gateways", "Courier APIs", "Business Central", "SAP"],
    industries: ["retail", "healthcare", "travel"],
    faqs: [
      { q: "Shopify or custom?", a: "Shopify suits most retailers starting out or with standard catalogues. Custom or headless builds suit complex catalogues, B2B pricing or deep ERP integration. We will recommend one after looking at your catalogue and processes." },
      { q: "Can the store connect to our ERP?", a: "Yes. We integrate stock, prices, orders and invoices with SAP, Business Central and other ERPs." },
      { q: "Do you build shopping apps too?", a: "Yes, with React Native, sharing the same catalogue, cart and accounts as the website." },
    ],
    related: ["mobile-app-development", "web-application-development", "business-central"],
  }),
  s({
    slug: "enterprise-software-development", name: "Enterprise Software", icon: "layers",
    line: "Secure, integrated systems for large organisations.",
    seo: { title: "Enterprise Software Development & Integration | SaiSatwik", description: "Enterprise software development: integrated, secure applications alongside SAP and other ERPs, with single sign-on, audit trails, high availability and long-term support." },
    hero: {
      eyebrow: "Enterprise software development", h1: ["Enterprise-grade,", "without enterprise drag."],
      sub: "We build applications that sit alongside SAP and your other core systems: integrated, secure and supportable for years, delivered by a team that understands both the ERP and modern engineering.",
      cta: "Discuss your project", screen: "ops-portal",
      facts: [{ v: "SAP-aware", l: "Built alongside your ERP" }, { v: "SSO & roles", l: "Entra ID, Okta, SAP IAS" }, { v: "Long-term support", l: "SLA-backed maintenance" }],
    },
    problems: {
      h2: ["What enterprise", "IT needs."], intro: "Large organisations need speed without giving up control.",
      items: [
        { p: "Business units buy their own tools, and data fragments.", o: "Applications built on shared identity, data and integration standards." },
        { p: "Custom code inside the ERP blocks upgrades.", o: "Clean-core extensions that leave the ERP upgradeable." },
        { p: "Security and audit reviews stall projects.", o: "Security, logging and documentation that pass review the first time." },
      ],
    },
    scope: {
      h2: ["Built for", "scale."], intro: "Architecture, integration and governance from the start.",
      groups: [
        { t: "Architecture", items: ["Microservices or modular monoliths", "High availability and DR", "Performance testing"] },
        { t: "Integration", items: ["SAP BTP and Integration Suite", "Event and API-based integration", "Master data alignment"] },
        { t: "Security", items: ["Single sign-on and MFA", "Role-based access and audit logs", "Penetration test support"] },
        { t: "Governance", items: ["Design authority reviews", "Release management", "Documentation and handover"] },
      ],
    },
    stack: ["Java", ".NET", "Node.js", "SAP BTP", "SAP CAP", "Kubernetes", "Azure", "AWS", "PostgreSQL", "Kafka"],
    industries: ["public-sector", "oil-and-gas", "utilities", "bfsi"],
    faqs: [
      { q: "Can you work within our architecture standards?", a: "Yes. We work to your design authority, security policies and release process, and document decisions for review." },
      { q: "Do you build on SAP BTP?", a: "Yes. For SAP-centred landscapes we often build on BTP with CAP and Fiori; for others we use cloud-native stacks on Azure or AWS." },
      { q: "How do you handle support after go-live?", a: "Through a support agreement with response times by priority, monthly reporting and a roadmap of improvements." },
    ],
    related: ["custom-software-development", "sap:btp", "sap:extensions-app-development", "cloud-implementation"],
  }),
  s({
    slug: "bi-development", name: "BI & Dashboards", icon: "chart",
    line: "Dashboards and data pipelines leaders actually use.",
    seo: { title: "BI Development & Power BI Dashboards | SaiSatwik", description: "Business intelligence development: Power BI and custom dashboards, data pipelines and warehouses on SAP, ERP and operational data, with KPIs designed with your business owners." },
    hero: {
      eyebrow: "BI development", h1: ["One set of numbers", "everyone agrees on."],
      sub: "We design KPIs with the people who own them, build the data pipelines that feed them, and deliver dashboards in Power BI or SAP Analytics Cloud that refresh themselves.",
      cta: "Discuss your reporting", screen: "bi-report",
      facts: [{ v: "Power BI & SAC", l: "Or custom dashboards" }, { v: "Automated refresh", l: "No more month-end exports" }, { v: "SAP and beyond", l: "ERP, CRM and operational data" }],
    },
    problems: {
      h2: ["Reporting that", "costs too much."], intro: "If reports take days to build, decisions wait days too.",
      items: [
        { p: "Analysts export to Excel every month and rebuild the same report.", o: "Pipelines that refresh automatically, every day or every hour." },
        { p: "Finance and sales report different revenue numbers.", o: "Agreed definitions in one model, used by every report." },
        { p: "Dashboards exist, but nobody opens them.", o: "Dashboards designed around decisions, with alerts when something moves." },
      ],
    },
    scope: {
      h2: ["From data", "to decision."], intro: "The full chain, not just the charts.",
      groups: [
        { t: "Data engineering", items: ["Extraction from SAP, ERP and CRM", "Data warehouse or lakehouse", "Data quality checks"] },
        { t: "Modelling", items: ["KPI definitions with owners", "Semantic models", "Row-level security"] },
        { t: "Dashboards", items: ["Power BI reports", "SAP Analytics Cloud stories", "Embedded analytics in apps"] },
        { t: "Adoption", items: ["Training for report users", "Self-service for analysts", "Usage monitoring"] },
      ],
    },
    stack: ["Power BI", "SAP Analytics Cloud", "Azure Synapse", "Microsoft Fabric", "SQL Server", "PostgreSQL", "Python", "dbt"],
    industries: ["retail", "manufacturing", "bfsi", "logistics"],
    faqs: [
      { q: "Power BI or SAP Analytics Cloud?", a: "If most data and users are in SAP and you need planning, SAP Analytics Cloud fits well. If data comes from many systems and you use Microsoft 365, Power BI is usually the better choice. We work with both." },
      { q: "Can you get data out of SAP?", a: "Yes, through standard extractors, CDS views and APIs, without changing SAP." },
      { q: "How quickly can we see a first dashboard?", a: "Usually within four to six weeks for a focused area such as sales or finance." },
    ],
    related: ["sap:analytics-cloud", "custom-software-development", "digital-transformation-consulting"],
  }),
];
