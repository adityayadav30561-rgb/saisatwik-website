import type { Head, ScreenStep } from "@/content/sap-pages";
import type { ScreenKey } from "@/components/sap/catalog";

const F = "s4.alrimal.sa/ui#";
const GUI = "SAP GUI · S4P (100) · ";

export type IndustryPage = {
  slug: string;
  name: string;
  icon: string;
  tint: string;
  /** Contact form topic the CTAs preselect. */
  topic: string;
  seo: { title: string; description: string };
  hero: { eyebrow: string; h1: Head; sub: string; img: string; alt: string; chips: { k: string; v: string; tone?: "pos" | "warn" | "neg" }[]; screen: ScreenKey };
  /** Short context facts: regulation, programmes and ways of working, never invented market numbers. */
  facts: { v: string; l: string }[];
  challenges: { h2: Head; intro: string; items: { icon: string; t: string; d: string }[] };
  /** The industry's value chain, with the SAP modules that carry each step. */
  flow: { h2: Head; intro: string; steps: { t: string; d: string; sap: string[] }[] };
  screens: { h2: Head; intro: string; items: ScreenStep[] };
  solutions: { slug: string; why: string }[];
  band: { img: string; alt: string; line: string; by: string };
  faqs: { q: string; a: string }[];
};

export const INDUSTRY_PAGES: IndustryPage[] = [
  /* ───────────────────────────── Construction ───────────────────────────── */
  {
    slug: "construction", name: "Construction", icon: "crane", tint: "#f59e0b", topic: "eppm",
    seo: {
      title: "SAP for Construction & Contracting Companies | SaiSatwik",
      description: "SAP for contractors and developers in Saudi Arabia, the UAE, Qatar and India: project controls, subcontract billing, plant and equipment, ZATCA e-invoicing and a site-based workforce.",
    },
    hero: {
      eyebrow: "Construction & contracting",
      h1: ["Margin is won or lost", "between the site and the ledger."],
      sub: "We set up SAP for contractors and developers so that every package, subcontract, invoice and site hour lands on the right WBS element, and project teams see their margin while there is still time to protect it.",
      img: "/industries/construction-crew.webp", alt: "Site engineers in hard hats walking a large concrete slab",
      chips: [{ k: "CPI", v: "0.92", tone: "warn" }, { k: "Progress invoice", v: "Cleared by ZATCA", tone: "pos" }, { k: "Subcontract claims", v: "6 awaiting approval" }],
      screen: "project-cost",
    },
    facts: [{ v: "Giga-projects", l: "Vision 2030 programmes driving demand in KSA" }, { v: "ZATCA Phase 2", l: "Progress invoices cleared in real time" }, { v: "Nitaqat", l: "Saudization quotas across site workforces" }],
    challenges: {
      h2: ["Where contractors", "lose control."],
      intro: "The work is on site; the numbers are in five systems. These are the gaps we see most often.",
      items: [
        { icon: "coin", t: "Margin seen too late", d: "Cost-to-complete is rebuilt in Excel at month-end, after overruns are already committed." },
        { icon: "doc", t: "Subcontract billing by email", d: "Claims, variations and retentions are tracked outside the ERP, so liabilities are understated." },
        { icon: "truck", t: "Plant and equipment", d: "Owned and hired equipment is not charged to projects consistently, so job costs are wrong." },
        { icon: "users", t: "A mobile, regulated workforce", d: "Timesheets, Iqama renewals and Saudization are managed across many sites and camps." },
        { icon: "box", t: "Material on site", d: "Site stores and direct deliveries are not booked, so stock and project cost both drift." },
        { icon: "shield", t: "Compliance at volume", d: "Every progress invoice, credit note and retention release must be cleared with ZATCA." },
      ],
    },
    flow: {
      h2: ["One project,", "from tender to handover."],
      intro: "The same project number carries every step, so cost, revenue and progress always reconcile.",
      steps: [
        { t: "Tender", d: "Estimate, risk and bid approval.", sap: ["EPPM portfolio", "Cost estimate"] },
        { t: "Award", d: "Contract, billing plan and budget.", sap: ["PS project", "Sales order"] },
        { t: "Plan", d: "WBS, schedule and resources.", sap: ["PS networks", "Primavera P6"] },
        { t: "Procure", d: "Materials and subcontracts.", sap: ["MM purchasing", "Service entry"] },
        { t: "Build", d: "Progress, timesheets, quality.", sap: ["Confirmations", "BTP site apps"] },
        { t: "Bill", d: "Progress invoices and retentions.", sap: ["SD billing", "DRC e-invoice"] },
        { t: "Close", d: "Revenue recognition and handover.", sap: ["Results analysis", "Asset settlement"] },
      ],
    },
    screens: {
      h2: ["What project, site and", "finance teams see."],
      intro: "The same project, viewed by planning, project controls, site quality and billing.",
      items: [
        { key: "eppm-gantt", url: `${F}Project-planning`, tag: "Planning", title: "The programme, with its critical path.", body: "Phases, packages and milestones with baselines, linked to Primavera where planners use it.", points: ["Baselines and critical path", "Milestones tied to billing", "Primavera P6 integration"] },
        { key: "project-cost", url: `${F}Project-monitor`, tag: "Project controls", title: "Earned value by package.", body: "Planned value, earned value and actual cost per WBS element, with CPI, SPI and estimate at completion.", points: ["CPI and SPI per package", "Estimate at completion", "Alerts below threshold"] },
        { key: "site-inspections", url: "alrimal.launchpad.cfapps.eu10.hana.ondemand.com", tag: "Site quality", title: "Inspections on a tablet, synced to SAP.", body: "Checklists, photos and non-conformances from site, creating quality notifications and back-charges in S/4HANA.", points: ["Checklist templates", "Geotagged photos", "Back-charges to subcontractors"] },
        { key: "edocument", url: `${F}eDocument-display`, tag: "Billing", title: "Progress invoices, cleared.", body: "Each progress invoice becomes a signed e-invoice, cleared by ZATCA and stamped with its QR code.", points: ["Clearance in seconds", "Retentions and credit notes", "Rejections routed to billing"] },
      ],
    },
    solutions: [
      { slug: "eppm", why: "Portfolio, schedule and earned value for every project." },
      { slug: "ps", why: "WBS costing, budgets, WIP and settlement." },
      { slug: "drc", why: "ZATCA clearance for progress invoices and retentions." },
      { slug: "mm-sd", why: "Site stores, subcontracts and service entry." },
      { slug: "successfactors", why: "Site workforce, Iqama and Nitaqat." },
      { slug: "btp", why: "Inspection, permit and subcontractor apps." },
    ],
    band: { img: "/industries/construction-site.webp", alt: "Aerial view of workers placing rebar on a construction deck", line: "Every claim, delivery and timesheet should land on a WBS element the day it happens. Then margin is a report, not a reconciliation.", by: "How we design SAP for contractors" },
    faqs: [
      { q: "Can SAP handle subcontractor retentions and advance payments?", a: "Yes. Down payments, retentions and their release are handled in purchasing and accounts payable, linked to the subcontract and the WBS, so liabilities are visible per project." },
      { q: "Do we need EPPM, or is Project System enough?", a: "Project System covers project costing, budgets and billing. EPPM adds portfolio management and richer scheduling. Many contractors start with PS and add EPPM when they need portfolio-level decisions." },
      { q: "How are progress invoices handled under ZATCA Phase 2?", a: "Progress invoices are standard tax invoices, so they must be cleared by ZATCA before they are issued. With SAP DRC this happens automatically when the billing document is created." },
      { q: "Can site teams use SAP without training on SAP GUI?", a: "Yes. Site engineers usually work in simple Fiori or BTP apps on tablets: confirmations, inspections, material requests. The full SAP screens are for project controls and finance." },
    ],
  },

  /* ───────────────────────────── Oil & Gas ───────────────────────────── */
  {
    slug: "oil-and-gas", name: "Oil & Gas", icon: "oil", tint: "#0ea5e9", topic: "eppm",
    seo: {
      title: "SAP for Oil & Gas: Capex, Turnarounds & JV Accounting | SaiSatwik",
      description: "SAP for oil and gas operators and service companies in the GCC: capital project portfolios, turnarounds, maintenance, joint venture accounting and local content reporting.",
    },
    hero: {
      eyebrow: "Oil & Gas",
      h1: ["Capital discipline,", "from AFE to asset."],
      sub: "We help operators and service companies run capital projects, turnarounds and maintenance in SAP, with costs split correctly between partners and every asset traceable to the project that built it.",
      img: "/industries/oil-and-gas.webp", alt: "Refinery lit up at night, reflected in the water",
      chips: [{ k: "AFE RMD-2601", v: "86% committed", tone: "warn" }, { k: "Turnaround", v: "Day 12 of 28" }, { k: "JV billing", v: "Cash call issued", tone: "pos" }],
      screen: "portfolio-items",
    },
    facts: [{ v: "Capex portfolios", l: "Approval, budget and execution in one system" }, { v: "JV accounting", l: "Costs split and billed to partners" }, { v: "Local content", l: "Spend tracked for IKTVA-style reporting" }],
    challenges: {
      h2: ["Big budgets,", "thin visibility."],
      intro: "Capital and maintenance spend is large, long-running and shared with partners. Small errors compound.",
      items: [
        { icon: "coin", t: "AFEs outside the ERP", d: "Authorisations for expenditure are approved on paper and tracked in spreadsheets, so commitments exceed approvals." },
        { icon: "calendar", t: "Turnarounds", d: "Thousands of work orders, contractors and materials must be planned and closed in a fixed window." },
        { icon: "scale", t: "Partner cost sharing", d: "Joint venture costs are allocated and billed manually, delaying cash calls and partner reporting." },
        { icon: "wrench", t: "Maintenance and integrity", d: "Inspection results and maintenance history are not linked to the asset register." },
        { icon: "box", t: "Long-lead materials", d: "Critical spares and long-lead items are ordered late or duplicated across sites." },
        { icon: "globe", t: "Local content", d: "Local spend has to be evidenced by supplier and category for in-country value programmes." },
      ],
    },
    flow: {
      h2: ["From capital approval", "to producing asset."],
      intro: "Capital projects and maintenance share one asset register, one supplier base and one ledger.",
      steps: [
        { t: "Approve", d: "Business case and AFE.", sap: ["EPPM portfolio", "Approval workflow"] },
        { t: "Budget", d: "Budget release and control.", sap: ["PS budget", "Availability control"] },
        { t: "Procure", d: "Long-lead items and contracts.", sap: ["MM contracts", "MRP"] },
        { t: "Execute", d: "Construction and turnarounds.", sap: ["PS networks", "PM work orders"] },
        { t: "Share", d: "Partner costs and cash calls.", sap: ["JV accounting", "FI billing"] },
        { t: "Capitalise", d: "Assets created from the project.", sap: ["AuC settlement", "Asset accounting"] },
      ],
    },
    screens: {
      h2: ["What capital and", "project teams see."],
      intro: "Portfolio decisions, project costs to the document, and material availability for the work ahead.",
      items: [
        { key: "portfolio-items", url: `${F}PortfolioItem-manage`, tag: "Capital portfolio", title: "Which projects get funded.", body: "Proposals ranked by strategic fit, budget and phase, with forecasts that update from execution.", points: ["Buckets by asset or business unit", "Decision points", "Budget versus forecast"] },
        { key: "project-cost", url: `${F}Project-monitor`, tag: "Cost control", title: "Spend against the AFE.", body: "Budget, commitments and actuals by WBS, with earned value and estimate at completion.", points: ["Commitments against approval", "CPI and SPI", "Estimate at completion"] },
        { key: "gui-cost-line-items", url: `${GUI}CJI3`, tag: "Line items", title: "Every cost, traceable.", body: "Actual costs by WBS and cost element with drill-down to the purchase order, invoice or timesheet: what partners and auditors ask for.", points: ["Subtotals by WBS", "Drill to source document", "Partner-ready layouts"] },
        { key: "material-coverage", url: `${F}MaterialCoverage-monitor`, tag: "Materials", title: "Shortages before the shutdown.", body: "Days of supply and shortage dates per material and plant, so long-lead items are expedited in time.", points: ["Days of supply", "Shortage date", "Expedite actions"] },
      ],
    },
    solutions: [
      { slug: "eppm", why: "Capex portfolios, AFEs and project execution." },
      { slug: "s4hana", why: "Maintenance, procurement and finance on one core." },
      { slug: "fico", why: "Asset accounting and partner cost allocation." },
      { slug: "mm-sd", why: "Contracts, long-lead items and spares." },
      { slug: "analytics-cloud", why: "Capex planning and portfolio dashboards." },
      { slug: "support-ams", why: "Round-the-clock support for operations." },
    ],
    band: { img: "/industries/oil-and-gas-plant.webp", alt: "Pipework and pumps inside a processing plant", line: "The asset you operate in ten years is built from the project you account for today. We make sure the two stay connected.", by: "How we design SAP for oil and gas" },
    faqs: [
      { q: "Does SAP support joint venture accounting?", a: "Yes. SAP Joint Venture Accounting allocates costs to partners by equity share, generates cash calls and partner billing, and is available in S/4HANA." },
      { q: "Can AFEs be managed in SAP?", a: "Yes. AFEs are typically modelled as portfolio items or investment measures with approval workflow, then executed as projects with budget control against the approved amount." },
      { q: "Can turnarounds be planned in SAP?", a: "Turnarounds are usually managed as projects with plant maintenance work orders assigned, so scope, cost and progress are tracked together. Detailed scheduling can stay in Primavera with an integration." },
      { q: "Do you work with service companies as well as operators?", a: "Yes. Service and EPC companies use the same project, procurement and billing capabilities, with customer-facing project billing in place of partner billing." },
    ],
  },

  /* ───────────────────────────── Public sector ───────────────────────────── */
  {
    slug: "public-sector", name: "Public Sector", icon: "gov", tint: "#6366f1", topic: "consultation",
    seo: {
      title: "SAP for Government & Public Sector Entities | SaiSatwik",
      description: "SAP for government entities and public authorities in the GCC: budget control with Funds Management, programme governance, procurement, HR and transparent reporting.",
    },
    hero: {
      eyebrow: "Public sector",
      h1: ["Every riyal", "accounted for, before it is spent."],
      sub: "We implement SAP for ministries, authorities and government-owned companies, so budgets are controlled at commitment, programmes report against their objectives, and audits find a clear trail.",
      img: "/industries/public-sector.webp", alt: "Aerial view of a Gulf city skyline and highways",
      chips: [{ k: "Budget available", v: "SAR 41.2 M" }, { k: "Commitment", v: "Blocked: exceeds budget", tone: "neg" }, { k: "Programme KPI", v: "On track", tone: "pos" }],
      screen: "finance-overview",
    },
    facts: [{ v: "Funds Management", l: "Budget checked at every commitment" }, { v: "Programmes", l: "Spend tied to objectives and KPIs" }, { v: "Arabic & Hijri", l: "Local language and calendars" }],
    challenges: {
      h2: ["Accountability needs", "one version of the truth."],
      intro: "Public entities answer to finance ministries, auditors and the public. The systems have to make that easy.",
      items: [
        { icon: "scale", t: "Budget control after the fact", d: "Overspend is discovered at payment instead of being blocked at the purchase request." },
        { icon: "chart", t: "Programme reporting", d: "Programme managers rebuild progress and spend reports by hand for every steering meeting." },
        { icon: "doc", t: "Procurement transparency", d: "Tender, award and contract records are scattered, making audits slow." },
        { icon: "users", t: "Workforce and grades", d: "Positions, grades and approvals follow civil service rules that generic HR tools do not model." },
        { icon: "link", t: "Government platforms", d: "Data must move to and from national platforms for procurement, payroll and reporting." },
        { icon: "shield", t: "Security and residency", d: "Data classification and residency rules shape where systems can run." },
      ],
    },
    flow: {
      h2: ["From budget law", "to audited accounts."],
      intro: "One budget structure flows from planning through commitment, payment and reporting.",
      steps: [
        { t: "Plan", d: "Budget preparation by programme.", sap: ["SAC planning", "Funds Management"] },
        { t: "Allocate", d: "Budget released to cost centres.", sap: ["Budget entry", "Workflow"] },
        { t: "Commit", d: "Requests and contracts checked.", sap: ["Availability control", "MM purchasing"] },
        { t: "Deliver", d: "Projects and services executed.", sap: ["PS / EPPM", "Service entry"] },
        { t: "Pay", d: "Invoices and payments.", sap: ["Accounts payable", "Payment runs"] },
        { t: "Report", d: "Budget execution and audit.", sap: ["SAC dashboards", "Audit trail"] },
      ],
    },
    screens: {
      h2: ["What finance, programme", "and HR teams see."],
      intro: "Portfolio governance, budget execution, planning and recruitment.",
      items: [
        { key: "portfolio-items", url: `${F}PortfolioItem-manage`, tag: "Programmes", title: "Initiatives ranked and governed.", body: "Programme and project proposals with budget, forecast and strategic alignment, approved through decision points.", points: ["Strategic alignment scores", "Decision points and approvals", "Budget versus forecast"] },
        { key: "finance-overview", url: `${F}Finance-overview`, tag: "Budget execution", title: "Spend against budget, today.", body: "Overview pages show budget consumption, commitments and payables across entities without waiting for month-end.", points: ["Commitments and actuals", "Payables ageing", "Entity comparisons"] },
        { key: "sac-planning", url: "alrimal.eu10.hcs.cloud.sap/sap/fpa/ui/app.html#/planning", tag: "Budget preparation", title: "Next year's budget, built in one model.", body: "Departments enter budget requests in planning tables with versions and workflow; finance consolidates and publishes.", points: ["Versions and approvals", "Allocations", "Audit trail"] },
        { key: "sf-recruiting", url: "performancemanager.successfactors.eu/sf/recruiting", tag: "Recruitment", title: "Hiring with nationalisation targets visible.", body: "Requisitions and candidate pipelines with the impact of each hire on nationalisation targets.", points: ["Pipeline by stage", "Interview scheduling", "Nationalisation impact"] },
      ],
    },
    solutions: [
      { slug: "fico", why: "Funds Management, budget control and reporting." },
      { slug: "eppm", why: "Programme and project governance." },
      { slug: "analytics-cloud", why: "Budget preparation and executive dashboards." },
      { slug: "successfactors", why: "Positions, grades and recruitment." },
      { slug: "s4hana", why: "One core for finance, procurement and assets." },
      { slug: "peoplesoft-migration", why: "Moving entities off legacy ERPs." },
    ],
    band: { img: "/industries/public-sector-towers.webp", alt: "Looking up between glass office towers", line: "Budget control works when the system says no at the right moment: at the request, not at the payment.", by: "How we design SAP for public entities" },
    faqs: [
      { q: "What is SAP Funds Management?", a: "Funds Management (part of SAP's public sector capabilities) records budgets by fund, programme and organisation and checks every commitment and payment against the available budget, warning or blocking when it would be exceeded." },
      { q: "Can SAP work in Arabic with the Hijri calendar?", a: "Yes. SAP supports Arabic user interfaces and outputs, and Hijri dates can be shown and used alongside Gregorian dates where needed." },
      { q: "Can the system integrate with national government platforms?", a: "Yes, through SAP BTP Integration Suite or the platforms' published interfaces. The specific platforms and formats are confirmed during design." },
      { q: "Can SAP be hosted in-country?", a: "Yes. S/4HANA can run on-premise or with in-country cloud providers, and SAP offers regional data centre options. We design the landscape around your data classification rules." },
    ],
  },

  /* ───────────────────────────── Utilities ───────────────────────────── */
  {
    slug: "utilities", name: "Utilities", icon: "bolt", tint: "#10b981", topic: "eppm",
    seo: {
      title: "SAP for Utilities: Capital Works, Assets & Maintenance | SaiSatwik",
      description: "SAP for power, water and renewable energy companies in the GCC: capital works programmes, asset management, maintenance, spares and regulatory reporting.",
    },
    hero: {
      eyebrow: "Utilities",
      h1: ["Networks that are built,", "maintained and paid for on plan."],
      sub: "We help power, water and renewables companies run capital works and maintenance in SAP: programmes of thousands of jobs, assets that last decades, and regulators who expect to see where the money went.",
      img: "/industries/utilities.webp", alt: "Transmission towers and power lines at sunset",
      chips: [{ k: "Feeder upgrade", v: "142 of 180 jobs done", tone: "pos" }, { k: "Transformer spares", v: "Shortage in 9 days", tone: "warn" }, { k: "Planned outages", v: "3 this week" }],
      screen: "network-activities",
    },
    facts: [{ v: "Capital works", l: "Programmes of many similar jobs" }, { v: "Asset lifecycle", l: "From construction to maintenance and renewal" }, { v: "Renewables", l: "Solar and wind build-out across the region" }],
    challenges: {
      h2: ["Thousands of jobs,", "one balance sheet."],
      intro: "Utilities run programmes of many repeatable jobs on assets that last decades, under regulatory scrutiny.",
      items: [
        { icon: "layers", t: "Programme scale", d: "Thousands of small capital jobs are planned and tracked individually, overwhelming project controls." },
        { icon: "wrench", t: "Maintenance backlog", d: "Preventive maintenance slips because work orders, crews and spares are planned separately." },
        { icon: "box", t: "Spares availability", d: "Critical spares run out or are duplicated across depots." },
        { icon: "link", t: "Assets in two places", d: "The GIS shows the network, the ERP shows the ledger, and they disagree." },
        { icon: "gauge", t: "Regulatory reporting", d: "Capex, opex and asset data have to be reported to regulators in their structures." },
        { icon: "leaf", t: "Renewables build-out", d: "New solar and wind projects add EPC contracts, milestones and long-term O&M." },
      ],
    },
    flow: {
      h2: ["From programme", "to maintained asset."],
      intro: "Templates make thousands of jobs manageable; settlement keeps the asset register right.",
      steps: [
        { t: "Plan", d: "Programme and budgets.", sap: ["EPPM portfolio", "SAC planning"] },
        { t: "Design", d: "Job templates and estimates.", sap: ["PS templates", "Easy Cost Planning"] },
        { t: "Build", d: "Crews, contractors, materials.", sap: ["Networks", "MM / service entry"] },
        { t: "Capitalise", d: "Assets created and linked.", sap: ["AuC settlement", "Asset accounting"] },
        { t: "Maintain", d: "Inspections and work orders.", sap: ["PM / EAM", "Mobile apps"] },
        { t: "Report", d: "Regulatory and management.", sap: ["SAC", "Group reporting"] },
      ],
    },
    screens: {
      h2: ["What programme, depot", "and asset teams see."],
      intro: "Programme schedules, field activities, spares and the management view.",
      items: [
        { key: "eppm-gantt", url: `${F}Project-planning`, tag: "Programme", title: "The capital works programme.", body: "Phases and work packages across the programme with baselines, so slippage is visible before outages are booked.", points: ["Programme and project view", "Baselines", "Milestones and outages"] },
        { key: "network-activities", url: `${F}NetworkActivity-displayOverview`, tag: "Field work", title: "Jobs, crews and progress.", body: "Network activities carry dates, work centres and materials; crews confirm progress from the field.", points: ["Crew assignments", "Confirmations", "Material reservations"] },
        { key: "material-coverage", url: `${F}MaterialCoverage-monitor`, tag: "Spares", title: "Spares before the outage.", body: "Days of supply per material and depot, so transformers, cables and fittings are there when the crew is.", points: ["Days of supply by depot", "Shortage dates", "Reorder actions"] },
        { key: "sac-story", url: "alrimal.eu10.hcs.cloud.sap/sap/fpa/ui/app.html#/story", tag: "Management", title: "Capex and performance on one page.", body: "Spend against budget, programme progress and cash, live on S/4HANA data.", points: ["Capex versus budget", "Programme progress", "Cash position"] },
      ],
    },
    solutions: [
      { slug: "eppm", why: "Capital works programmes and job templates." },
      { slug: "ps", why: "Costing and settlement to the asset register." },
      { slug: "s4hana", why: "Maintenance, procurement and finance on one core." },
      { slug: "analytics-cloud", why: "Capex planning and regulatory dashboards." },
      { slug: "btp", why: "Field apps and GIS integration." },
      { slug: "support-ams", why: "Support for always-on operations." },
    ],
    band: { img: "/industries/utilities-solar.webp", alt: "Aerial view of rows of solar panels", line: "A job template designed once is used a thousand times. Getting it right is the biggest lever a utility has in SAP.", by: "How we design SAP for utilities" },
    faqs: [
      { q: "Does this cover customer billing (IS-U)?", a: "Our focus for utilities is capital works, assets, maintenance and finance. Customer billing and meter-to-cash use SAP's utilities industry solution; we can work alongside the team that runs it." },
      { q: "How do you manage thousands of small capital jobs?", a: "With standard project templates, mass creation and simplified progress methods, so each job is light to create and close while still capitalising correctly." },
      { q: "Can SAP connect to our GIS?", a: "Yes. Asset and network data can be synchronised with GIS through integration on SAP BTP, so the network model and the asset register stay aligned." },
      { q: "Do you support renewables developers?", a: "Yes. Solar and wind projects use the same project, procurement and asset capabilities, with EPC milestone billing and long-term O&M contracts." },
    ],
  },

  /* ───────────────────────────── Manufacturing ───────────────────────────── */
  {
    slug: "manufacturing", name: "Manufacturing", icon: "factory", tint: "#ef4444", topic: "s4hana",
    seo: {
      title: "SAP for Manufacturing: Planning, Quality & Costing | SaiSatwik",
      description: "SAP for manufacturers in the GCC and India: production planning, MRP, quality, batch traceability, product costing and distribution on SAP S/4HANA or Business One.",
    },
    hero: {
      eyebrow: "Manufacturing",
      h1: ["Plan to the hour,", "cost to the batch."],
      sub: "We set up SAP for manufacturers so that demand drives the plan, materials arrive before the line needs them, every batch is traceable, and product costs reflect what really happened on the floor.",
      img: "/industries/manufacturing-line.webp", alt: "Robotic arms on a vehicle assembly line",
      chips: [{ k: "MRP Live", v: "Run 4 min ago", tone: "pos" }, { k: "Batch 26-1187", v: "QC hold", tone: "warn" }, { k: "Line 2 OEE", v: "81%" }],
      screen: "material-coverage",
    },
    facts: [{ v: "MRP Live", l: "Planning on current demand and stock" }, { v: "Batch traceability", l: "From raw material to customer" }, { v: "Actual costing", l: "Product margins that match reality" }],
    challenges: {
      h2: ["Most plant problems start", "in planning."],
      intro: "Shortages, overtime and write-offs usually trace back to plans built on stale or incomplete data.",
      items: [
        { icon: "calendar", t: "Plans that do not hold", d: "MRP runs overnight on yesterday's data, so the schedule is wrong by the first shift." },
        { icon: "box", t: "Shortages and excess", d: "Some materials stop the line while others sit in the warehouse for months." },
        { icon: "clipboard", t: "Quality on paper", d: "Inspection results are recorded outside SAP, so holds and releases are slow." },
        { icon: "barcode", t: "Traceability", d: "A customer complaint takes days to trace back to the supplier batch." },
        { icon: "coin", t: "Costs that do not match", d: "Standard costs are not updated, so margins by product are guesswork." },
        { icon: "truck", t: "Distribution", d: "Orders are promised without checking stock and capacity." },
      ],
    },
    flow: {
      h2: ["From forecast", "to delivered order."],
      intro: "Demand, supply, production, quality and cost connected in one plan.",
      steps: [
        { t: "Forecast", d: "Demand and sales plan.", sap: ["SAC planning", "Sales orders"] },
        { t: "Plan", d: "MRP and capacity.", sap: ["MRP Live", "PP/DS"] },
        { t: "Buy", d: "Materials and suppliers.", sap: ["MM purchasing", "Coverage"] },
        { t: "Make", d: "Production and confirmations.", sap: ["PP orders", "Shop floor apps"] },
        { t: "Check", d: "Inspection and release.", sap: ["QM lots", "Batch management"] },
        { t: "Ship", d: "Delivery and billing.", sap: ["SD delivery", "E-invoicing"] },
        { t: "Cost", d: "Variances and margins.", sap: ["Product costing", "Margin analysis"] },
      ],
    },
    screens: {
      h2: ["What planners, buyers", "and sales see."],
      intro: "Coverage, master data, sales and the plan for next year.",
      items: [
        { key: "material-coverage", url: `${F}MaterialCoverage-monitor`, tag: "Planning", title: "What will run out first.", body: "Days of supply and shortage dates per material and plant, from MRP Live, with actions to reschedule or expedite.", points: ["Days of supply", "Shortage dates", "Reschedule and expedite"] },
        { key: "gui-material", url: `${GUI}MM02`, tag: "Master data", title: "Materials that drive the plan.", body: "MRP, purchasing, quality and costing views per material, maintained to standards so planning works.", points: ["MRP parameters", "Quality and batch settings", "Costing views"] },
        { key: "sales-orders", url: `${F}SalesOrder-manage`, tag: "Sales", title: "Orders with delivery status in view.", body: "Sales orders with availability, credit and delivery status, so promises match what the plant can make.", points: ["Availability check", "Credit blocks", "Delivery status"] },
        { key: "sac-planning", url: "alrimal.eu10.hcs.cloud.sap/sap/fpa/ui/app.html#/planning", tag: "Budget", title: "Volume and margin plan.", body: "Sales and production volumes planned in one model, with costs and margins calculated from them.", points: ["Volume planning", "Cost and margin", "Versions and scenarios"] },
      ],
    },
    solutions: [
      { slug: "s4hana", why: "Production, quality and finance on one core." },
      { slug: "mm-sd", why: "Purchasing, inventory, sales and delivery." },
      { slug: "fico", why: "Product costing and margin analysis." },
      { slug: "analytics-cloud", why: "Sales and operations planning." },
      { slug: "b1", why: "For smaller manufacturers and assemblers." },
      { slug: "btp", why: "Shop-floor apps and machine data." },
    ],
    band: { img: "/industries/manufacturing-lab.webp", alt: "Engineer testing equipment on a production test bench", line: "Good planning is mostly good data. We spend the time on material masters and routings so MRP can do its job.", by: "How we design SAP for manufacturers" },
    faqs: [
      { q: "S/4HANA or Business One for manufacturing?", a: "Business One suits smaller manufacturers and assemblers with simple production. S/4HANA suits multi-plant operations, complex planning, quality management and costing. We will recommend one based on your volumes and processes." },
      { q: "Can SAP trace a batch from supplier to customer?", a: "Yes. With batch management, every goods movement records the batch, so a where-used and where-from trace runs in seconds." },
      { q: "Can operators confirm production on tablets?", a: "Yes, with Fiori apps for production operators or custom apps on SAP BTP, posting confirmations and goods movements directly to S/4HANA." },
      { q: "Do you support process manufacturing?", a: "Yes. Process orders, recipes and batch-managed materials are covered, including food, chemicals and building materials." },
    ],
  },
];

export const industryPage = (slug: string) => INDUSTRY_PAGES.find((p) => p.slug === slug);

export const INDUSTRIES_HUB = {
  seo: {
    title: "Industries We Serve | SAP for Construction, Oil & Gas, Utilities & More | SaiSatwik",
    description: "SAP and software for project-driven industries in the GCC and India: construction, oil and gas, public sector, utilities and manufacturing, plus logistics, finance, healthcare, retail and travel.",
  },
  h1: ["Built around how your industry", "actually runs."] as Head,
  sub: "Our SAP work is concentrated in industries that run on projects, assets and regulated workforces. Our software and outsourcing teams work across a wider range.",
};
