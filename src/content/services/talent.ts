import type { ServicePage } from "./types";

const approach: ServicePage["approach"] = {
  h2: ["From brief", "to first day."],
  intro: "A recruitment process run by people who understand SAP and software roles, not just keywords.",
  steps: [
    { t: "Brief", d: "Role, skills, seniority, location, budget and timeline agreed with the hiring manager.", w: "Day 1" },
    { t: "Source", d: "Our network, referrals and targeted search across India and the GCC.", w: "Days 2–7" },
    { t: "Screen", d: "Technical screening by consultants who have done the job, plus availability and salary checks.", w: "Days 3–10" },
    { t: "Shortlist", d: "A short list of candidates with screening notes, ready for your interviews.", w: "From week 1" },
    { t: "Offer and join", d: "Offer support, notice-period follow-up, onboarding and replacement cover.", w: "Until joining" },
  ],
};
const t = (p: Omit<ServicePage, "family" | "approach">): ServicePage => ({ family: "talent", approach, ...p });
const IND = ["construction", "oil-and-gas", "manufacturing", "bfsi", "public-sector", "utilities"];

export const TALENT: ServicePage[] = [
  t({
    slug: "staff-augmentation", name: "Staff Augmentation", icon: "users",
    line: "SAP consultants and engineers who join your team.",
    seo: { title: "IT Staff Augmentation: SAP Consultants & Engineers | SaiSatwik", description: "IT staff augmentation: SAP consultants, developers and engineers who join your team on contract, onsite in the GCC or remote from India, screened by practitioners." },
    hero: {
      eyebrow: "Staff augmentation", h1: ["Add the skills,", "keep control of the work."],
      sub: "SAP consultants, developers and engineers join your team, under your direction, for as long as you need them: onsite in the GCC or remote from India.",
      cta: "Request consultants", screen: "hiring-pipeline",
      facts: [{ v: "SAP and software", l: "Functional, technical, developers" }, { v: "Onsite or remote", l: "GCC and India" }, { v: "Practitioner-screened", l: "Interviewed by consultants" }],
    },
    problems: {
      h2: ["When teams need", "extra hands."], intro: "Projects rarely fit the size of the permanent team.",
      items: [
        { p: "A project needs SAP skills you do not have in-house.", o: "Experienced consultants who start contributing in the first week." },
        { p: "Hiring permanently takes months and adds fixed cost.", o: "Contract capacity that scales up and down with the project." },
        { p: "Agencies send CVs that do not match the role.", o: "Candidates screened by people who have done the job." },
      ],
    },
    scope: {
      h2: ["Roles we", "provide."], intro: "From single specialists to complete project teams.",
      groups: [
        { t: "SAP functional", items: ["FICO, MM, SD, PP, PS, EPPM", "SuccessFactors", "S/4HANA and DRC"] },
        { t: "SAP technical", items: ["ABAP and RAP", "BTP and Fiori", "Basis and security"] },
        { t: "Software", items: ["Full-stack and mobile developers", "Data and BI engineers", "QA and DevOps"] },
        { t: "Delivery", items: ["Project and programme managers", "Business analysts", "PMO"] },
      ],
    },
    stack: ["SAP S/4HANA", "SAP ECC", "SAP BTP", "ABAP", "Fiori", "SuccessFactors", "React", "Node.js", ".NET", "Power BI"],
    industries: IND,
    faqs: [
      { q: "How fast can consultants start?", a: "For common SAP and software roles, shortlists usually arrive within days. Start dates depend on the candidate's notice period and visa requirements for onsite roles." },
      { q: "Who manages the consultants day to day?", a: "You do. With staff augmentation the consultant works within your team and processes; we handle contracts, payroll and replacements." },
      { q: "What if a consultant does not work out?", a: "We replace them. Replacement terms are set out in the contract." },
    ],
    related: ["contract-staffing", "permanent-staffing", "bulk-hiring", "sap:support-ams"],
  }),
  t({
    slug: "contract-staffing", name: "Contract Staffing", icon: "calendar",
    line: "Fixed-term professionals on our payroll.",
    seo: { title: "Contract Staffing Services: SAP & IT Professionals | SaiSatwik", description: "Contract staffing for SAP and IT roles: fixed-term professionals employed on SaiSatwik's payroll and deployed to your projects, with compliance and replacements handled." },
    hero: {
      eyebrow: "Contract staffing", h1: ["Skilled people for the project,", "not forever."],
      sub: "Professionals work on your project for a fixed term while employed on our payroll. We handle contracts, payroll, compliance and replacements; you get the skills without the headcount.",
      cta: "Request contract staff", screen: "hiring-pipeline",
      facts: [{ v: "On our payroll", l: "Contracts and compliance handled" }, { v: "Fixed term", l: "Extend or end with notice" }, { v: "Replacement cover", l: "If someone leaves" }],
    },
    problems: {
      h2: ["Why contract", "staffing."], intro: "When the need is real but temporary.",
      items: [
        { p: "Headcount is frozen, but the project must deliver.", o: "Capacity added without changing your headcount." },
        { p: "Employing people in another country is complex.", o: "We employ and pay them in line with local requirements." },
        { p: "Project end dates are uncertain.", o: "Terms that extend or end with agreed notice." },
      ],
    },
    scope: {
      h2: ["What's", "included."], intro: "Recruitment and employment, end to end.",
      groups: [
        { t: "Recruitment", items: ["Sourcing and screening", "Interviews and offers", "Background checks"] },
        { t: "Employment", items: ["Contracts and payroll", "Statutory benefits", "Leave and attendance"] },
        { t: "Deployment", items: ["Onboarding to your project", "Timesheets and invoicing", "Performance check-ins"] },
        { t: "Continuity", items: ["Replacements", "Extensions", "Knowledge handover"] },
      ],
    },
    stack: ["SAP", "React", "Node.js", ".NET", "Java", "Python", "Power BI", "AWS", "Azure", "Jira"],
    industries: IND,
    faqs: [
      { q: "What is the difference from staff augmentation?", a: "They overlap. Contract staffing emphasises that we employ the professional for a fixed term; staff augmentation describes adding them to your team. Many clients use both terms for the same arrangement." },
      { q: "Can we hire the contractor permanently later?", a: "Yes, under the conversion terms in the contract." },
      { q: "How are you paid?", a: "A monthly rate per consultant, invoiced from approved timesheets." },
    ],
    related: ["staff-augmentation", "permanent-staffing", "bulk-hiring"],
  }),
  t({
    slug: "permanent-staffing", name: "Permanent Staffing", icon: "users",
    line: "Permanent hires for SAP, software and leadership roles.",
    seo: { title: "Permanent Recruitment for SAP & IT Roles | SaiSatwik", description: "Permanent staffing and recruitment for SAP, software, data and leadership roles in India and the GCC, with practitioner screening and a replacement guarantee." },
    hero: {
      eyebrow: "Permanent staffing", h1: ["Hire people who stay", "and grow with you."],
      sub: "We find permanent SAP, software and leadership hires, screened by practitioners for skills and by our recruiters for fit, salary and notice period, with replacement cover if a hire leaves early.",
      cta: "Start a search", screen: "hiring-pipeline",
      facts: [{ v: "Practitioner-screened", l: "Technical interviews by experts" }, { v: "India and GCC", l: "Local and relocating candidates" }, { v: "Replacement cover", l: "If a hire leaves early" }],
    },
    problems: {
      h2: ["Hiring well", "is hard."], intro: "A wrong permanent hire costs far more than the fee.",
      items: [
        { p: "Job boards bring volume, not quality.", o: "A shortlist of candidates who match the brief." },
        { p: "Hiring managers cannot judge SAP skills from a CV.", o: "Technical screening notes from people who have done the role." },
        { p: "Candidates drop out during long notice periods.", o: "Regular contact until the first day." },
      ],
    },
    scope: {
      h2: ["Roles we", "fill."], intro: "Individual contributors to senior leaders.",
      groups: [
        { t: "SAP", items: ["Functional and technical consultants", "Solution architects", "SAP CoE leads"] },
        { t: "Technology", items: ["Engineers and architects", "Data and BI", "Infrastructure and security"] },
        { t: "Leadership", items: ["Heads of IT", "Delivery and programme directors", "Finance systems leads"] },
        { t: "Support", items: ["Offer negotiation", "Relocation guidance", "Onboarding check-ins"] },
      ],
    },
    stack: ["SAP S/4HANA", "SuccessFactors", "SAP BTP", "AWS", "Azure", "Python", "Power BI", "React"],
    industries: IND,
    faqs: [
      { q: "How do you charge?", a: "A success fee when the candidate joins, as a percentage of annual salary. Terms are agreed before the search starts." },
      { q: "Do you recruit Saudi nationals?", a: "For roles in the Kingdom we search for Saudi candidates and include them in shortlists wherever the market allows, to support your Saudization targets." },
      { q: "What if the hire leaves early?", a: "We find a replacement within the guarantee period set out in the agreement." },
    ],
    related: ["staff-augmentation", "contract-staffing", "bulk-hiring"],
  }),
  t({
    slug: "bulk-hiring", name: "Bulk Hiring", icon: "users",
    line: "High-volume hiring for projects and new teams.",
    seo: { title: "Bulk Hiring & Volume Recruitment Services | SaiSatwik", description: "Bulk hiring for project ramp-ups, new delivery centres and support teams: high-volume sourcing, assessment days and onboarding, with weekly hiring dashboards." },
    hero: {
      eyebrow: "Bulk hiring", h1: ["Whole teams,", "hired on schedule."],
      sub: "When a project mobilises or a new centre opens, we hire at volume: structured sourcing, assessment days and onboarding, with a dashboard that shows progress against the plan every week.",
      cta: "Plan a hiring drive", screen: "hiring-pipeline",
      facts: [{ v: "Volume pipelines", l: "Sourcing across channels" }, { v: "Assessment days", l: "Tests and interviews at scale" }, { v: "Weekly dashboards", l: "Hires against plan" }],
    },
    problems: {
      h2: ["Ramp-ups", "under pressure."], intro: "Volume hiring fails when it is treated as many single hires.",
      items: [
        { p: "A project starts in weeks and needs dozens of people.", o: "A hiring plan by role and week, tracked against the start date." },
        { p: "Interview panels are overwhelmed.", o: "Assessment days with standard tests and scorecards." },
        { p: "New hires leave in the first month.", o: "Realistic previews of the job and structured onboarding." },
      ],
    },
    scope: {
      h2: ["How we hire", "at scale."], intro: "Process and capacity for volume.",
      groups: [
        { t: "Planning", items: ["Hiring plan by role and week", "Job profiles and scorecards", "Sourcing mix"] },
        { t: "Sourcing", items: ["Job boards and social", "Campus and referral drives", "Talent pools"] },
        { t: "Assessment", items: ["Online tests", "Assessment days", "Panel coordination"] },
        { t: "Onboarding", items: ["Offers and documentation", "Joining follow-up", "First-month check-ins"] },
      ],
    },
    stack: ["LinkedIn", "Microsoft Teams", "Zoom", "Google Meet", "Excel", "Power BI"],
    industries: ["construction", "logistics", "retail", "bfsi"],
    faqs: [
      { q: "What roles suit bulk hiring?", a: "Roles with many similar positions: support agents, junior developers, testers, project engineers and site roles." },
      { q: "Can you staff a new support centre?", a: "Yes. We can hire the team, and through our support outsourcing service we can also run it." },
      { q: "How do you report progress?", a: "A weekly dashboard of applications, interviews, offers and joiners against the plan." },
    ],
    related: ["staff-augmentation", "bpo", "permanent-staffing"],
  }),
];
