import type { ServicePage } from "./types";

const approach: ServicePage["approach"] = {
  h2: ["Advice you can", "act on Monday."],
  intro: "Short, focused engagements that end with decisions and a plan, not a slide deck that sits on a shelf.",
  steps: [
    { t: "Frame", d: "Agree the question, the decision it informs, the people involved and what success looks like.", w: "Week 1" },
    { t: "Diagnose", d: "Interviews, process walk-throughs, system and data review. Facts before opinions.", w: "2–4 weeks" },
    { t: "Options", d: "Two or three realistic options with cost, benefit, risk and effort, compared side by side.", w: "1–2 weeks" },
    { t: "Roadmap", d: "The chosen option broken into a sequenced plan with owners, budget and quick wins.", w: "1–2 weeks" },
    { t: "Support delivery", d: "We can stay on to run the programme office or deliver parts of the plan.", w: "Optional" },
  ],
};
const c = (p: Omit<ServicePage, "family" | "approach">): ServicePage => ({ family: "consulting", approach, ...p });

export const CONSULTING: ServicePage[] = [
  c({
    slug: "consulting", name: "Consulting", icon: "compass",
    line: "Technology, business, process and transformation advice.",
    seo: { title: "IT & Business Consulting Services | SaiSatwik", description: "Technology, business, process and digital transformation consulting for companies in India and the GCC: assessments, roadmaps, process redesign and programme support." },
    hero: {
      eyebrow: "Consulting", h1: ["Clear decisions on", "technology and change."],
      sub: "We help leadership teams decide what to change, in what order, and with which systems, drawing on hands-on delivery experience across SAP, software and operations.",
      cta: "Talk to a consultant", screen: "roadmap",
      facts: [{ v: "Delivery-led", l: "Advice from people who build" }, { v: "Vendor-neutral", l: "Options compared honestly" }, { v: "Weeks, not months", l: "Focused engagements" }],
    },
    problems: {
      h2: ["When to bring", "in consultants."], intro: "Usually when a decision is big, the options are unclear, and internal teams are busy running the business.",
      items: [
        { p: "Several systems need replacing and nobody agrees which first.", o: "A sequenced roadmap with a business case for each step." },
        { p: "A transformation programme has stalled.", o: "An honest diagnosis and a reset plan with clear owners." },
        { p: "Processes vary by branch and nobody knows the real cost.", o: "Measured processes and a standard way of working." },
      ],
    },
    scope: {
      h2: ["Four kinds", "of consulting."], intro: "Each can be engaged on its own or together.",
      groups: [
        { t: "Technology consulting", items: ["IT strategy and architecture", "ERP and software selection", "Technical due diligence"] },
        { t: "Business consulting", items: ["Operating model design", "Growth and market entry", "Performance improvement"] },
        { t: "Process consulting", items: ["Process mapping and redesign", "Automation opportunities", "Standard operating procedures"] },
        { t: "Digital transformation", items: ["Transformation roadmaps", "Programme management", "Change and adoption"] },
      ],
    },
    stack: ["SAP Signavio", "BPMN 2.0", "TOGAF-style architecture", "Power BI", "Jira", "Miro"],
    industries: ["construction", "manufacturing", "public-sector", "bfsi"],
    faqs: [
      { q: "Are you tied to particular vendors?", a: "We implement SAP, Business Central and Salesforce, and say so openly. In selection work we compare options on your criteria and recommend what fits, including products we do not implement." },
      { q: "How long is a typical engagement?", a: "Most assessments and roadmaps take four to eight weeks." },
      { q: "Can you help deliver the plan too?", a: "Yes. Many clients ask us to run the programme office or deliver projects from the roadmap." },
    ],
    related: ["technology-consulting", "process-consulting", "digital-transformation-consulting", "business-consulting"],
  }),
  c({
    slug: "technology-consulting", name: "Technology Consulting", icon: "compass",
    line: "IT strategy, architecture and software selection.",
    seo: { title: "Technology Consulting: IT Strategy, Architecture & Selection | SaiSatwik", description: "Technology consulting: IT strategy, enterprise architecture, ERP and software selection, cloud strategy and technical due diligence for companies in India and the GCC." },
    hero: {
      eyebrow: "Technology consulting", h1: ["The right systems,", "in the right order."],
      sub: "We assess your landscape, compare options against your requirements, and produce an architecture and roadmap your team and your board can agree on.",
      cta: "Talk to a consultant", screen: "cloud-arch",
      facts: [{ v: "Landscape review", l: "Applications, data, infrastructure" }, { v: "Selection support", l: "Requirements, demos, scoring" }, { v: "Target architecture", l: "And the steps to get there" }],
    },
    problems: {
      h2: ["Typical", "questions."], intro: "Technology consulting usually starts with one of these.",
      items: [
        { p: "Which ERP should we choose, and how do we avoid a bad fit?", o: "A structured selection with scripted demos and a scored shortlist." },
        { p: "Our landscape has grown by accident.", o: "A target architecture with what to keep, replace and retire." },
        { p: "We are investing in a company and need to know its technology risk.", o: "A technical due diligence report with costed findings." },
      ],
    },
    scope: {
      h2: ["What we", "deliver."], intro: "Practical outputs, owned by your team.",
      groups: [
        { t: "Strategy", items: ["IT strategy aligned to business goals", "Cloud strategy", "Build, buy or partner decisions"] },
        { t: "Architecture", items: ["Current and target architecture", "Integration and data architecture", "Security architecture review"] },
        { t: "Selection", items: ["Requirements and scoring", "Vendor demos and references", "Contract and licence review"] },
        { t: "Due diligence", items: ["Code and infrastructure review", "Team and process review", "Remediation plan"] },
      ],
    },
    stack: ["SAP", "Microsoft", "Salesforce", "AWS", "Azure", "Google Cloud"],
    industries: ["bfsi", "public-sector", "manufacturing", "healthcare"],
    faqs: [
      { q: "Do you help choose between SAP and other ERPs?", a: "Yes. We run selections on your requirements and scoring, and declare where we are an implementer of the options being compared." },
      { q: "What do we get at the end?", a: "An architecture document, a roadmap with costs, and a decision paper for your leadership team." },
      { q: "Can you review a vendor's proposal?", a: "Yes. We review scope, estimates, assumptions and risks in proposals from other vendors." },
    ],
    related: ["consulting", "digital-transformation-consulting", "cloud-implementation", "sap:s4hana"],
  }),
  c({
    slug: "business-consulting", name: "Business Consulting", icon: "chart",
    line: "Operating models, growth and performance improvement.",
    seo: { title: "Business Consulting Services | SaiSatwik", description: "Business consulting: operating model design, performance improvement, market entry and growth planning, with the data and systems to make change stick." },
    hero: {
      eyebrow: "Business consulting", h1: ["Grow without", "the growing pains."],
      sub: "We help owners and leadership teams set up the operating model, KPIs and systems that let a company grow across branches, countries and business lines.",
      cta: "Talk to a consultant", screen: "bi-report",
      facts: [{ v: "Operating model", l: "Structure, roles, governance" }, { v: "KPIs", l: "Measured from your systems" }, { v: "Market entry", l: "India and the GCC" }],
    },
    problems: {
      h2: ["Growth", "exposes gaps."], intro: "What worked at one location rarely works at ten.",
      items: [
        { p: "Decisions bottleneck at the owner or CEO.", o: "Clear roles, authority limits and a management rhythm." },
        { p: "Each branch measures performance differently.", o: "Common KPIs, defined once and reported automatically." },
        { p: "Entering a new country is slowed by unknowns.", o: "A market entry plan covering entity, tax, people and systems." },
      ],
    },
    scope: {
      h2: ["Areas we", "work on."], intro: "Always with the data to measure progress.",
      groups: [
        { t: "Organisation", items: ["Operating model and structure", "Roles and authority matrix", "Management meetings and KPIs"] },
        { t: "Performance", items: ["Cost and margin analysis", "Working capital", "Benchmarking"] },
        { t: "Growth", items: ["Market entry in India and the GCC", "New business lines", "Shared services set-up"] },
        { t: "Enablement", items: ["Systems to support the model", "Dashboards", "Training managers"] },
      ],
    },
    stack: ["Power BI", "SAP Analytics Cloud", "Excel models", "Process maps"],
    industries: ["retail", "logistics", "construction", "healthcare"],
    faqs: [
      { q: "Do you work with family-owned businesses?", a: "Yes. Many of our clients are owner-led companies professionalising their management as they grow." },
      { q: "Can you help us set up in Saudi Arabia or India?", a: "We help plan the operating set-up, systems and staffing for a new market, working alongside your legal and tax advisers." },
      { q: "How do you measure results?", a: "We agree KPIs at the start and set up reporting from your systems, so progress is visible after we leave." },
    ],
    related: ["consulting", "process-consulting", "bi-development", "staff-augmentation"],
  }),
  c({
    slug: "process-consulting", name: "Process Consulting", icon: "link",
    line: "Map, measure and redesign how work flows.",
    seo: { title: "Process Consulting & Business Process Redesign | SaiSatwik", description: "Process consulting: process mapping, measurement and redesign, automation opportunities and standard operating procedures for finance, procurement, operations and HR." },
    hero: {
      eyebrow: "Process consulting", h1: ["Fewer handoffs,", "faster outcomes."],
      sub: "We map how work really flows today, measure where time and money go, and redesign processes, often removing steps before automating any.",
      cta: "Talk to a consultant", screen: "process-map",
      facts: [{ v: "As-is to to-be", l: "Mapped in BPMN" }, { v: "Measured", l: "Cycle time, cost, errors" }, { v: "Automation-ready", l: "Specs for ERP and workflow tools" }],
    },
    problems: {
      h2: ["Where processes", "break down."], intro: "Most delays live in the handoffs between teams.",
      items: [
        { p: "Invoices take weeks to pay and suppliers complain.", o: "Procure-to-pay redesigned with automated matching." },
        { p: "Every branch does the same task differently.", o: "One standard process with documented procedures." },
        { p: "An ERP project is about to copy old processes into new software.", o: "Processes redesigned before the system is configured." },
      ],
    },
    scope: {
      h2: ["Common", "processes."], intro: "End-to-end processes we map and redesign most often.",
      groups: [
        { t: "Finance", items: ["Record to report", "Procure to pay", "Order to cash"] },
        { t: "Operations", items: ["Plan to produce", "Warehouse and dispatch", "Maintenance"] },
        { t: "People", items: ["Hire to retire", "Payroll inputs", "Onboarding"] },
        { t: "Outputs", items: ["BPMN process maps", "SOPs and RACI", "Automation backlog"] },
      ],
    },
    stack: ["BPMN 2.0", "SAP Signavio", "Power Automate", "SAP Build Process Automation", "Visio", "Miro"],
    industries: ["manufacturing", "construction", "logistics", "public-sector"],
    faqs: [
      { q: "Should we redesign processes before an ERP project?", a: "Yes, at least the key ones. It avoids paying to configure and test processes you would change anyway." },
      { q: "Do you automate the processes too?", a: "We can, using ERP workflow, SAP Build, Power Automate or custom software, depending on your landscape." },
      { q: "How do you measure the current process?", a: "From system data where it exists, otherwise by sampling transactions and timing steps with the teams involved." },
    ],
    related: ["consulting", "digital-transformation-consulting", "sap:s4hana", "custom-software-development"],
  }),
  c({
    slug: "digital-transformation-consulting", name: "Digital Transformation", icon: "spark",
    line: "Roadmaps and programme support for lasting change.",
    seo: { title: "Digital Transformation Consulting | SaiSatwik", description: "Digital transformation consulting: roadmaps, business cases, programme management and change management that connect strategy to delivered systems and measurable results." },
    hero: {
      eyebrow: "Digital transformation", h1: ["Transformation, measured", "in results, not slides."],
      sub: "We connect strategy to delivery: a roadmap of initiatives with business cases, a programme office that keeps them moving, and change management so people adopt what is built.",
      cta: "Talk to a consultant", screen: "roadmap",
      facts: [{ v: "Roadmap", l: "Sequenced, costed initiatives" }, { v: "Programme office", l: "Governance and reporting" }, { v: "Adoption", l: "Change network and training" }],
    },
    problems: {
      h2: ["Why transformations", "stall."], intro: "Few fail on technology. Most fail on focus, sequencing and adoption.",
      items: [
        { p: "Too many initiatives start at once.", o: "A sequenced roadmap with capacity and dependencies planned." },
        { p: "Benefits are promised but never tracked.", o: "A benefits register measured from real data." },
        { p: "New systems launch and people keep the old spreadsheets.", o: "Champions, training and leadership routines that drive adoption." },
      ],
    },
    scope: {
      h2: ["What we", "provide."], intro: "From vision to adoption.",
      groups: [
        { t: "Roadmap", items: ["Vision and goals", "Initiative portfolio", "Business cases"] },
        { t: "Programme office", items: ["Governance and steering", "Status and risk reporting", "Vendor management"] },
        { t: "Change", items: ["Stakeholder mapping", "Communications and training", "Adoption measurement"] },
        { t: "Delivery", items: ["SAP and ERP programmes", "Software and data projects", "Cloud migration"] },
      ],
    },
    stack: ["SAP", "Microsoft", "Salesforce", "Power BI", "Jira", "Signavio"],
    industries: ["public-sector", "construction", "utilities", "bfsi"],
    faqs: [
      { q: "Where do we start?", a: "With goals and a short assessment. The roadmap follows from what matters most and what is ready to move." },
      { q: "Do you run the programme or advise?", a: "Either. We can advise your programme team or provide programme managers and a PMO." },
      { q: "How do you track benefits?", a: "Each initiative gets measurable benefits and owners, reported from system data in a dashboard leadership reviews monthly." },
    ],
    related: ["consulting", "technology-consulting", "process-consulting", "sap:s4hana-migration"],
  }),
];
