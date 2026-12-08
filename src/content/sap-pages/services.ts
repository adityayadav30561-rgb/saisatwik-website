import type { SapPage } from "./types";

const F = "s4.alrimal.sa/ui#";
const GUI = "SAP GUI · S4P (100) · ";
const ALM = "alrimal.eu10.alm.cloud.sap";

export const SERVICES: SapPage[] = [
  /* ───────────────────────────── ECC → S/4HANA ───────────────────────────── */
  {
    slug: "s4hana-migration", kind: "service", name: "ECC → S/4HANA migration", topic: "readiness-check",
    seo: {
      title: "SAP ECC to S/4HANA Migration & Free Readiness Check | SaiSatwik",
      description: "Move from SAP ECC to S/4HANA before mainstream maintenance ends in 2027. Free readiness check, custom code remediation, data migration and a tested cutover.",
    },
    hero: {
      eyebrow: "ECC → S/4HANA migration",
      h1: ["Off ECC before 2027,", "without stopping the business."],
      sub: "We convert or re-implement SAP ECC on S/4HANA for companies in the GCC and India. It starts with a free readiness check on your own system: you get the findings, a roadmap and a cost estimate, and you keep the report.",
      cta: "Request the free readiness check",
      facts: [{ v: "31 Dec 2027", l: "ECC 6.0 mainstream maintenance ends" }, { v: "2–3 weeks", l: "Free readiness check" }, { v: "1 weekend", l: "Typical production cutover window" }],
      screen: "readiness-check", url: "me.sap.com/readinesscheck",
    },
    problems: {
      h2: ["The deadline is fixed.", "The risks are in the details."],
      intro: "Most migrations that overrun do so for the same reasons: surprises in custom code, data and interfaces found too late.",
      items: [
        { p: "Nobody knows how much custom code will break.", o: "Custom code analysed with SAP's ATC checks before the project is priced, with quick fixes applied automatically where possible." },
        { p: "Finance data inconsistencies stop the conversion at the worst moment.", o: "Financial data quality checked and corrected months before cutover." },
        { p: "Interfaces and add-ons fail after go-live.", o: "Every interface and add-on listed, tested and confirmed compatible or replaced." },
        { p: "The business is asked for a long downtime.", o: "Rehearsed cutovers, downtime-optimised tools and a plan measured in hours." },
      ],
    },
    screens: {
      h2: ["What the migration", "looks like from the inside."],
      intro: "SAP provides the tools; the work is in reading them correctly and acting early.",
      items: [
        { key: "readiness-check", url: "me.sap.com/readinesscheck", tag: "Readiness Check", title: "Your ECC system, analysed.", body: "SAP Readiness Check summarises simplification items, custom code, add-ons, data volume, financial data quality and interfaces for your actual system.", points: ["Simplification items that apply", "Custom code impact", "Add-on and interface compatibility"] },
        { key: "custom-code", url: `${F}CustomCodeMigration-display`, tag: "Custom code", title: "Every finding, prioritised and assigned.", body: "The Custom Code Migration app groups ATC findings by check, shows which have quick fixes and which objects are unused and can be removed.", points: ["Findings by check and priority", "Quick-fix availability", "Unused code to decommission"] },
        { key: "migration-cockpit", url: `${F}MigrationCockpit-manage`, tag: "Data migration", title: "Data loaded, simulated and reconciled.", body: "For greenfield or selective moves, the Migration Cockpit loads each object from staging tables, with simulation, error lists and progress.", points: ["Migration objects by wave", "Simulate before posting", "Errors per record"] },
        { key: "launchpad", url: `${F}Shell-home`, tag: "After go-live", title: "Users land on a launchpad built for them.", body: "Conversion is also the moment to give each role Fiori apps that replace reports and spreadsheets they rely on today.", points: ["Role-based spaces", "Apps recommended from usage data", "Training per role"] },
      ],
    },
    scope: {
      h2: ["What the migration", "includes."],
      intro: "End to end, or the parts you need help with.",
      groups: [
        { t: "Assessment", items: ["SAP Readiness Check", "Simplification item analysis", "Business case and roadmap", "Path choice: brownfield, greenfield, selective"] },
        { t: "Technical conversion", items: ["Maintenance Planner and SUM", "Database migration (DMO)", "Downtime optimisation", "Sandbox and rehearsal conversions"] },
        { t: "Custom code", items: ["ATC remediation", "Unused code removal", "Fiori replacements for custom reports", "Moving extensions to BTP"] },
        { t: "Finance", items: ["Financial data quality checks", "New asset accounting", "Customer-vendor integration (Business Partner)", "Universal Journal migration"] },
        { t: "Testing", items: ["Regression and integration tests", "Interface tests", "Performance tests", "User acceptance"] },
        { t: "Cutover", items: ["Cutover plan and rehearsals", "Go/no-go criteria", "Hypercare", "Handover to support"] },
      ],
    },
    approach: {
      h2: ["From readiness check", "to hypercare."],
      intro: "A brownfield conversion for a single production system usually takes six to nine months.",
      steps: [
        { t: "Readiness check", d: "Free. We run SAP Readiness Check and our own analysis on your ECC system and give you the report and roadmap.", w: "2–3 weeks" },
        { t: "Prepare", d: "Pre-checks, data clean-up, custom code fixes that can be done on ECC, and the project plan.", w: "4–8 weeks" },
        { t: "Sandbox conversion", d: "A copy of production converted to measure runtime and find issues early.", w: "4–6 weeks" },
        { t: "Development and QA", d: "Conversion of the landscape, remediation, testing cycles.", w: "3–4 months" },
        { t: "Cutover", d: "Rehearsed production conversion over a weekend, then hypercare.", w: "1 weekend + 4–6 weeks" },
      ],
    },
    industries: [
      { slug: "construction", note: "Converting PS-heavy ECC systems with years of project history." },
      { slug: "oil-and-gas", note: "Large data volumes and JV accounting." },
      { slug: "public-sector", note: "Budget control and funds management." },
      { slug: "utilities", note: "IS-U and plant maintenance considerations." },
      { slug: "manufacturing", note: "Production and costing continuity." },
    ],
    faqs: [
      { q: "What exactly happens in 2027?", a: "SAP's mainstream maintenance for ECC 6.0 (with EHP 6–8) ends on 31 December 2027. Extended maintenance runs to the end of 2030 at an additional fee. After that, only customer-specific maintenance is available, without new legal changes." },
      { q: "Is the readiness check really free?", a: "Yes. It takes two to three weeks, needs read access and a few hours of your team's time, and you keep the report whether or not you work with us." },
      { q: "Brownfield or greenfield?", a: "Brownfield keeps your data, configuration and history and is usually faster and cheaper. Greenfield suits companies whose processes have changed a lot. A selective data transition can combine both. The readiness check gives a recommendation with reasons." },
      { q: "How long is the downtime?", a: "For most mid-sized systems, a weekend. Larger databases may need downtime-optimised options. We measure it in sandbox and rehearsals, so the number is known before cutover." },
      { q: "Can we move to RISE with SAP at the same time?", a: "Yes. Many customers convert to S/4HANA Cloud Private Edition under RISE in one move." },
    ],
    related: ["s4hana", "rise-grow-with-sap", "implementation", "support-ams"],
  },

  /* ───────────────────────────── Implementation ───────────────────────────── */
  {
    slug: "implementation", kind: "service", name: "SAP implementation", topic: "s4hana",
    seo: {
      title: "SAP Implementation Services | SaiSatwik",
      description: "SAP implementation run on SAP Activate: fit-to-standard design, configuration, data migration, testing, training and go-live, with consultants on site in Saudi Arabia, the UAE and Qatar.",
    },
    hero: {
      eyebrow: "SAP implementation",
      h1: ["A new SAP system,", "designed around standard and delivered on time."],
      sub: "We run SAP implementations for companies adopting S/4HANA, SuccessFactors or Business One for the first time, and for groups adding new countries and companies to an existing system.",
      cta: "Plan your implementation",
      facts: [{ v: "SAP Activate", l: "Prepare, Explore, Realize, Deploy, Run" }, { v: "Fit to standard", l: "Gaps decided, not drifted into" }, { v: "On site", l: "Riyadh, Dubai and Doha" }],
      screen: "cloud-alm-tasks", url: `${ALM}/projects/tasks`,
    },
    problems: {
      h2: ["Implementations go wrong", "in predictable places."],
      intro: "Scope creep, late data, thin testing and users who meet the system on go-live day. We plan against each one.",
      items: [
        { p: "Every requirement becomes a customisation.", o: "Fit-to-standard workshops: SAP's process first, and each gap logged with an owner and a decision." },
        { p: "Data migration starts a month before go-live.", o: "Data owners and mock loads from the first sprint, with reconciliation sign-off." },
        { p: "Testing is squeezed into the last two weeks.", o: "Test cycles planned from the start, with business scenarios written by the people who will run them." },
        { p: "Users are trained on slides.", o: "Role-based training in the real system, with key users who become first-line support." },
      ],
    },
    screens: {
      h2: ["How the project", "and the system look."],
      intro: "We run the project in SAP Cloud ALM, so tasks, requirements and tests are visible to everyone involved.",
      items: [
        { key: "cloud-alm-tasks", url: `${ALM}/projects/tasks`, tag: "Cloud ALM", title: "Every task, by phase and workstream.", body: "Cloud ALM tracks the plan by SAP Activate phase and sprint, with owners, due dates and blockers visible to the steering committee.", points: ["Tasks by phase and sprint", "Requirements and gaps", "Test plans and defects"] },
        { key: "launchpad", url: `${F}Shell-home`, tag: "Launchpad", title: "What users see on day one.", body: "Each role gets its own launchpad with the apps and tiles it needs, designed and tested before go-live.", points: ["Spaces and pages per role", "Live KPI tiles", "Mobile access"] },
        { key: "finance-overview", url: `${F}Finance-overview`, tag: "Results", title: "Numbers management can use.", body: "Reporting is designed in Explore, not after go-live, so finance and management have what they need from the first close.", points: ["Overview pages", "Analytical apps", "SAC for planning"] },
      ],
    },
    scope: {
      h2: ["What an implementation", "includes."],
      intro: "From the first workshop to the first quarter after go-live.",
      groups: [
        { t: "Programme", items: ["Project management and PMO", "Steering and governance", "Risk and issue management", "Cloud ALM setup"] },
        { t: "Design", items: ["Fit-to-standard workshops", "Process and solution design", "Organisational structures", "Roles and authorisations"] },
        { t: "Build", items: ["Configuration in sprints", "Extensions on BTP", "Integrations", "Forms and outputs"] },
        { t: "Data", items: ["Migration strategy", "Cleansing and mapping", "Mock loads", "Reconciliation"] },
        { t: "Test and train", items: ["Integration and regression testing", "User acceptance", "Key user programme", "End-user training"] },
        { t: "Go live", items: ["Cutover planning", "Rehearsals", "Hypercare", "Handover to AMS"] },
      ],
    },
    approach: {
      h2: ["SAP Activate,", "with our checkpoints."],
      intro: "Duration depends on scope. These are typical for a single-country S/4HANA implementation.",
      steps: [
        { t: "Prepare", d: "Plan, team, landscape and project standards.", w: "3–6 weeks" },
        { t: "Explore", d: "Fit-to-standard workshops and the backlog of decisions.", w: "6–10 weeks" },
        { t: "Realize", d: "Build in sprints, integrate, migrate data and test.", w: "4–6 months" },
        { t: "Deploy", d: "Train, rehearse, cut over and go live.", w: "4–8 weeks" },
        { t: "Run", d: "Hypercare, then support and improvement.", w: "Ongoing" },
      ],
    },
    industries: [
      { slug: "construction", note: "Project-based companies adopting SAP for the first time." },
      { slug: "oil-and-gas", note: "New entities and service companies." },
      { slug: "public-sector", note: "Government entities modernising finance and HR." },
      { slug: "utilities", note: "Asset-intensive operators." },
      { slug: "manufacturing", note: "Plants and distribution." },
    ],
    faqs: [
      { q: "What is fit-to-standard?", a: "A way of designing the system by showing users SAP's standard process in a working system first, then recording only the real gaps. It keeps customisation, cost and upgrade effort down." },
      { q: "Do your consultants work on site?", a: "Yes. We have consultants in Riyadh, Dubai and Doha for workshops, testing and go-live, with delivery teams in India." },
      { q: "Can you take over a project that is in trouble?", a: "Yes. We start with a short review of plan, design, data and testing, then agree a recovery plan with you." },
      { q: "Who owns the system after go-live?", a: "You do. We hand over documentation and train key users. You can then run it yourself or with our support team." },
    ],
    related: ["s4hana", "s4hana-migration", "rise-grow-with-sap", "support-ams"],
  },

  /* ───────────────────────────── RISE / GROW ───────────────────────────── */
  {
    slug: "rise-grow-with-sap", kind: "service", name: "RISE / GROW with SAP", topic: "s4hana",
    seo: {
      title: "RISE with SAP and GROW with SAP Consulting | SaiSatwik",
      description: "Independent advice and delivery for RISE with SAP and GROW with SAP: choosing the edition, sizing BTP, planning the move and running it after go-live.",
    },
    hero: {
      eyebrow: "RISE with SAP · GROW with SAP",
      h1: ["S/4HANA in the cloud,", "with the right edition and the right contract."],
      sub: "RISE and GROW with SAP bundle S/4HANA Cloud, hosting and tools under one subscription. We help you understand what is in the bundle, choose the edition, plan the move and run the system afterwards.",
      cta: "Talk about RISE or GROW",
      facts: [{ v: "Private or public", l: "S/4HANA Cloud editions" }, { v: "BTP credits", l: "Included for extensions" }, { v: "Cloud ALM", l: "Implementation and operations tools" }],
      screen: "btp-cockpit", url: "cockpit.eu10.hana.ondemand.com",
    },
    problems: {
      h2: ["A subscription changes", "what you are responsible for."],
      intro: "Under RISE, SAP runs the infrastructure and the technical operations. Your team still owns processes, data, extensions and security roles.",
      items: [
        { p: "It is unclear what SAP operates and what you must still do.", o: "A responsibility matrix for your contract, mapped to people in your team or ours." },
        { p: "Private and public edition look similar on paper.", o: "A comparison against your processes, extensions and upgrade appetite, with a recommendation." },
        { p: "BTP credits are bought before anyone knows what they are for.", o: "A plan for which integrations and apps will consume them." },
        { p: "Custom code moves to the cloud unchanged.", o: "Extensions rebuilt on BTP or retired, so the core stays upgradable." },
      ],
    },
    screens: {
      h2: ["What comes with", "the subscription."],
      intro: "Beyond S/4HANA itself, RISE includes access to platform and lifecycle tools. These are the ones you will use most.",
      items: [
        { key: "btp-cockpit", url: "cockpit.eu10.hana.ondemand.com", tag: "SAP BTP", title: "The platform for your extensions.", body: "BTP credits fund integrations and apps. The cockpit shows what is running and how much of your entitlement it uses.", points: ["Subaccounts per environment", "Integration Suite and Build Work Zone", "Entitlement usage"] },
        { key: "cloud-alm-tasks", url: `${ALM}/projects/tasks`, tag: "Cloud ALM", title: "The project, run on SAP's own tool.", body: "Cloud ALM is used to plan and track the move: tasks by Activate phase, requirements, test plans and defects.", points: ["Activate roadmap", "Requirements and tests", "Status for steering"] },
        { key: "launchpad", url: `${F}Shell-home`, tag: "S/4HANA Cloud", title: "The same Fiori experience, on the vendor's servers.", body: "Users see the S/4HANA launchpad; SAP handles infrastructure, technical operations and upgrades in the agreed windows.", points: ["Role-based launchpads", "Upgrades on a known schedule", "Single sign-on"] },
      ],
    },
    scope: {
      h2: ["How we help", "with RISE and GROW."],
      intro: "We are independent of SAP's sales process, so our advice is about fit, not licence value.",
      groups: [
        { t: "Advice", items: ["Edition choice: private or public", "Contract and responsibility review", "Sizing of S/4HANA and BTP", "Business case"] },
        { t: "Move", items: ["Conversion or new implementation", "Data migration", "Custom code remediation", "Integration rebuild on BTP"] },
        { t: "Platform", items: ["BTP account setup", "Cloud Connector and identity", "Build Work Zone", "Cloud ALM setup"] },
        { t: "After go-live", items: ["Functional support", "Upgrade testing", "Extension maintenance", "Role and security changes"] },
      ],
    },
    approach: {
      h2: ["From evaluation", "to steady state."],
      intro: "We separate the decision from the delivery, so you can decide with full information.",
      steps: [
        { t: "Evaluate", d: "Your processes, extensions and team against private and public edition.", w: "2–4 weeks" },
        { t: "Decide and contract", d: "Recommendation, sizing and responsibilities before you sign.", w: "2–4 weeks" },
        { t: "Move", d: "Conversion or implementation, with extensions rebuilt on BTP.", w: "4–12 months" },
        { t: "Run", d: "Support alongside SAP's operations, and testing for each upgrade.", w: "Ongoing" },
      ],
    },
    industries: [
      { slug: "construction", note: "Moving project-heavy ECC systems to private cloud." },
      { slug: "manufacturing", note: "Mid-sized firms adopting public cloud through GROW." },
      { slug: "public-sector", note: "Cloud with data residency requirements." },
    ],
    faqs: [
      { q: "What is the difference between RISE and GROW?", a: "RISE with SAP is aimed mainly at existing SAP customers moving to S/4HANA Cloud, private or public edition. GROW with SAP is aimed at new, often mid-sized customers starting on S/4HANA Cloud Public Edition." },
      { q: "Does SAP do everything under RISE?", a: "No. SAP runs infrastructure, technical operations and certain lifecycle tasks. Business processes, configuration, data, extensions, roles and testing remain yours or your partner's." },
      { q: "Are you an SAP reseller?", a: "No. We are an independent consultancy and do not sell SAP licences. You contract RISE or GROW with SAP or a reseller; we advise and deliver." },
      { q: "Can we keep custom code in private edition?", a: "Private edition allows more modification than public edition, but keeping a clean core still pays off at every upgrade. We help decide what stays and what moves to BTP." },
    ],
    related: ["s4hana-migration", "btp", "s4hana", "support-ams"],
  },

  /* ───────────────────────────── PeopleSoft ───────────────────────────── */
  {
    slug: "peoplesoft-migration", kind: "service", name: "PeopleSoft → SAP migration", topic: "peoplesoft",
    seo: {
      title: "PeopleSoft to SAP Migration: S/4HANA & SuccessFactors | SaiSatwik",
      description: "Move Oracle PeopleSoft Financials and HCM to SAP S/4HANA and SAP SuccessFactors: data mapping, migration cockpit loads, parallel runs and integration.",
    },
    hero: {
      eyebrow: "PeopleSoft → SAP",
      h1: ["From PeopleSoft to SAP,", "with your history intact."],
      sub: "We move PeopleSoft Financials to SAP S/4HANA and PeopleSoft HCM to SAP SuccessFactors, with mapping, reconciliation and parallel runs designed so that finance and HR can sign off with confidence.",
      cta: "Talk about a PeopleSoft move",
      facts: [{ v: "Financials", l: "GL, AP, AR, assets, projects to S/4HANA" }, { v: "HCM", l: "Employees and org to SuccessFactors" }, { v: "Parallel", l: "Runs before cutover" }],
      screen: "migration-cockpit", url: `${F}MigrationCockpit-manage`,
    },
    problems: {
      h2: ["Changing ERP vendor is mostly", "a data and people project."],
      intro: "The software is the easy part. The hard parts are mapping two different data models and keeping finance and payroll right on the first day.",
      items: [
        { p: "PeopleSoft chartfields do not map one-to-one to SAP's structures.", o: "A mapping designed with finance: accounts, departments and projects to SAP accounts, cost centres, profit centres and WBS." },
        { p: "Years of customisations hide business rules nobody documented.", o: "Customisations inventoried and each rule moved to configuration, a BTP extension or retired." },
        { p: "Balances do not tie after migration.", o: "Mock loads reconciled to the PeopleSoft trial balance, object by object." },
        { p: "Payroll errors in month one destroy trust.", o: "Parallel payroll runs compared employee by employee before cutover." },
      ],
    },
    screens: {
      h2: ["What the move", "looks like."],
      intro: "SAP's tools load the data; our job is to map, validate and reconcile it.",
      items: [
        { key: "migration-cockpit", url: `${F}MigrationCockpit-manage`, tag: "Migration Cockpit", title: "Every object, every load, every error.", body: "The Migration Cockpit loads PeopleSoft data from staging tables into S/4HANA, with simulation, error lists and progress per object.", points: ["Objects by wave", "Simulate before posting", "Error list per record"] },
        { key: "sf-employee", url: "performancemanager.successfactors.eu/sf/liveprofile", tag: "SuccessFactors", title: "Employee records, moved and enriched.", body: "PeopleSoft job and personal data becomes the Employee Central record, with GCC fields such as Iqama and GOSI added during the move.", points: ["Job and pay history", "Local fields added", "Org structure rebuilt"] },
        { key: "workforce", url: "performancemanager.successfactors.eu", tag: "After go-live", title: "HR on one current record.", body: "Once live, HR works from Employee Central with self-service and approvals, instead of PeopleSoft pages and reports.", points: ["Headcount and approvals", "Self-service", "Mobile access"] },
      ],
    },
    scope: {
      h2: ["What we", "migrate."],
      intro: "Financials, supply chain and HR, in one programme or in waves.",
      groups: [
        { t: "Financials", items: ["General ledger and balances", "Payables and receivables", "Asset management", "Projects and grants"] },
        { t: "Supply chain", items: ["Purchasing and contracts", "Inventory", "Vendors and customers to Business Partner", "Open orders"] },
        { t: "HCM", items: ["Employees and positions", "Organisation structure", "Compensation and benefits", "Payroll history"] },
        { t: "Method", items: ["Data mapping and cleansing", "Staging and Migration Cockpit", "Reconciliation", "Parallel runs"] },
        { t: "Integration", items: ["Interfaces rebuilt on BTP", "Reporting rebuilt in SAC", "Identity and SSO", "Archive access to PeopleSoft"] },
      ],
    },
    approach: {
      h2: ["How a PeopleSoft", "migration runs."],
      intro: "We usually move financials and HR in separate waves.",
      steps: [
        { t: "Discovery", d: "Modules, customisations, data volumes and interfaces in PeopleSoft.", w: "3–4 weeks" },
        { t: "Design and mapping", d: "SAP design and the field-by-field mapping, signed off by finance and HR.", w: "6–10 weeks" },
        { t: "Build and mock loads", d: "Configuration and at least three mock loads with reconciliation.", w: "3–5 months" },
        { t: "Parallel runs", d: "Close and payroll run in both systems, differences explained.", w: "1–2 cycles" },
        { t: "Cutover", d: "Final load, sign-off and hypercare, with PeopleSoft kept read-only for reference.", w: "4–6 weeks" },
      ],
    },
    industries: [
      { slug: "public-sector", note: "Government and education entities on PeopleSoft." },
      { slug: "utilities", note: "Finance and HR on ageing PeopleSoft releases." },
      { slug: "oil-and-gas", note: "Group HR moving to SuccessFactors." },
    ],
    faqs: [
      { q: "Why move from PeopleSoft if Oracle still supports it?", a: "Usually because the rest of the business already runs on SAP, or because new capabilities (cloud HR, embedded analytics, e-invoicing) are easier to get there. It is a business decision, and we help you make the case or decide not to." },
      { q: "Can we move HR and finance separately?", a: "Yes. Many customers move HR to SuccessFactors first and finance to S/4HANA later, with an interface between them in the meantime." },
      { q: "How much history do we migrate?", a: "Typically open items and balances for finance, and current plus recent history for HR. Older history stays in a read-only PeopleSoft or an archive." },
      { q: "How do you prove the data is right?", a: "Every mock load is reconciled to PeopleSoft reports, and finance and HR sign off each object before the next load." },
    ],
    related: ["successfactors", "s4hana", "implementation", "fico"],
  },

  /* ───────────────────────────── Extensions & apps ───────────────────────────── */
  {
    slug: "extensions-app-development", kind: "service", name: "SAP extensions & custom apps", topic: "btp",
    seo: {
      title: "SAP Extensions & Custom App Development on BTP | SaiSatwik",
      description: "Custom SAP apps, portals and workflows built on SAP BTP with CAP and Fiori, integrated with S/4HANA through released APIs, so upgrades stay simple.",
    },
    hero: {
      eyebrow: "SAP extensions & custom apps",
      h1: ["Apps your teams need,", "built beside SAP, not inside it."],
      sub: "When standard SAP does not cover a process, we build the gap as an app on SAP BTP: Fiori screens, mobile-ready, connected to S/4HANA through released APIs, and untouched by your next upgrade.",
      cta: "Discuss an app or extension",
      facts: [{ v: "CAP + Fiori", l: "SAP's own development model" }, { v: "Released APIs", l: "Upgrade-safe integration" }, { v: "Mobile", l: "Tablets on site, phones in the field" }],
      screen: "site-inspections", url: "alrimal.launchpad.cfapps.eu10.hana.ondemand.com",
    },
    problems: {
      h2: ["Gaps get filled one way or another.", "Usually with spreadsheets."],
      intro: "When SAP does not fit a process, people work around it. The workaround becomes the process, and the data never reaches SAP.",
      items: [
        { p: "Inspections, permits and site reports are on paper or WhatsApp.", o: "A simple app on a tablet that writes straight to S/4HANA notifications and projects." },
        { p: "Subcontractors email invoices and progress claims.", o: "A portal where they submit claims against the PO, approved in a workflow." },
        { p: "Old custom transactions block the S/4HANA upgrade.", o: "Rebuilt as Fiori apps on BTP, using released APIs." },
        { p: "Approvals stall in inboxes.", o: "Workflows with mobile approvals and escalation rules." },
      ],
    },
    screens: {
      h2: ["What we build,", "and where it runs."],
      intro: "Apps built with SAP's own frameworks look and behave like the rest of SAP, so users need little training.",
      items: [
        { key: "site-inspections", url: "alrimal.launchpad.cfapps.eu10.hana.ondemand.com", tag: "Example app", title: "Site inspections, synced to S/4HANA.", body: "Inspectors work through a checklist on a tablet, attach photos and raise non-conformances, which create quality notifications in S/4HANA.", points: ["Checklist templates", "Geotagged photos", "Quality notifications in S/4HANA"] },
        { key: "btp-cockpit", url: "cockpit.eu10.hana.ondemand.com", tag: "Runs on BTP", title: "Deployed and governed on your platform.", body: "Each app runs in your BTP subaccount with its own services, roles and monitoring, deployed through a pipeline.", points: ["CAP services and HANA Cloud", "Roles and identity", "CI/CD pipelines"] },
        { key: "integration-monitor", url: "alrimal-prod.integrationsuite.cfapps.eu10.hana.ondemand.com", tag: "Integration", title: "Connections that are watched.", body: "Where an app exchanges data with other systems, the flows run in Integration Suite with monitoring and alerts.", points: ["Message monitoring", "Retries and alerts", "Payload inspection"] },
      ],
    },
    scope: {
      h2: ["What we", "build."],
      intro: "From a single Fiori app to a partner portal.",
      groups: [
        { t: "Apps", items: ["Fiori elements and SAPUI5 apps", "Mobile-ready and offline-capable UIs", "SAP Build Apps (low-code)", "Launchpad integration"] },
        { t: "Services", items: ["CAP in Node.js or Java", "SAP HANA Cloud", "Document management", "Notifications"] },
        { t: "Portals", items: ["Supplier and subcontractor portals", "Customer self-service", "Employee apps", "Identity for external users"] },
        { t: "Workflow", items: ["SAP Build Process Automation", "Approvals and escalations", "Document capture", "Task inbox"] },
        { t: "Modernisation", items: ["Custom ABAP to BTP", "Reports to Fiori analytical apps", "Side-by-side extensions", "Key-user extensibility"] },
      ],
    },
    approach: {
      h2: ["From idea", "to app in use."],
      intro: "Small teams and short cycles. Users see working software every two weeks.",
      steps: [
        { t: "Shape", d: "The process, the users and the SAP data involved, with a clickable prototype.", w: "1–2 weeks" },
        { t: "Build", d: "Two-week sprints with demos to the users who will use the app.", w: "4–12 weeks" },
        { t: "Test and deploy", d: "Functional and security testing, then release through the pipeline.", w: "1–2 weeks" },
        { t: "Support", d: "Fixes, improvements and updates as SAP changes its APIs.", w: "Ongoing" },
      ],
    },
    industries: [
      { slug: "construction", note: "Inspections, permits, site diaries and subcontractor claims." },
      { slug: "oil-and-gas", note: "Field service and permit-to-work." },
      { slug: "utilities", note: "Field crews and meter work." },
      { slug: "manufacturing", note: "Shop-floor data capture." },
    ],
    faqs: [
      { q: "Why not just build it in ABAP?", a: "In-system ABAP modifications have to be retested and often fixed at every upgrade. Extensions on BTP use released APIs, so the core stays standard. Some small enhancements are still best done in-system with key-user or developer extensibility." },
      { q: "Do the apps work offline?", a: "They can. We design offline capability where sites have poor connectivity, with sync when the connection returns." },
      { q: "Who owns the code?", a: "You do. It is delivered to your repositories and BTP account with documentation." },
      { q: "Can you build apps that are not tied to SAP?", a: "Yes. Our software team builds web and mobile apps more widely; this page covers apps that extend SAP." },
    ],
    related: ["btp", "s4hana", "support-ams", "implementation"],
  },

  /* ───────────────────────────── Support & AMS ───────────────────────────── */
  {
    slug: "support-ams", kind: "service", name: "SAP support & AMS", topic: "sap-support",
    seo: {
      title: "SAP Support & Application Management Services (AMS) | SaiSatwik",
      description: "SAP AMS with agreed SLAs: incident and change management, monitoring of jobs and interfaces, month-end support and continuous improvement for S/4HANA, ECC, BTP and SuccessFactors.",
    },
    hero: {
      eyebrow: "SAP support & AMS",
      h1: ["SAP that keeps running,", "and keeps getting better."],
      sub: "We support live SAP systems under agreed service levels: incidents, changes, monitoring of jobs and interfaces, month-end support and the small improvements that users keep asking for.",
      cta: "Talk about support",
      facts: [{ v: "SLAs", l: "Response and resolution by priority" }, { v: "Monitoring", l: "Jobs, interfaces and health" }, { v: "Functional + technical", l: "One team for both" }],
      screen: "cloud-alm-health", url: `${ALM}/operations/health`,
    },
    problems: {
      h2: ["Support should find problems", "before users do."],
      intro: "Most support contracts react to tickets. Most outages start with a failed job or interface that nobody was watching.",
      items: [
        { p: "A cancelled settlement job is found on the last day of the close.", o: "Batch jobs monitored daily, with failures raised as incidents before anyone asks." },
        { p: "Interface failures become missing invoices and angry suppliers.", o: "Integration monitoring with alerts and documented recovery steps." },
        { p: "Tickets bounce between functional and technical teams.", o: "One team covering Basis, functional and development, with one owner per ticket." },
        { p: "Small improvements wait for the next project.", o: "A monthly change budget and backlog, prioritised with your key users." },
      ],
    },
    screens: {
      h2: ["What our support team", "watches every day."],
      intro: "We use your SAP tools (Cloud ALM, Solution Manager, the job and interface monitors) and report from them.",
      items: [
        { key: "cloud-alm-health", url: `${ALM}/operations/health`, tag: "Health monitoring", title: "The landscape, and what needs attention.", body: "Cloud ALM shows system health, open alerts by root cause and service levels for the month, shared with your IT team.", points: ["Health per system", "Alerts with owners", "SLA performance"] },
        { key: "gui-job-overview", url: `${GUI}SM37`, tag: "Job monitoring", title: "Every background job, checked.", body: "SM37 shows finished, active and cancelled jobs. A cancelled job becomes a ticket with the job log attached.", points: ["Daily job checks", "Job logs and spool", "Restart and reschedule"] },
        { key: "integration-monitor", url: "alrimal-prod.integrationsuite.cfapps.eu10.hana.ondemand.com", tag: "Interfaces", title: "Failed messages, fixed and retried.", body: "Integration messages are monitored; failures are analysed, the root cause fixed and the message reprocessed.", points: ["Failed and retrying messages", "Root cause and fix", "Reprocessing"] },
      ],
    },
    scope: {
      h2: ["What support", "covers."],
      intro: "Choose the modules and hours you need; scale up for month-end, year-end and projects.",
      groups: [
        { t: "Incidents", items: ["Service desk and ticketing", "Priority-based SLAs", "Root-cause analysis", "Problem management"] },
        { t: "Changes", items: ["Small enhancements", "Configuration changes", "Reports and forms", "Transport management"] },
        { t: "Monitoring", items: ["Batch jobs", "Interfaces and IDocs", "System health and performance", "Certificates and expiries"] },
        { t: "Technical", items: ["Basis and administration", "Security and roles", "Patching and upgrades", "Database housekeeping"] },
        { t: "Business cycles", items: ["Month-end and year-end support", "Tax and legal changes", "E-invoicing operations", "Audit support"] },
        { t: "Improvement", items: ["Monthly service review", "Backlog of improvements", "Automation of manual steps", "Knowledge base and training"] },
      ],
    },
    approach: {
      h2: ["How we take over", "support."],
      intro: "A structured transition, so nothing is lost when support changes hands.",
      steps: [
        { t: "Assess", d: "Systems, open tickets, documentation and current SLAs.", w: "1–2 weeks" },
        { t: "Knowledge transfer", d: "Shadow and reverse-shadow with the current team or your IT staff.", w: "2–4 weeks" },
        { t: "Steady state", d: "Tickets, changes and monitoring under the agreed service levels.", w: "Ongoing" },
        { t: "Review and improve", d: "Monthly reporting, trends and an improvement plan.", w: "Monthly" },
      ],
    },
    industries: [
      { slug: "construction", note: "Project closes, settlement and subcontract billing." },
      { slug: "oil-and-gas", note: "Around-the-clock operations." },
      { slug: "public-sector", note: "Budget years and audit cycles." },
      { slug: "utilities", note: "Maintenance and billing operations." },
      { slug: "manufacturing", note: "Plant operations and MRP." },
    ],
    faqs: [
      { q: "Which SAP systems do you support?", a: "S/4HANA and ECC (functional and Basis), SAP BTP and Integration Suite, SuccessFactors, Analytics Cloud and Business One." },
      { q: "What are your service levels?", a: "They are agreed per contract by priority, for example a response time for critical incidents measured in minutes and resolution targets by priority. We report against them monthly." },
      { q: "Do you offer support outside office hours?", a: "Yes. Coverage can be extended to weekends and around the clock for critical systems, with on-call arrangements for month-end." },
      { q: "Can you support a system another partner implemented?", a: "Yes. Most of our support customers came to us after go-live. We start with a structured knowledge transfer." },
    ],
    related: ["s4hana", "btp", "s4hana-migration", "drc"],
  },
];
