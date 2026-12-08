import type { SapPage } from "./types";

const F = "s4.alrimal.sa/ui#";
const GUI = "SAP GUI · S4P (100) · ";

export const SOLUTIONS: SapPage[] = [
  /* ───────────────────────────── S/4HANA ───────────────────────────── */
  {
    slug: "s4hana", kind: "solution", name: "SAP S/4HANA", topic: "s4hana",
    seo: {
      title: "SAP S/4HANA Implementation & Consulting | SaiSatwik",
      description: "SAP S/4HANA consultants for the GCC and India: greenfield, brownfield and RISE, with finance, supply chain and projects on one digital core and role-based Fiori launchpads.",
    },
    hero: {
      eyebrow: "SAP S/4HANA",
      h1: ["One digital core for finance,", "supply chain and projects."],
      sub: "We implement and convert SAP S/4HANA for project-driven companies in Saudi Arabia, the UAE, Qatar and India, so that every team works from the same numbers in real time, on screens built around their jobs.",
      cta: "Talk to an S/4HANA consultant",
      facts: [{ v: "2027", l: "ECC mainstream maintenance ends 31 Dec" }, { v: "3 paths", l: "Greenfield, brownfield or selective" }, { v: "On-prem or RISE", l: "Private or public cloud edition" }],
      screen: "launchpad", url: `${F}Shell-home`,
    },
    problems: {
      h2: ["Most ERP pain is", "data that disagrees with itself."],
      intro: "ECC and older systems split finance, logistics and projects into separate ledgers and batch jobs. S/4HANA removes the reconciliation work by design, if it is set up properly.",
      items: [
        { p: "Finance closes in two weeks because controlling, assets and the general ledger are reconciled by hand.", o: "One Universal Journal: every posting lands once, with profit centre, segment and WBS on the same line." },
        { p: "Stock and MRP run overnight, so buyers act on yesterday's shortages.", o: "MRP Live and real-time stock, so coverage and shortages are current when the buyer opens the app." },
        { p: "Users live in transaction codes and Excel exports to find what needs attention.", o: "Role-based Fiori launchpads with live tiles: the task, the exception and the action on one screen." },
        { p: "Every upgrade is a project because of years of custom code.", o: "A clean core: standard where it fits, extensions on BTP where it does not, so upgrades stay routine." },
      ],
    },
    screens: {
      h2: ["What your teams", "will work in."],
      intro: "S/4HANA is used through Fiori apps in a browser and, for power users, the SAP GUI. These are the screens we configure, test and train people on.",
      items: [
        { key: "launchpad", url: `${F}Shell-home`, tag: "Fiori launchpad", title: "A home page per role, not per module.", body: "Project controllers, buyers and accountants each get the tiles they use daily, with live counts that open straight into the work.", points: ["Spaces and pages per business role", "KPI tiles with live counts", "Single sign-on to cloud apps"] },
        { key: "sales-orders", url: `${F}SalesOrder-manage`, tag: "Order to cash", title: "Every sales order, with its blocks in plain sight.", body: "Manage Sales Orders shows delivery and credit status together, so sales and finance stop emailing each other about the same order.", points: ["Credit and delivery blocks visible", "Filter variants saved per user", "Export to spreadsheet"] },
        { key: "gui-material", url: `${GUI}MM02`, tag: "SAP GUI", title: "Classic transactions where speed matters.", body: "Master data stewards still use SAP GUI for bulk work. We keep it, with screen layouts and field rules tuned to your data standards.", points: ["Material, BP and asset master data", "Field status and validation rules", "Mass maintenance"] },
        { key: "finance-overview", url: `${F}Finance-overview`, tag: "Finance", title: "Cash, receivables and margin without a month-end.", body: "Overview pages read the Universal Journal directly, so the CFO sees today's position instead of last month's pack.", points: ["Cash position and forecast", "Receivables ageing", "Segment and project margin"] },
      ],
    },
    scope: {
      h2: ["What we", "implement."],
      intro: "Scope is set in fit-to-standard workshops. These are the areas we most often deliver for project-based and multi-entity groups.",
      groups: [
        { t: "Finance", items: ["General ledger, AP, AR and assets", "Controlling and profitability analysis", "Group reporting and intercompany", "Cash and treasury basics"] },
        { t: "Projects", items: ["Project System and EPPM", "Budgets and availability control", "Revenue recognition for contracts", "Primavera P6 integration"] },
        { t: "Supply chain", items: ["Procurement and subcontracting", "Inventory and warehouse", "MRP Live", "Plant maintenance"] },
        { t: "Sales", items: ["Quote to cash", "Pricing and credit management", "Billing and contract billing", "Customer master as Business Partner"] },
        { t: "Local compliance", items: ["ZATCA e-invoicing via DRC", "VAT, WHT and zakat reporting", "GCC payroll interfaces", "Arabic forms and outputs"] },
        { t: "Platform", items: ["Fiori launchpad and roles", "Authorisations and SoD", "Data migration", "Integration on SAP BTP"] },
      ],
    },
    approach: {
      h2: ["How an S/4HANA", "programme runs."],
      intro: "We follow SAP Activate, with our own checkpoints at the places programmes usually slip.",
      steps: [
        { t: "Prepare", d: "Scope, plan, team and landscape. Readiness check if you are on ECC.", w: "2–6 weeks" },
        { t: "Explore", d: "Fit-to-standard workshops per process; gaps logged with a decision: standard, configure or extend.", w: "6–10 weeks" },
        { t: "Realize", d: "Configuration in sprints, integrations, data migration mock loads and test cycles.", w: "3–6 months" },
        { t: "Deploy", d: "User acceptance, training, cutover rehearsal and go-live.", w: "4–8 weeks" },
        { t: "Run", d: "Hypercare, then support and continuous improvement.", w: "Ongoing" },
      ],
    },
    industries: [
      { slug: "construction", note: "WBS-based costing, subcontract billing and plant hire on one core." },
      { slug: "oil-and-gas", note: "Capex projects, joint venture accounting and maintenance." },
      { slug: "public-sector", note: "Budget control and commitments by programme." },
      { slug: "utilities", note: "Asset-intensive capital works and maintenance orders." },
      { slug: "manufacturing", note: "Production planning, quality and costing per plant." },
    ],
    faqs: [
      { q: "Do we have to move off SAP ECC?", a: "SAP's mainstream maintenance for ECC 6.0 ends on 31 December 2027. Extended maintenance is available to the end of 2030 at extra cost, after which only customer-specific maintenance is offered. Most companies plan the move now so that it is not rushed." },
      { q: "Greenfield, brownfield or selective data transition: which is right?", a: "Brownfield (system conversion) keeps your history and configuration and is usually fastest. Greenfield is a fresh design, best when processes have changed a lot. Selective data transition sits in between. We recommend one after the readiness check, with the reasons written down." },
      { q: "On-premise, private cloud or public cloud?", a: "It depends on how much you customise and who you want running the infrastructure. RISE with SAP bundles S/4HANA Cloud with hosting and tools under one contract. We set out the options and costs side by side." },
      { q: "How long does an S/4HANA implementation take?", a: "A conversion for one company code can take 6–9 months; a multi-country greenfield programme 12–18 months. The plan is fixed after the Explore phase, not before." },
      { q: "Are you an SAP partner?", a: "No. We are an independent SAP consultancy. Licences come from SAP or an SAP reseller; we design, build, migrate and support the system." },
    ],
    related: ["s4hana-migration", "implementation", "rise-grow-with-sap", "fico", "mm-sd"],
  },

  /* ───────────────────────────── EPPM ───────────────────────────── */
  {
    slug: "eppm", kind: "solution", name: "SAP EPPM", topic: "eppm",
    seo: {
      title: "SAP EPPM Consulting: Portfolio & Project Management | SaiSatwik",
      description: "SAP Enterprise Portfolio and Project Management for capital projects in the GCC: portfolio decisions, schedules, earned value and cost control on S/4HANA.",
    },
    hero: {
      eyebrow: "SAP EPPM",
      h1: ["Every capital project,", "from approval to handover."],
      sub: "SAP Enterprise Portfolio and Project Management links the decision to fund a project with its schedule, costs and progress. We set it up for owners and contractors running rail, utilities, oil & gas and public works.",
      cta: "Talk to an EPPM consultant",
      facts: [{ v: "PPM + PS", l: "Portfolio and execution on one core" }, { v: "EVM", l: "Planned, earned and actual cost" }, { v: "P6", l: "Primavera schedules kept in sync" }],
      screen: "eppm-gantt", url: `${F}Project-planning`,
    },
    problems: {
      h2: ["Projects rarely fail in the field.", "They fail in the spreadsheets."],
      intro: "Most capital programmes run on a scheduling tool, an ERP and a stack of Excel files that try to join them. The joins are where cost overruns hide.",
      items: [
        { p: "Portfolio decisions are made on slides that are out of date by the time the board meets.", o: "Portfolio items with live budget, forecast and strategic score, reviewed in the system and approved with a workflow." },
        { p: "The schedule lives in Primavera, the cost in SAP, and nobody trusts the earned value.", o: "Schedule and progress flow into SAP; planned value, earned value and actual cost come from the same WBS." },
        { p: "Budget overruns are found at month-end, after the money is committed.", o: "Availability control warns or blocks when a purchase order would exceed the released budget." },
        { p: "Each project manager reports in a different format.", o: "One project structure and one set of KPIs, CPI and SPI across the portfolio." },
      ],
    },
    screens: {
      h2: ["From portfolio", "to work package."],
      intro: "EPPM in S/4HANA combines Portfolio and Project Management with Project System. These are the screens owners, PMO and project controls use.",
      items: [
        { key: "portfolio-items", url: `${F}PortfolioItem-manage`, tag: "Portfolio", title: "Which projects get funded, and why.", body: "Manage Portfolio Items ranks proposals by strategic fit, budget and phase, with forecasts that update from execution.", points: ["Buckets by programme or business unit", "Decision points and approvals", "Budget versus forecast"] },
        { key: "eppm-gantt", url: `${F}Project-planning`, tag: "Scheduling", title: "The plan as a Gantt, with the critical path.", body: "Project planning shows phases, activities and dependencies with baselines, so slippage is visible before it hits a milestone.", points: ["Baselines and critical path", "Milestones with billing triggers", "Primavera P6 integration"] },
        { key: "network-activities", url: `${F}NetworkActivity-displayOverview`, tag: "Execution", title: "Activities, progress and confirmations.", body: "Site engineers and planners confirm work against network activities; progress drives earned value and, where agreed, billing.", points: ["Activity confirmations", "Resource and material demand", "Progress measurement"] },
        { key: "project-cost", url: `${F}Project-monitor`, tag: "Cost control", title: "Earned value without the spreadsheet.", body: "Monitor Projects plots planned value, earned value and actual cost by WBS, with CPI, SPI and estimate at completion.", points: ["S-curves per project", "CPI and SPI by WBS element", "Estimate at completion"] },
      ],
    },
    scope: {
      h2: ["What EPPM", "covers."],
      intro: "We configure the parts you need now and leave room to add the rest without redesign.",
      groups: [
        { t: "Portfolio management", items: ["Portfolios, buckets and items", "Scoring and prioritisation", "Decision points and approvals", "What-if scenarios"] },
        { t: "Project structures", items: ["WBS and network templates", "Milestones and deliverables", "Project profiles and statuses", "Document and claim tracking"] },
        { t: "Scheduling", items: ["Gantt and critical path", "Baselines", "Primavera P6 two-way integration", "Resource planning"] },
        { t: "Cost and budget", items: ["Cost planning by WBS", "Budget release and availability control", "Commitments and actuals", "Earned value management"] },
        { t: "Commercial", items: ["Customer projects and billing plans", "Resource-related billing", "Revenue recognition", "Change orders and variations"] },
        { t: "Reporting", items: ["Project KPIs and S-curves", "Portfolio dashboards", "SAP Analytics Cloud stories", "Board and PMO packs"] },
      ],
    },
    approach: {
      h2: ["How we roll out", "EPPM."],
      intro: "We start with one programme, prove the numbers, then extend to the portfolio.",
      steps: [
        { t: "Map the project lifecycle", d: "Gates, approvals, structures and who reports what to whom.", w: "2–4 weeks" },
        { t: "Design the standard structures", d: "WBS and network templates, cost elements and progress methods agreed with project controls.", w: "3–5 weeks" },
        { t: "Build and integrate", d: "Configuration, Primavera interface, budget control and reports.", w: "8–14 weeks" },
        { t: "Pilot on a live programme", d: "One programme runs in SAP end to end; we fix what the pilot exposes.", w: "6–8 weeks" },
        { t: "Roll out the portfolio", d: "Remaining projects migrated in waves, with PMO training.", w: "By wave" },
      ],
    },
    industries: [
      { slug: "construction", note: "Contractors tracking margin by package and subcontract." },
      { slug: "oil-and-gas", note: "Capex portfolios, turnarounds and joint ventures." },
      { slug: "public-sector", note: "Programme governance and budget accountability." },
      { slug: "utilities", note: "Network expansion and renewal programmes." },
    ],
    faqs: [
      { q: "What is SAP EPPM?", a: "Enterprise Portfolio and Project Management is SAP's set of capabilities for managing investment portfolios and executing projects. In S/4HANA it combines Portfolio and Project Management with Project System and Commercial Project Management." },
      { q: "Do we have to stop using Primavera P6?", a: "No. Many owners keep P6 for detailed scheduling. We integrate it so activities and progress flow into SAP, where cost, budget and earned value are managed." },
      { q: "Can EPPM handle joint ventures and consortia?", a: "Yes. Project structures can carry partner shares, and with joint venture accounting costs can be split and billed to partners." },
      { q: "How is earned value calculated?", a: "From the progress method agreed per activity or WBS element (for example percentage complete, milestones or quantities) applied to planned cost. We agree the methods with your project controls team before configuration." },
    ],
    related: ["ps", "s4hana", "analytics-cloud", "fico"],
  },

  /* ───────────────────────────── PS ───────────────────────────── */
  {
    slug: "ps", kind: "solution", name: "SAP PS", topic: "eppm",
    seo: {
      title: "SAP Project System (PS) Consulting | SaiSatwik",
      description: "SAP PS consultants: WBS and network design, budgets, cost planning, results analysis and settlement for contractors and project owners in the GCC and India.",
    },
    hero: {
      eyebrow: "SAP Project System",
      h1: ["The cost ledger", "behind every project."],
      sub: "SAP PS is where project costs, budgets and revenue are recorded and controlled. We design project structures that project managers can use and that finance can close on.",
      cta: "Talk to a PS consultant",
      facts: [{ v: "WBS", l: "Cost and budget structure" }, { v: "Networks", l: "Activities, dates and resources" }, { v: "Settlement", l: "Costs moved to P&L or assets" }],
      screen: "gui-project-builder", url: `${GUI}CJ20N`,
    },
    problems: {
      h2: ["A badly designed WBS", "costs you every month."],
      intro: "Most PS problems trace back to project structures that were designed for one purpose and then asked to serve three.",
      items: [
        { p: "WBS levels mean different things on different projects, so reports cannot be compared.", o: "Standard templates with fixed levels for billing, costing and reporting." },
        { p: "Month-end settlement fails on dozens of WBS elements and finance fixes it by hand.", o: "Settlement rules created with the project, and checks that catch missing rules before close." },
        { p: "Work in progress is estimated in Excel and posted as a manual journal.", o: "Results analysis calculates WIP and revenue per project, with a method auditors can follow." },
        { p: "Nobody can trace a cost back to the purchase order or timesheet.", o: "Line-item reports from WBS down to document, in a click." },
      ],
    },
    screens: {
      h2: ["The screens", "PS lives in."],
      intro: "Project System is used through both SAP GUI and Fiori. These four cover most of a project controller's month.",
      items: [
        { key: "gui-project-builder", url: `${GUI}CJ20N`, tag: "Project Builder", title: "Structure, dates and costs in one tree.", body: "CJ20N shows the WBS and networks side by side, with statuses, responsible cost centres and costs per element.", points: ["WBS and networks in one view", "System and user statuses", "Planning, billing and account assignment flags"] },
        { key: "network-activities", url: `${F}NetworkActivity-displayOverview`, tag: "Activities", title: "What is being worked on, and by whom.", body: "Network activities carry dates, work centres and material components, and are confirmed as work is done.", points: ["Internal, external and cost activities", "Confirmations", "Material reservations and POs"] },
        { key: "gui-cost-line-items", url: `${GUI}CJI3`, tag: "Line items", title: "Every cost, traceable to its document.", body: "CJI3 lists actual costs by WBS element and cost element with subtotals, and drills into the purchase order, invoice or timesheet.", points: ["Subtotals by WBS", "Drill-down to source document", "Saved layouts per user"] },
        { key: "project-cost", url: `${F}Project-monitor`, tag: "Monitoring", title: "Budget, actuals and earned value per element.", body: "The Fiori project monitor summarises the same numbers for project managers who do not live in the GUI.", points: ["Budget, actual, commitment", "CPI and SPI", "Alerts on thresholds"] },
      ],
    },
    scope: {
      h2: ["What we", "set up."],
      intro: "From the first template to the month-end close.",
      groups: [
        { t: "Structures", items: ["Project profiles and templates", "WBS coding masks", "Network and activity types", "Milestones"] },
        { t: "Planning", items: ["Easy Cost Planning", "Network costing", "Unit costing", "Revenue planning"] },
        { t: "Budget", items: ["Original budget and supplements", "Budget release", "Availability control tolerances", "Budget workflows"] },
        { t: "Execution", items: ["Purchasing to WBS and networks", "Timesheets (CATS)", "Confirmations", "Material management"] },
        { t: "Period end", items: ["Results analysis and WIP", "Settlement rules and runs", "Overheads", "Capitalisation to assets (AuC)"] },
        { t: "Reporting", items: ["CJI3 and CJI5 layouts", "Project information system", "Fiori project apps", "Interfaces to P6"] },
      ],
    },
    approach: {
      h2: ["Getting PS", "right."],
      intro: "Design first, then build, then prove it on a real month-end.",
      steps: [
        { t: "Review", d: "Current structures, reports and the month-end problems you have today.", w: "1–2 weeks" },
        { t: "Design", d: "Templates, numbering, statuses and settlement agreed with project controls and finance.", w: "2–4 weeks" },
        { t: "Build", d: "Configuration, budget control, results analysis and reports.", w: "4–8 weeks" },
        { t: "Parallel close", d: "We run a full month-end on your data alongside the current process.", w: "1 cycle" },
        { t: "Go live and support", d: "Cut over open projects and support the first closes.", w: "2–3 closes" },
      ],
    },
    industries: [
      { slug: "construction", note: "Package-level costing, WIP and progress billing." },
      { slug: "oil-and-gas", note: "AFEs, capex projects and settlement to assets." },
      { slug: "utilities", note: "Capital works settled to the asset register." },
      { slug: "manufacturing", note: "Engineer-to-order and capex projects." },
    ],
    faqs: [
      { q: "What is the difference between SAP PS and EPPM?", a: "Project System records and controls project costs, budgets, dates and resources. EPPM is the broader set that adds portfolio management and commercial project management on top of PS." },
      { q: "Is SAP PS still available in S/4HANA?", a: "Yes. Project System is part of SAP S/4HANA, with new Fiori apps alongside the classic transactions." },
      { q: "Can you fix an existing PS setup?", a: "Yes. Many engagements start with a review of structures and settlement, and a phased redesign that does not disturb live projects." },
      { q: "How is work in progress calculated?", a: "Through results analysis, using a method such as cost-based percentage of completion. The method is chosen with finance and your auditors, then configured per project type." },
    ],
    related: ["eppm", "fico", "s4hana", "support-ams"],
  },

  /* ───────────────────────────── DRC ───────────────────────────── */
  {
    slug: "drc", kind: "solution", name: "SAP DRC", topic: "drc",
    seo: {
      title: "SAP DRC for ZATCA E-Invoicing & Tax Reporting | SaiSatwik",
      description: "SAP Document and Reporting Compliance for ZATCA Phase 2 clearance and reporting, UAE e-invoicing and statutory VAT returns. Implementation and support from the GCC and India.",
    },
    hero: {
      eyebrow: "SAP Document and Reporting Compliance",
      h1: ["E-invoices cleared by ZATCA,", "straight from SAP."],
      sub: "We connect SAP to ZATCA's Fatoora platform through SAP DRC: invoices are generated as XML, signed, cleared or reported, and stamped with the QR code, with rejections routed to the people who can fix them.",
      cta: "Talk to a DRC consultant",
      facts: [{ v: "Phase 2", l: "ZATCA integration, in waves since 2023" }, { v: "24 hours", l: "To report simplified (B2C) invoices" }, { v: "UBL 2.1", l: "XML format with cryptographic stamp" }],
      screen: "drc-cockpit", url: `${F}eDocument-cockpit`,
    },
    problems: {
      h2: ["Compliance should not depend", "on someone watching a queue."],
      intro: "E-invoicing changes billing from a print run into a live exchange with the tax authority. When it is bolted on, failures surface as customers who cannot pay invoices they never validly received.",
      items: [
        { p: "Middleware outside SAP converts invoices, so errors are found days later in a different system.", o: "eDocuments created in SAP from the billing document, with status visible next to the invoice." },
        { p: "Rejected invoices sit in an inbox until a customer complains.", o: "Rejections routed to billing with the authority's message, corrected and resubmitted from the cockpit." },
        { p: "VAT returns are rebuilt in Excel from reports that do not match the ledger.", o: "Statutory reports generated from posted data, reviewed, and submitted on a calendar." },
        { p: "Each new country mandate is a new project.", o: "One framework for KSA, the UAE and other countries as their mandates arrive." },
      ],
    },
    screens: {
      h2: ["What your billing and", "tax teams will see."],
      intro: "DRC runs inside S/4HANA. Billing clerks, tax managers and IT support each have their own view of the same documents.",
      items: [
        { key: "drc-cockpit", url: `${F}eDocument-cockpit`, tag: "eDocument cockpit", title: "Every invoice and its clearance status.", body: "The cockpit lists eDocuments by status (cleared, reported, rejected or waiting) and lets users resubmit or cancel with an audit trail.", points: ["Status per document", "Resubmit and cancel", "Filter by company code and type"] },
        { key: "edocument", url: `${F}eDocument-display`, tag: "One invoice", title: "From billing document to cleared invoice.", body: "Each eDocument shows the steps it went through: XML generated, signed, cleared, QR stamped, sent, and the authority's response.", points: ["Process steps with timestamps", "Authority response and warnings", "XML and PDF with QR code"] },
        { key: "statutory-reports", url: `${F}StatutoryReport-run`, tag: "Statutory reporting", title: "VAT and withholding returns on a calendar.", body: "Run Statutory Reports shows every return due across entities, generated from the ledger and tracked through review and submission.", points: ["Reporting calendar per entity", "Generate, review, submit", "Correction runs"] },
      ],
    },
    scope: {
      h2: ["What we", "deliver."],
      intro: "Covering S/4HANA and ECC landscapes, on-premise and cloud.",
      groups: [
        { t: "ZATCA Phase 2", items: ["Onboarding and CSID generation", "Clearance for standard invoices", "Reporting for simplified invoices", "Credit and debit notes"] },
        { t: "Document content", items: ["UBL 2.1 XML mapping", "Arabic fields and seller details", "QR code on printed and PDF invoices", "Invoice hash chain"] },
        { t: "Integration", items: ["SAP Integration Suite or direct API", "Certificates and secure storage", "Simulation and production environments", "Monitoring and alerts"] },
        { t: "Other mandates", items: ["UAE e-invoicing (Peppol)", "Statutory VAT returns", "Withholding tax reports", "Other countries in DRC"] },
        { t: "Operations", items: ["Rejection handling workflow", "Roles and authorisations", "Runbooks for support", "Audit evidence"] },
      ],
    },
    approach: {
      h2: ["From wave notice", "to live clearance."],
      intro: "ZATCA notifies taxpayers of their integration wave in advance. We plan backwards from that date.",
      steps: [
        { t: "Assess", d: "Invoice types, volumes, billing systems, current outputs and gaps against the specification.", w: "1–2 weeks" },
        { t: "Configure", d: "DRC setup, XML mapping, signing and QR code output.", w: "3–5 weeks" },
        { t: "Connect and onboard", d: "Integration to Fatoora, certificates, compliance checks in the simulation environment.", w: "2–3 weeks" },
        { t: "Test", d: "Every invoice type and correction scenario, with business sign-off.", w: "2–3 weeks" },
        { t: "Go live and hypercare", d: "Production onboarding before your wave date and close monitoring after.", w: "4 weeks" },
      ],
    },
    industries: [
      { slug: "construction", note: "Progress invoices, retentions and credit notes." },
      { slug: "oil-and-gas", note: "High-value B2B invoices and JV billing." },
      { slug: "utilities", note: "High-volume simplified invoices." },
      { slug: "manufacturing", note: "Distribution and export invoices." },
    ],
    faqs: [
      { q: "What is the difference between clearance and reporting?", a: "Standard tax invoices (B2B) must be cleared by ZATCA before they are given to the buyer. Simplified tax invoices (B2C) are given to the buyer immediately and reported to ZATCA within 24 hours." },
      { q: "Do we need SAP DRC, or can we use a third-party tool?", a: "Both work. DRC keeps everything inside SAP with SAP-maintained updates as ZATCA changes its specifications. A third-party tool can make sense for non-SAP billing systems. We will tell you which fits your landscape." },
      { q: "Does DRC work on SAP ECC?", a: "Yes. SAP provides the eDocument framework for ECC as well as S/4HANA, with some differences in features and notes required." },
      { q: "What about the UAE?", a: "The UAE is introducing e-invoicing on a Peppol-based model, phased in by business size. DRC supports it, and the same team and approach apply." },
      { q: "How long does a ZATCA Phase 2 project take?", a: "Typically 8–12 weeks from assessment to production, depending on invoice types and how many billing systems feed SAP." },
    ],
    related: ["fico", "s4hana", "btp", "support-ams"],
  },

  /* ───────────────────────────── FICO ───────────────────────────── */
  {
    slug: "fico", kind: "solution", name: "SAP FICO", topic: "s4hana",
    seo: {
      title: "SAP FICO Consulting: Finance & Controlling | SaiSatwik",
      description: "SAP FI/CO consultants for multi-entity groups: Universal Journal, faster close, cash visibility, cost and project controlling, VAT and zakat reporting in the GCC and India.",
    },
    hero: {
      eyebrow: "SAP Finance & Controlling",
      h1: ["Close faster.", "See cash thirteen weeks out."],
      sub: "We set up SAP finance for groups with several companies, currencies and projects, so the close is a checklist rather than a scramble and management sees margin by project and segment without rebuilding it in Excel.",
      cta: "Talk to a FICO consultant",
      facts: [{ v: "ACDOCA", l: "One Universal Journal for FI and CO" }, { v: "Multi-GAAP", l: "Parallel ledgers for IFRS and local" }, { v: "15% / 5%", l: "KSA and UAE VAT built in" }],
      screen: "finance-overview", url: `${F}Finance-overview`,
    },
    problems: {
      h2: ["Finance teams spend the month", "proving last month."],
      intro: "The close is slow when systems disagree and steps live in people's heads. Both are fixable.",
      items: [
        { p: "FI and CO are reconciled manually every month.", o: "The Universal Journal records both in one line item, so there is nothing to reconcile." },
        { p: "The close is a shared spreadsheet of who does what.", o: "A closing task list with dependencies, owners and status, run and monitored in SAP." },
        { p: "GR/IR and intercompany balances are cleared by hand.", o: "Automatic clearing and intercompany matching, with exceptions listed for review." },
        { p: "Cash position is a phone call to the bank.", o: "Bank statements imported daily and a cash forecast built from open items and plans." },
      ],
    },
    screens: {
      h2: ["The finance team's", "working screens."],
      intro: "A mix of Fiori overview pages for management and classic transactions for the accountants who post and clear.",
      items: [
        { key: "finance-overview", url: `${F}Finance-overview`, tag: "Overview", title: "Cash, receivables and margin at a glance.", body: "Overview pages pull straight from the ledger: cash position, overdue receivables, and margin by segment or project.", points: ["Cash position and forecast", "Overdue receivables", "Margin by segment"] },
        { key: "gui-gl-line-items", url: `${GUI}FBL3N`, tag: "Line items", title: "Open items, cleared items, and why.", body: "FBL3N on the GR/IR account shows which receipts have no invoice yet and where price differences sit.", points: ["Open and cleared items", "Subtotals and layouts", "Drill to source document"] },
        { key: "closing-tasks", url: `${F}ClosingTask-process`, tag: "Financial close", title: "The month-end as a monitored task list.", body: "Closing tasks run in order, with dependencies, owners and logs, so errors such as a failed settlement are seen immediately.", points: ["Task lists per company code", "Dependencies and scheduling", "Error logs per step"] },
      ],
    },
    scope: {
      h2: ["What we", "configure."],
      intro: "From the chart of accounts to group reporting.",
      groups: [
        { t: "Financial accounting", items: ["Chart of accounts and ledgers", "AP, AR and bank accounting", "Asset accounting", "Parallel accounting (IFRS, local GAAP)"] },
        { t: "Controlling", items: ["Cost centres and internal orders", "Profit centres and segments", "Product costing", "Margin analysis"] },
        { t: "Close", items: ["Closing task lists", "Accruals and allocations", "GR/IR and FX valuation", "Intercompany reconciliation"] },
        { t: "Cash", items: ["Bank statement import", "Payment runs and formats", "Cash position and forecast", "Credit management"] },
        { t: "Tax", items: ["VAT codes and returns", "Withholding tax", "Zakat calculation support", "E-invoicing via DRC"] },
        { t: "Group", items: ["Multi-company and currency", "Group reporting and consolidation", "Transfer pricing basics", "Management reporting in SAC"] },
      ],
    },
    approach: {
      h2: ["How we work", "with finance."],
      intro: "We design around your close calendar and audit, not around SAP's menus.",
      steps: [
        { t: "Walk through the close", d: "Every step, owner and spreadsheet in your current month-end.", w: "1–2 weeks" },
        { t: "Design the ledger", d: "Accounts, ledgers, profit centres and reporting structures agreed with finance and auditors.", w: "3–6 weeks" },
        { t: "Build and migrate", d: "Configuration, balances and open items migrated and reconciled.", w: "2–4 months" },
        { t: "Parallel close", d: "One month closed in both systems with differences explained.", w: "1 cycle" },
        { t: "Improve", d: "After go-live, automate the steps still done by hand.", w: "Ongoing" },
      ],
    },
    industries: [
      { slug: "construction", note: "Project P&L, retentions and WIP." },
      { slug: "oil-and-gas", note: "JV accounting and capex." },
      { slug: "public-sector", note: "Budget and commitment control." },
      { slug: "manufacturing", note: "Product costing and margin analysis." },
    ],
    faqs: [
      { q: "What is the Universal Journal?", a: "In S/4HANA, financial accounting, controlling, asset accounting and margin analysis write to a single table (ACDOCA). One posting carries all the dimensions, so FI and CO no longer need reconciling." },
      { q: "Can SAP handle zakat?", a: "SAP has no single zakat engine, but the base can be derived from ledger data with reports configured for the ZATCA zakat return. We set this up with your tax advisers." },
      { q: "How much faster can the close be?", a: "That depends on where time goes today. We measure your current close first and agree which steps to automate." },
      { q: "Do you support group consolidation?", a: "Yes, with SAP S/4HANA Group Reporting, including intercompany elimination and currency translation." },
    ],
    related: ["s4hana", "drc", "analytics-cloud", "ps"],
  },

  /* ───────────────────────────── MM & SD ───────────────────────────── */
  {
    slug: "mm-sd", kind: "solution", name: "SAP MM & SD", topic: "s4hana",
    seo: {
      title: "SAP MM & SD Consulting: Procurement, Inventory & Sales | SaiSatwik",
      description: "SAP Materials Management and Sales & Distribution consultants: procure-to-pay, MRP, inventory, quote-to-cash, pricing and credit control for companies in the GCC and India.",
    },
    hero: {
      eyebrow: "SAP Materials Management & Sales",
      h1: ["Buy on time, sell what you can deliver,", "bill without chasing."],
      sub: "We set up SAP procurement, inventory and sales so the material arrives before the crew does, stock is where the system says it is, and every delivery becomes an invoice.",
      cta: "Talk to an MM/SD consultant",
      facts: [{ v: "P2P", l: "Requisition to payment" }, { v: "O2C", l: "Quote to cash" }, { v: "MRP Live", l: "Shortages in real time" }],
      screen: "gui-purchase-order", url: `${GUI}ME21N`,
    },
    problems: {
      h2: ["Supply chain problems show up", "as idle crews and late invoices."],
      intro: "Most of them start as data or process gaps between purchasing, stores, sales and finance.",
      items: [
        { p: "Materials are ordered when the site calls, not when the schedule says.", o: "Demand from project activities and MRP drives requisitions with lead times." },
        { p: "Stock on the system does not match stock on the shelf.", o: "Goods movements recorded at the point they happen, with cycle counts and clear ownership." },
        { p: "Orders are accepted without checking credit or availability.", o: "Credit checks and availability checks when the order is saved, with blocks visible to sales and finance." },
        { p: "Price differences between PO and invoice are found at payment.", o: "Three-way match with tolerances, and the GR/IR account cleared continuously." },
      ],
    },
    screens: {
      h2: ["Where buyers, storekeepers", "and sales work."],
      intro: "Fiori apps for monitoring and exceptions; the SAP GUI for high-volume entry.",
      items: [
        { key: "gui-purchase-order", url: `${GUI}ME21N`, tag: "Purchasing", title: "Purchase orders, assigned to the right project.", body: "ME21N creates POs with account assignment to WBS, network or cost centre, so commitments appear on the project the moment the order is saved.", points: ["Account assignment to WBS or network", "Release strategy approvals", "Outputs by EDI or email"] },
        { key: "material-coverage", url: `${F}MaterialCoverage-monitor`, tag: "Material coverage", title: "Shortages, before they stop work.", body: "Monitor Material Coverage shows days of supply per material and plant, so buyers act on the items that will run out first.", points: ["Days of supply and shortage date", "Filters by plant and MRP controller", "Actions to reschedule or expedite"] },
        { key: "sales-orders", url: `${F}SalesOrder-manage`, tag: "Sales", title: "Orders, blocks and deliveries together.", body: "Manage Sales Orders lists orders with delivery and credit status, so blocked orders are resolved the same day.", points: ["Delivery and credit status", "Saved views per team", "Follow-on documents"] },
        { key: "gui-material", url: `${GUI}MM02`, tag: "Master data", title: "Material masters that drive everything else.", body: "Clean material, vendor and customer data is what makes MRP, pricing and billing work. We set the rules and the ownership.", points: ["Material views per department", "Business Partner for vendors and customers", "Data quality checks"] },
      ],
    },
    scope: {
      h2: ["What we", "cover."],
      intro: "Purchasing, stores, planning, sales and billing, with the finance integration that ties them together.",
      groups: [
        { t: "Procurement", items: ["Requisitions and approvals", "RFQ and contracts", "Subcontracting", "Service entry sheets"] },
        { t: "Inventory", items: ["Goods receipt and issue", "Transfers between plants", "Physical inventory", "Batch and serial numbers"] },
        { t: "Planning", items: ["MRP Live", "Reorder points", "Project-driven demand", "Coverage monitoring"] },
        { t: "Sales", items: ["Quotations and orders", "Pricing and discounts", "Credit management", "Availability check"] },
        { t: "Delivery and billing", items: ["Deliveries and shipping", "Billing plans", "Invoice outputs and e-invoicing", "Returns and credit memos"] },
        { t: "Integration", items: ["Account determination", "Supplier portals", "EDI with customers", "Warehouse systems"] },
      ],
    },
    approach: {
      h2: ["How we deliver", "MM and SD."],
      intro: "Process first, then data, then configuration.",
      steps: [
        { t: "Follow the material", d: "Requisition to payment and order to cash, walked through with the people who do it.", w: "1–3 weeks" },
        { t: "Fix the data model", d: "Material, Business Partner and pricing structures agreed and cleaned.", w: "3–6 weeks" },
        { t: "Configure", d: "Processes, approvals, outputs and integration to finance.", w: "2–4 months" },
        { t: "Test end to end", d: "From order to cash receipt, with finance checking every posting.", w: "3–5 weeks" },
        { t: "Go live", d: "Stock counts, open orders migrated and on-site support.", w: "2–4 weeks" },
      ],
    },
    industries: [
      { slug: "construction", note: "Site stores, subcontracting and project material." },
      { slug: "manufacturing", note: "Planning, batches and distribution." },
      { slug: "utilities", note: "Spares and maintenance material." },
      { slug: "oil-and-gas", note: "Long-lead items and vendor contracts." },
    ],
    faqs: [
      { q: "What is MRP Live?", a: "MRP Live is the S/4HANA version of material requirements planning, which runs on the database and is fast enough to run more often, so planners work with current shortages." },
      { q: "Can purchase orders be approved on a phone?", a: "Yes. Release strategies or flexible workflow send approvals to the Fiori inbox, which works on mobile." },
      { q: "Do vendors and customers change in S/4HANA?", a: "Yes. Both become Business Partners. A conversion includes the customer-vendor integration step, which we plan and test with your data." },
      { q: "Can you connect supplier or customer portals?", a: "Yes, through SAP BTP Integration Suite, EDI or APIs, depending on what your partners support." },
    ],
    related: ["s4hana", "fico", "btp", "eppm"],
  },

  /* ───────────────────────────── SuccessFactors ───────────────────────────── */
  {
    slug: "successfactors", kind: "solution", name: "SAP SuccessFactors", topic: "successfactors",
    seo: {
      title: "SAP SuccessFactors Consulting for the GCC | SaiSatwik",
      description: "SAP SuccessFactors Employee Central, Recruiting and payroll integration with Saudization (Nitaqat), Iqama, GOSI and WPS built in. Implementation and support across the GCC.",
    },
    hero: {
      eyebrow: "SAP SuccessFactors",
      h1: ["Your workforce, Saudization", "and approvals in one place."],
      sub: "We implement SAP SuccessFactors for employers in Saudi Arabia, the UAE and Qatar, with the local rules (Nitaqat, Iqama renewals, GOSI and WPS) designed in rather than tracked in a side spreadsheet.",
      cta: "Talk to a SuccessFactors consultant",
      facts: [{ v: "Employee Central", l: "The core HR record" }, { v: "Nitaqat", l: "Saudization tracked as you hire" }, { v: "Cloud", l: "Two releases a year from SAP" }],
      screen: "workforce", url: "performancemanager.successfactors.eu",
    },
    problems: {
      h2: ["In the GCC, HR is", "a compliance function."],
      intro: "Expatriate-heavy workforces bring permits, quotas and visa costs that generic HR systems leave to spreadsheets.",
      items: [
        { p: "Iqama and visa expiries are tracked in a spreadsheet, and fines arrive anyway.", o: "Expiry dates on the employee record, with reminders and tasks before they lapse." },
        { p: "Nobody knows the Nitaqat impact of a hire until after the offer.", o: "Saudization impact shown on the requisition and candidate, before the decision." },
        { p: "Payroll is fed by email and Excel from HR.", o: "Employee data integrated with payroll, whether SAP Employee Central Payroll or a local provider." },
        { p: "Managers cannot see their own teams without asking HR.", o: "Self-service for employees and managers, with approvals on mobile." },
      ],
    },
    screens: {
      h2: ["What HR, managers", "and employees see."],
      intro: "SuccessFactors uses SAP's Horizon design. These screens are configured for a Saudi employer.",
      items: [
        { key: "workforce", url: "performancemanager.successfactors.eu", tag: "Workforce", title: "Headcount, Saudization and approvals.", body: "HR's home page shows headcount by entity, Nitaqat band, pending approvals and the expiries due this month.", points: ["Headcount by entity and site", "Nitaqat band and trend", "Pending approvals"] },
        { key: "sf-employee", url: "performancemanager.successfactors.eu/sf/liveprofile", tag: "People Profile", title: "One employee record, including the local fields.", body: "Employee Central holds job, pay and personal data alongside Iqama, GOSI and Nitaqat category, maintained once and used everywhere.", points: ["Job and compensation history", "Iqama and visa expiries", "GOSI registration"] },
        { key: "sf-recruiting", url: "performancemanager.successfactors.eu/sf/recruiting", tag: "Recruiting", title: "Hiring, with the quota impact up front.", body: "Requisitions show applicants by stage, interview schedules and how each hire would move your Saudization percentage.", points: ["Pipeline by stage", "Interview scheduling", "Nitaqat impact per hire"] },
      ],
    },
    scope: {
      h2: ["What we", "implement."],
      intro: "Start with the core HR record and add modules as you need them.",
      groups: [
        { t: "Core HR", items: ["Employee Central", "Organisation and positions", "Country-specific fields for KSA, UAE, Qatar", "Document management"] },
        { t: "Talent", items: ["Recruiting and onboarding", "Performance and goals", "Learning", "Succession"] },
        { t: "Pay", items: ["Compensation planning", "Employee Central Payroll", "Integration to local payroll", "WPS files"] },
        { t: "Local compliance", items: ["Nitaqat reporting", "Iqama, visa and permit tracking", "GOSI", "Qiwa and Mudad data exchange support"] },
        { t: "Time", items: ["Time off and leave rules", "Hijri and Gregorian calendars", "Working-week rules", "Ramadan schedules"] },
        { t: "Integration", items: ["SAP S/4HANA cost centres", "Identity and SSO", "Integration Center and BTP", "Reporting and People Analytics"] },
      ],
    },
    approach: {
      h2: ["How a SuccessFactors", "rollout runs."],
      intro: "Cloud projects move in short cycles. We configure, show you, and adjust.",
      steps: [
        { t: "Prepare", d: "Scope, data and the local rules for each country.", w: "2–3 weeks" },
        { t: "Configure in iterations", d: "Two or three build cycles, each reviewed by HR.", w: "6–10 weeks" },
        { t: "Migrate and integrate", d: "Employee data loaded, payroll and S/4HANA connected.", w: "3–5 weeks" },
        { t: "Test and train", d: "HR, managers and employees tested and trained by role.", w: "3–4 weeks" },
        { t: "Go live and release support", d: "Go live, then review each SAP release for what it changes.", w: "Ongoing" },
      ],
    },
    industries: [
      { slug: "construction", note: "Large expatriate workforces across sites." },
      { slug: "oil-and-gas", note: "Rotations, certifications and contractors." },
      { slug: "public-sector", note: "Grades, positions and approvals." },
      { slug: "utilities", note: "Field teams and shift patterns." },
    ],
    faqs: [
      { q: "Does SuccessFactors handle Saudi-specific requirements?", a: "SAP provides country localisation for Saudi Arabia. Items such as Nitaqat tracking and Iqama expiries are configured on top with custom fields, rules and reports, which is where most of our design work goes." },
      { q: "Can we keep our local payroll provider?", a: "Yes. Employee Central integrates with third-party payroll. You can also use SAP Employee Central Payroll, which supports Saudi Arabia and the UAE." },
      { q: "How often does SuccessFactors change?", a: "SAP releases updates twice a year. We review each release against your configuration and test the features you use." },
      { q: "Is the data hosted in the region?", a: "SAP operates SuccessFactors data centres in several regions, including options in the Middle East. Where data must stay in-country, we confirm availability with SAP during planning." },
    ],
    related: ["peoplesoft-migration", "btp", "s4hana", "support-ams"],
  },

  /* ───────────────────────────── BTP ───────────────────────────── */
  {
    slug: "btp", kind: "solution", name: "SAP BTP", topic: "btp",
    seo: {
      title: "SAP BTP Consulting: Integration, Extensions & Apps | SaiSatwik",
      description: "SAP Business Technology Platform consultants: Integration Suite, CAP and Fiori apps, Build Work Zone and Cloud Connector, keeping your S/4HANA core clean.",
    },
    hero: {
      eyebrow: "SAP Business Technology Platform",
      h1: ["Connect and extend SAP", "without touching the core."],
      sub: "SAP BTP is where integrations and custom apps should live in an S/4HANA landscape. We set up the platform properly, then build what your business needs on it.",
      cta: "Talk to a BTP consultant",
      facts: [{ v: "Integration Suite", l: "APIs, flows and monitoring" }, { v: "CAP + Fiori", l: "Apps that look and behave like SAP" }, { v: "Clean core", l: "Upgrades without regression" }],
      screen: "btp-cockpit", url: "cockpit.eu10.hana.ondemand.com",
    },
    problems: {
      h2: ["Every modification inside SAP", "is a cost at the next upgrade."],
      intro: "Years of custom code and point-to-point interfaces are why upgrades take months. BTP gives them somewhere else to live.",
      items: [
        { p: "Interfaces are scattered across file drops, scripts and old middleware nobody owns.", o: "Integrations on SAP Integration Suite, documented and monitored in one place." },
        { p: "Custom screens were built inside ECC and must be rewritten for S/4HANA.", o: "Extensions on BTP that call S/4HANA through released APIs, unaffected by upgrades." },
        { p: "Failed messages are discovered when a user notices missing data.", o: "Alerts on failures with the payload and error, and a retry button." },
        { p: "Field teams use paper or WhatsApp because SAP is not on their phone.", o: "Mobile-friendly Fiori apps on BTP that write straight back to S/4HANA." },
      ],
    },
    screens: {
      h2: ["The platform,", "and what runs on it."],
      intro: "BTP uses SAP's Horizon design for administration and Fiori for the apps you build.",
      items: [
        { key: "btp-cockpit", url: "cockpit.eu10.hana.ondemand.com", tag: "BTP cockpit", title: "One account, every service and app.", body: "The cockpit shows the services, instances and apps in each subaccount, the Cloud Connector to on-premise systems, and entitlement usage.", points: ["Subaccounts per environment", "Service instances and subscriptions", "Entitlements and usage"] },
        { key: "integration-monitor", url: "alrimal-prod.integrationsuite.cfapps.eu10.hana.ondemand.com", tag: "Integration Suite", title: "Every message, and why one failed.", body: "Monitor Message Processing lists each integration run with its status, duration and business key, and shows the error and steps for failures.", points: ["Status per message", "Error detail and payload", "Retry and alerting"] },
        { key: "site-inspections", url: "alrimal.launchpad.cfapps.eu10.hana.ondemand.com", tag: "Custom app", title: "A business app built on BTP.", body: "A site inspection app in the customer's launchpad: checklists, photos and non-conformances, synced to S/4HANA quality notifications.", points: ["CAP service and Fiori elements UI", "Works on tablets on site", "Posts to S/4HANA via APIs"] },
      ],
    },
    scope: {
      h2: ["What we build", "on BTP."],
      intro: "Platform setup first, then integrations and apps.",
      groups: [
        { t: "Platform", items: ["Global account and subaccounts", "Identity and roles", "Cloud Connector", "Transport and CI/CD"] },
        { t: "Integration", items: ["Cloud Integration flows", "API Management", "Event Mesh", "Migration from PI/PO"] },
        { t: "Apps", items: ["CAP services (Node.js or Java)", "Fiori elements and SAPUI5", "SAP Build Apps", "Mobile-ready UIs"] },
        { t: "Automation", items: ["SAP Build Process Automation", "Workflows and approvals", "Document capture", "Bots for repetitive tasks"] },
        { t: "Data", items: ["SAP HANA Cloud", "SAP Datasphere", "Analytics Cloud connections", "Data replication"] },
        { t: "Experience", items: ["SAP Build Work Zone", "Launchpad for cloud and on-premise apps", "Single sign-on", "Mobile access"] },
      ],
    },
    approach: {
      h2: ["How we deliver", "on BTP."],
      intro: "A small, well-governed platform first. Then one app or interface at a time.",
      steps: [
        { t: "Platform foundation", d: "Accounts, environments, identity, connectivity and transport set up once.", w: "2–3 weeks" },
        { t: "Inventory", d: "Interfaces and custom code listed, with a decision for each: keep, move to BTP, or retire.", w: "2–4 weeks" },
        { t: "Build in increments", d: "Each integration or app delivered, tested and handed over in short sprints.", w: "2–6 weeks each" },
        { t: "Operate", d: "Monitoring, alerting and runbooks; we can support it or train your team.", w: "Ongoing" },
      ],
    },
    industries: [
      { slug: "construction", note: "Site apps and subcontractor portals." },
      { slug: "oil-and-gas", note: "Integration with engineering and maintenance systems." },
      { slug: "public-sector", note: "Citizen and supplier portals on SAP data." },
      { slug: "manufacturing", note: "Shop-floor and IoT data into S/4HANA." },
    ],
    faqs: [
      { q: "What does 'clean core' mean?", a: "Keeping S/4HANA as close to standard as possible and building extensions outside it, using released APIs, so that upgrades do not break custom code." },
      { q: "Do we need BTP if we have S/4HANA on-premise?", a: "Not necessarily, but most companies end up needing it for cloud integrations (SuccessFactors, Ariba, e-invoicing) and new apps. RISE with SAP includes BTP credits." },
      { q: "Can you move our interfaces off SAP PI/PO?", a: "Yes. SAP PO 7.5 mainstream maintenance ends in 2027. We migrate interfaces to Integration Suite, using SAP's migration tooling where it helps." },
      { q: "How is BTP licensed?", a: "Through a consumption-based (credits) contract or subscriptions to specific services. We size what you need before you buy." },
    ],
    related: ["extensions-app-development", "s4hana", "rise-grow-with-sap", "drc"],
  },

  /* ───────────────────────────── SAC ───────────────────────────── */
  {
    slug: "analytics-cloud", kind: "solution", name: "SAP Analytics Cloud", topic: "sac",
    seo: {
      title: "SAP Analytics Cloud: Reporting, Planning & Forecasting | SaiSatwik",
      description: "SAP Analytics Cloud consultants: live dashboards on S/4HANA, budgeting and forecasting in one tool, for finance and project-based businesses in the GCC and India.",
    },
    hero: {
      eyebrow: "SAP Analytics Cloud",
      h1: ["Report, plan and forecast", "in the same place."],
      sub: "SAP Analytics Cloud reads S/4HANA live for dashboards and holds budgets and forecasts in the same models. We build the stories management uses and the planning process finance runs.",
      cta: "Talk to an SAC consultant",
      facts: [{ v: "Live", l: "Connection to S/4HANA data" }, { v: "Versions", l: "Actual, budget and forecasts" }, { v: "One tool", l: "BI, planning and predictive" }],
      screen: "sac-story", url: "alrimal.eu10.hcs.cloud.sap/sap/fpa/ui",
    },
    problems: {
      h2: ["Budgets in Excel, actuals in SAP,", "and a week to compare them."],
      intro: "Most finance teams already have the data. The work is in moving it between files.",
      items: [
        { p: "Management packs are rebuilt by hand every month.", o: "Stories that refresh from S/4HANA, with the same numbers the ledger shows." },
        { p: "The budget is a workbook with forty tabs and one owner.", o: "Planning models with versions, input forms, workflows and an audit trail." },
        { p: "Forecasts ignore what projects already know.", o: "Forecasts seeded from project backlog and progress in S/4HANA, then adjusted." },
        { p: "Every department has its own definition of margin.", o: "One model and one set of measures, used by every report." },
      ],
    },
    screens: {
      h2: ["What management and", "finance will use."],
      intro: "Analytics Cloud runs in the browser. These are a dashboard story and a planning table.",
      items: [
        { key: "sac-story", url: "alrimal.eu10.hcs.cloud.sap/sap/fpa/ui/app.html#/story", tag: "Story", title: "The group's performance on one page.", body: "KPIs, revenue against budget, cost by category, cash and project overruns, live on S/4HANA and filtered by company or region.", points: ["Live data, no extracts", "Filters and drill-down", "Comments and bookmarks"] },
        { key: "sac-planning", url: "alrimal.eu10.hcs.cloud.sap/sap/fpa/ui/app.html#/planning", tag: "Planning", title: "Budget and forecast without the workbook.", body: "Planners enter figures in a planning table, see the variance to budget immediately and publish when ready. Data actions copy actuals or backlog in.", points: ["Private and public versions", "Data actions and allocations", "Audit trail of changes"] },
      ],
    },
    scope: {
      h2: ["What we", "deliver."],
      intro: "Reporting first, planning when you are ready.",
      groups: [
        { t: "Reporting", items: ["Executive and management stories", "Project and portfolio dashboards", "Mobile views", "Scheduled publications"] },
        { t: "Planning", items: ["Budgeting and forecasting", "Headcount and payroll planning", "Capex planning", "Project revenue and cost forecasts"] },
        { t: "Data", items: ["Live connection to S/4HANA", "Import from other sources", "SAP Datasphere models", "Data quality checks"] },
        { t: "Analytics", items: ["Predictive forecasts", "Smart insights", "What-if scenarios", "Variance analysis"] },
        { t: "Governance", items: ["Roles and data access", "Model and story standards", "Calendar and workflow", "Training for report builders"] },
      ],
    },
    approach: {
      h2: ["How we roll out", "Analytics Cloud."],
      intro: "One useful story fast, then the planning process.",
      steps: [
        { t: "Agree the measures", d: "Which numbers management uses, and how each is defined.", w: "1–2 weeks" },
        { t: "Connect and model", d: "Live connection or import, and the models behind the stories.", w: "2–4 weeks" },
        { t: "Build the first stories", d: "Executive and project dashboards reviewed with the people who will use them.", w: "2–4 weeks" },
        { t: "Planning cycle", d: "Budget and forecast models, input forms and workflow, ready for your next cycle.", w: "6–10 weeks" },
      ],
    },
    industries: [
      { slug: "construction", note: "Backlog, project margin and cash forecasts." },
      { slug: "oil-and-gas", note: "Capex and production planning." },
      { slug: "public-sector", note: "Budget preparation and monitoring." },
      { slug: "manufacturing", note: "Sales and operations planning." },
    ],
    faqs: [
      { q: "Live connection or import?", a: "A live connection reads S/4HANA directly, so figures are always current and data stays in SAP. Planning needs imported data in SAC models. Most customers use both." },
      { q: "Can SAC replace our Excel budget?", a: "Yes, and you can keep working in Excel through the SAP Analytics Cloud add-in if your planners prefer it, with data saved to the same models." },
      { q: "Does SAC work without S/4HANA?", a: "Yes. It connects to other databases, files and SAP systems such as BW. It works best with SAP sources." },
      { q: "How is it licensed?", a: "Per user, with different licences for viewing, building and planning. We help you size the mix." },
    ],
    related: ["fico", "eppm", "s4hana", "btp"],
  },

  /* ───────────────────────────── B1 ───────────────────────────── */
  {
    slug: "b1", kind: "solution", name: "SAP Business One", topic: "b1",
    seo: {
      title: "SAP Business One Implementation for Growing Companies | SaiSatwik",
      description: "SAP Business One consultants for small and mid-sized companies in the GCC and India: finance, sales, purchasing, inventory and VAT in one system, live in weeks.",
    },
    hero: {
      eyebrow: "SAP Business One",
      h1: ["One system for a growing company,", "live in weeks, not years."],
      sub: "SAP Business One brings accounting, sales, purchasing, inventory and reporting into one application for companies that have outgrown spreadsheets and entry-level accounting software.",
      cta: "Talk to a Business One consultant",
      facts: [{ v: "SMB", l: "Built for small and mid-sized firms" }, { v: "HANA or SQL", l: "Database options" }, { v: "VAT ready", l: "GCC and India localisations" }],
      screen: "b1-sales-order", url: "SAP Business One · Gulf Build Supplies LLC",
    },
    problems: {
      h2: ["When the business outgrows", "the accounting package."],
      intro: "Growth exposes the gaps between the books, the warehouse and the sales team.",
      items: [
        { p: "Sales, stock and accounts are in three systems that never agree.", o: "One database: a sales order reserves stock, the delivery moves it and the invoice posts to the ledger." },
        { p: "Nobody knows real stock until the monthly count.", o: "Stock by warehouse, batch or serial number, updated with every movement." },
        { p: "Customers exceed their credit limits before anyone notices.", o: "Credit limits checked on the order, with approvals when they are exceeded." },
        { p: "Reports take a day of exports.", o: "Dashboards and reports in Business One, and Excel when you want it." },
      ],
    },
    screens: {
      h2: ["What your team", "will use every day."],
      intro: "Business One has its own desktop and web client. These are its most-used screens.",
      items: [
        { key: "b1-sales-order", url: "SAP Business One · Sales Order", tag: "Sales order", title: "Orders that know your stock and your prices.", body: "Sales orders pull customer prices, check stock and credit, and copy to delivery and invoice without re-typing.", points: ["Copy from quotation, copy to delivery", "Price lists and discounts", "VAT calculated per line"] },
        { key: "b1-cockpit", url: "SAP Business One · Cockpit", tag: "Cockpit", title: "The day's numbers when you log in.", body: "The cockpit shows sales against target, receivables, stock value, counts of open documents and alerts that need action.", points: ["KPI and chart widgets", "Open document counts", "Approval and stock alerts"] },
      ],
    },
    scope: {
      h2: ["What Business One", "covers."],
      intro: "Standard modules, configured for how you trade.",
      groups: [
        { t: "Financials", items: ["Chart of accounts and journals", "Banking and reconciliation", "Budgets and cost centres", "VAT returns"] },
        { t: "Sales and CRM", items: ["Quotations to invoices", "Price lists and discounts", "Opportunities", "Service calls"] },
        { t: "Purchasing", items: ["Purchase orders and receipts", "Landed costs", "Vendor invoices", "Approvals"] },
        { t: "Inventory", items: ["Multiple warehouses", "Batches and serial numbers", "Stock transfers and counts", "Bills of materials"] },
        { t: "Reporting", items: ["Cockpit and dashboards", "Crystal Reports layouts", "Excel reporting", "Alerts"] },
        { t: "Extensions", items: ["E-invoicing connectors", "E-commerce integration", "Mobile apps", "Add-ons"] },
      ],
    },
    approach: {
      h2: ["A Business One", "project."],
      intro: "Short and practical. Most companies go live in two to four months.",
      steps: [
        { t: "Workshop", d: "How you buy, stock, sell and account, and what reports you need.", w: "1–2 weeks" },
        { t: "Configure", d: "Company setup, master data templates, documents and approvals.", w: "3–6 weeks" },
        { t: "Load data", d: "Customers, vendors, items, opening stock and balances.", w: "1–3 weeks" },
        { t: "Train and test", d: "Each team trained on its own documents, with a trial run.", w: "2–3 weeks" },
        { t: "Go live", d: "Cut over at a period start, with support on site or remote.", w: "2–4 weeks" },
      ],
    },
    industries: [
      { slug: "construction", note: "Building-material traders and specialist contractors." },
      { slug: "manufacturing", note: "Light manufacturing and assembly." },
    ],
    faqs: [
      { q: "Is Business One the same as S/4HANA?", a: "No. Business One is a separate SAP product for small and mid-sized companies. It is simpler, faster to implement and priced for smaller teams." },
      { q: "When should we choose S/4HANA instead?", a: "When you have many legal entities, complex project accounting, manufacturing at scale or several hundred users. We will say so if you are close to that line." },
      { q: "Can Business One handle ZATCA e-invoicing?", a: "Yes, through SAP's localisation and certified add-ons for Saudi Arabia. We confirm the right option for your version." },
      { q: "Can it run in the cloud?", a: "Yes. Business One can be hosted by a cloud provider and used through the desktop or web client." },
    ],
    related: ["s4hana", "fico", "mm-sd", "support-ams"],
  },
];
