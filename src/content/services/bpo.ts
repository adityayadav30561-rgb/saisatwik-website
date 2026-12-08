import type { ServicePage } from "./types";

const approach: ServicePage["approach"] = {
  h2: ["Live in weeks,", "measured from day one."],
  intro: "A structured transition so customers notice better service, not a change of team.",
  steps: [
    { t: "Scope and SLAs", d: "Channels, hours, languages, volumes and the service levels we will be measured on.", w: "1–2 weeks" },
    { t: "Hire and train", d: "Agents recruited for the programme and trained on your products, tone and systems.", w: "2–4 weeks" },
    { t: "Pilot", d: "A share of contacts handled by our team, with daily quality reviews and calibration.", w: "2–4 weeks" },
    { t: "Full service", d: "All agreed volume handled, with real-time dashboards and weekly reports.", w: "Ongoing" },
    { t: "Improve", d: "Monthly reviews of contact reasons, quality and automation opportunities.", w: "Monthly" },
  ],
};
const b = (p: Omit<ServicePage, "family" | "approach">): ServicePage => ({ family: "bpo", approach, ...p });
const IND = ["retail", "healthcare", "fintech", "travel", "logistics", "bfsi"];

export const BPO: ServicePage[] = [
  b({
    slug: "bpo", name: "Customer Support Outsourcing", icon: "headset",
    line: "Trained teams for service, chat, email, technical support and data.",
    seo: { title: "Customer Support Outsourcing (BPO) Services | SaiSatwik", description: "Customer support outsourcing from India: customer service, chat, email and technical support, telemarketing and data entry, with SLAs, quality monitoring and transparent reporting." },
    hero: {
      eyebrow: "Customer support outsourcing", h1: ["Support your customers", "will thank you for."],
      sub: "We run customer service, chat, email, technical support, outbound calling and data entry for growing companies, with dedicated teams, agreed SLAs and dashboards you can check any time.",
      cta: "Discuss your support needs", screen: "support-desk",
      facts: [{ v: "Voice, chat, email", l: "Plus WhatsApp and social" }, { v: "SLA-based", l: "Measured and reported weekly" }, { v: "Your tools", l: "We work in your help desk" }],
    },
    problems: {
      h2: ["Why companies", "outsource support."], intro: "Support is essential, but building and running the team distracts from the core business.",
      items: [
        { p: "Queues spike after launches and campaigns, and customers wait.", o: "A team that scales with volume, with forecasting and staffing plans." },
        { p: "Hiring and training agents takes managers away from their jobs.", o: "Recruitment, training, quality and supervision handled for you." },
        { p: "Nobody knows why customers contact you.", o: "Contact reasons tracked and reported, so you can fix root causes." },
      ],
    },
    scope: {
      h2: ["Six", "services."], intro: "Take one, or combine them in a single programme.",
      groups: [
        { t: "Customer service", items: ["Inbound voice", "Order and account queries", "Complaints and escalations"] },
        { t: "Chat and messaging", items: ["Web chat", "WhatsApp Business", "Social media messages"] },
        { t: "Email support", items: ["Shared inbox management", "Ticket triage", "Templates and tone"] },
        { t: "Technical support", items: ["Tier 1 and tier 2", "Software and device troubleshooting", "Escalation to your engineers"] },
        { t: "Telemarketing", items: ["Consented outbound campaigns", "Lead qualification", "Renewals and win-back"] },
        { t: "Data entry", items: ["Invoices and documents", "Catalogue and product data", "Data cleansing"] },
      ],
    },
    stack: ["Zendesk", "Freshdesk", "Salesforce Service Cloud", "Zoho Desk", "WhatsApp Business", "Genesys", "Microsoft Teams"],
    industries: IND,
    faqs: [
      { q: "Where are your agents based?", a: "Our support teams work from India. Hours are set to your customers' time zones, including GCC business hours and overnight cover." },
      { q: "Do you use our systems?", a: "Usually yes. We work in your help desk, CRM and telephony so you keep the data and history. We can recommend tools if you do not have them." },
      { q: "How do you ensure quality?", a: "Calls and tickets are sampled and scored every week against an agreed scorecard, with calibration sessions with your team." },
      { q: "What is the minimum team size?", a: "We can start with a small dedicated team and scale with volume. We agree the model during scoping." },
    ],
    related: ["customer-service-outsourcing", "chat-support", "technical-support", "data-entry"],
  }),
  b({
    slug: "customer-service-outsourcing", name: "Customer Service", icon: "headset",
    line: "Inbound customer service by phone and ticket.",
    seo: { title: "Customer Service Outsourcing | SaiSatwik", description: "Outsourced customer service: inbound calls and tickets handled by dedicated, trained agents, with SLAs, quality scoring and weekly reporting." },
    hero: {
      eyebrow: "Customer service outsourcing", h1: ["Every customer answered,", "on brand and on time."],
      sub: "A dedicated team handles your inbound calls and tickets: orders, accounts, complaints and returns, in your systems, in your tone, measured against service levels we agree up front.",
      cta: "Discuss your support needs", screen: "support-desk",
      facts: [{ v: "Dedicated agents", l: "Trained on your products" }, { v: "SLAs", l: "Answer time, resolution, CSAT" }, { v: "Weekly reports", l: "Contact reasons and trends" }],
    },
    problems: {
      h2: ["What customers", "notice."], intro: "Customers judge you by how quickly and how well they are helped.",
      items: [
        { p: "Long waits at peak times.", o: "Staffing planned from forecast volumes, by hour." },
        { p: "Different answers from different agents.", o: "A knowledge base and scripts kept up to date." },
        { p: "Complaints escalate to management.", o: "Clear escalation paths and empowered first-line resolution." },
      ],
    },
    scope: {
      h2: ["What the team", "handles."], intro: "Scope agreed per programme.",
      groups: [
        { t: "Orders", items: ["Order status and changes", "Delivery issues", "Returns and refunds"] },
        { t: "Accounts", items: ["Registration and login help", "Billing questions", "Plan changes"] },
        { t: "Care", items: ["Complaints", "Feedback capture", "Escalations"] },
        { t: "Reporting", items: ["SLA dashboards", "Contact reasons", "Improvement ideas"] },
      ],
    },
    stack: ["Zendesk", "Freshdesk", "Salesforce Service Cloud", "Genesys", "Five9", "Microsoft Teams"],
    industries: IND,
    faqs: [
      { q: "Can you cover evenings and weekends?", a: "Yes. Coverage hours are agreed per programme, from business hours to 24/7." },
      { q: "How quickly can you start?", a: "Typically four to eight weeks from signing, including hiring, training and a pilot." },
      { q: "Will customers know they are talking to an outsourced team?", a: "Agents work under your brand guidelines and in your systems. How you present the team is your decision." },
    ],
    related: ["chat-support", "email-support", "technical-support", "bpo"],
  }),
  b({
    slug: "chat-support", name: "Chat Support", icon: "chat",
    line: "Live chat, WhatsApp and social messaging support.",
    seo: { title: "Live Chat & WhatsApp Support Outsourcing | SaiSatwik", description: "Outsourced live chat and messaging support: web chat, WhatsApp Business and social messages answered by trained agents, with fast first responses and quality monitoring." },
    hero: {
      eyebrow: "Chat support", h1: ["Answers in seconds,", "where customers already are."],
      sub: "Our agents answer web chat, WhatsApp and social messages, handling several conversations at once with suggested replies, while bots take the simple questions.",
      cta: "Discuss chat support", screen: "chat-console",
      facts: [{ v: "Web, WhatsApp, social", l: "One queue across channels" }, { v: "Fast first response", l: "Measured in seconds" }, { v: "Bot + human", l: "Bots for simple, people for the rest" }],
    },
    problems: {
      h2: ["Chat raises", "expectations."], intro: "Customers expect a reply in under a minute, not a day.",
      items: [
        { p: "Chat widget goes unanswered outside office hours.", o: "Agents online during the hours your customers chat." },
        { p: "WhatsApp messages are answered from someone's phone.", o: "WhatsApp Business in a shared inbox with history." },
        { p: "Bots frustrate customers with loops.", o: "Bots hand over to a person with the context attached." },
      ],
    },
    scope: {
      h2: ["What's", "covered."], intro: "Channels, tools and reporting.",
      groups: [
        { t: "Channels", items: ["Website and in-app chat", "WhatsApp Business", "Instagram and Facebook messages"] },
        { t: "Workflows", items: ["Pre-sales questions", "Order and account help", "Handover to voice or email"] },
        { t: "Automation", items: ["FAQ bots", "Suggested replies", "Routing by topic and language"] },
        { t: "Quality", items: ["Transcript reviews", "CSAT after each chat", "Weekly reports"] },
      ],
    },
    stack: ["Intercom", "Zendesk Messaging", "Freshchat", "WhatsApp Business Platform", "Salesforce Messaging"],
    industries: IND,
    faqs: [
      { q: "How many chats does an agent handle at once?", a: "Typically two to four, depending on complexity. We set concurrency to protect quality." },
      { q: "Can you set up our chatbot?", a: "Yes. We can configure FAQ bots in your chat platform and tune them from real transcripts." },
      { q: "Do you handle WhatsApp?", a: "Yes, through the WhatsApp Business Platform in a shared inbox, not personal phones." },
    ],
    related: ["customer-service-outsourcing", "email-support", "bpo"],
  }),
  b({
    slug: "email-support", name: "Email Support", icon: "mail",
    line: "Shared inbox and ticket management.",
    seo: { title: "Email Support Outsourcing | SaiSatwik", description: "Outsourced email support: shared inbox and ticket management, triage, templates and quality-checked replies within agreed response times." },
    hero: {
      eyebrow: "Email support", h1: ["An inbox that", "never piles up."],
      sub: "We triage, answer and close customer emails and tickets within agreed response times, using templates written with you and escalating what needs your team.",
      cta: "Discuss email support", screen: "support-desk",
      facts: [{ v: "Triage and tagging", l: "Every email categorised" }, { v: "Response-time SLAs", l: "By priority" }, { v: "Quality-checked", l: "Replies sampled weekly" }],
    },
    problems: {
      h2: ["The inbox", "problem."], intro: "Email is where customer frustration quietly builds.",
      items: [
        { p: "Shared inboxes have no owner, so emails sit unanswered.", o: "Every email assigned, tracked and answered within SLA." },
        { p: "Replies vary in tone and accuracy.", o: "Approved templates and a style guide." },
        { p: "Important issues get buried.", o: "Priority rules and escalation to your team." },
      ],
    },
    scope: {
      h2: ["What we", "do."], intro: "End-to-end email handling.",
      groups: [
        { t: "Triage", items: ["Categorise and prioritise", "Spam and duplicate handling", "Routing"] },
        { t: "Respond", items: ["Templated and personalised replies", "Attachments and documents", "Follow-ups"] },
        { t: "Escalate", items: ["To your teams with context", "Track until resolved", "Close the loop with the customer"] },
        { t: "Report", items: ["Volumes and reasons", "Response times", "Quality scores"] },
      ],
    },
    stack: ["Zendesk", "Freshdesk", "Help Scout", "Gmail", "Outlook", "Salesforce Service Cloud"],
    industries: IND,
    faqs: [
      { q: "What response times can you commit to?", a: "We agree targets by priority, for example within a few hours for urgent issues and within one working day for routine ones." },
      { q: "Can you work in our Gmail or Outlook?", a: "Yes, though a help desk tool gives better tracking. We can help set one up." },
      { q: "Do you reply in Arabic?", a: "Language coverage is agreed per programme during scoping." },
    ],
    related: ["chat-support", "customer-service-outsourcing", "bpo"],
  }),
  b({
    slug: "technical-support", name: "Technical Support", icon: "cog",
    line: "Tier 1 and tier 2 support for software and devices.",
    seo: { title: "Technical Support Outsourcing: Tier 1 & 2 | SaiSatwik", description: "Outsourced technical support: tier 1 and tier 2 troubleshooting for software, SaaS and devices, with knowledge-base driven resolution and clean escalation to your engineers." },
    hero: {
      eyebrow: "Technical support", h1: ["Fix it first time,", "escalate only when it counts."],
      sub: "Our technical support team resolves tier 1 and tier 2 issues for software, SaaS and devices, and hands your engineers clean, reproducible tickets for the rest.",
      cta: "Discuss technical support", screen: "support-desk",
      facts: [{ v: "Tier 1 & 2", l: "Troubleshooting and fixes" }, { v: "Engineer-ready", l: "Reproducible escalations" }, { v: "Knowledge base", l: "Built and maintained" }],
    },
    problems: {
      h2: ["Protect your", "engineers' time."], intro: "Every avoidable escalation is time your product team does not spend building.",
      items: [
        { p: "Developers spend hours on password resets and how-to questions.", o: "Tier 1 resolves routine issues before they reach engineering." },
        { p: "Escalated tickets lack the details needed to reproduce.", o: "Structured escalations with steps, logs and screenshots." },
        { p: "The same issues come back every week.", o: "Trends reported so root causes get fixed." },
      ],
    },
    scope: {
      h2: ["Support", "tiers."], intro: "Defined with you per product.",
      groups: [
        { t: "Tier 1", items: ["Account and access issues", "How-to guidance", "Known-issue workarounds"] },
        { t: "Tier 2", items: ["Configuration and integration issues", "Log analysis", "Reproduction and diagnosis"] },
        { t: "Escalation", items: ["Bug reports to your backlog", "Status updates to customers", "Incident communication"] },
        { t: "Knowledge", items: ["Articles and macros", "Release notes for agents", "Self-service content"] },
      ],
    },
    stack: ["Jira Service Management", "Zendesk", "Freshdesk", "ServiceNow", "Remote desktop tools", "Slack"],
    industries: ["fintech", "healthcare", "retail", "logistics"],
    faqs: [
      { q: "Can you support SaaS products?", a: "Yes. We support web and mobile SaaS products, including access to admin tools and logs under agreed permissions." },
      { q: "Do you support SAP users?", a: "Yes. For SAP, our SAP support and AMS service provides functional and technical consultants." },
      { q: "How do you learn our product?", a: "Through structured training with your team, a sandbox environment and a knowledge base we build together." },
    ],
    related: ["customer-service-outsourcing", "sap:support-ams", "chat-support", "bpo"],
  }),
  b({
    slug: "telemarketing", name: "Telemarketing", icon: "phone",
    line: "Consented outbound calling for sales and retention.",
    seo: { title: "Telemarketing & Outbound Calling Services | SaiSatwik", description: "Outbound telemarketing for consented leads: lead qualification, appointment setting, renewals and win-back campaigns, with scripts, call quality monitoring and compliant dialling." },
    hero: {
      eyebrow: "Telemarketing", h1: ["Outbound calls", "that respect the customer."],
      sub: "We run outbound campaigns to consented leads and existing customers: qualification, appointments, renewals and win-back, with tested scripts, quality monitoring and do-not-call checks.",
      cta: "Discuss a campaign", screen: "campaign",
      facts: [{ v: "Consented lists", l: "Opt-in and DNC checked" }, { v: "Scripted and coached", l: "Calls scored weekly" }, { v: "CRM-logged", l: "Every outcome recorded" }],
    },
    problems: {
      h2: ["Outbound done", "properly."], intro: "Good outbound calling builds revenue without damaging your brand.",
      items: [
        { p: "Leads from campaigns go cold before sales calls them.", o: "Leads called quickly, qualified and booked into sales calendars." },
        { p: "Renewals lapse without a reminder.", o: "Renewal and win-back calls scheduled before the expiry date." },
        { p: "Calling practices create compliance risk.", o: "Consent, call-time rules and do-not-call lists respected." },
      ],
    },
    scope: {
      h2: ["Campaign", "types."], intro: "Business-to-business and business-to-consumer.",
      groups: [
        { t: "Sales", items: ["Lead qualification", "Appointment setting", "Upsell to existing customers"] },
        { t: "Retention", items: ["Renewal reminders", "Win-back", "Satisfaction surveys"] },
        { t: "Operations", items: ["Payment reminders", "Delivery confirmations", "Event invitations"] },
        { t: "Control", items: ["Scripts and objection handling", "Call recording and QA", "Daily results"] },
      ],
    },
    stack: ["Salesforce", "HubSpot", "Zoho CRM", "Progressive dialers", "Call recording and QA tools"],
    industries: ["bfsi", "fintech", "retail", "travel"],
    faqs: [
      { q: "Do you provide calling lists?", a: "No. We call your customers and leads who have consented to contact. We check lists against do-not-call registers where they apply." },
      { q: "How are agents paid and motivated?", a: "Agents are salaried and coached on quality as well as results, so they are not pushed into aggressive selling." },
      { q: "Can calls be logged in our CRM?", a: "Yes. Every call outcome is logged in your CRM or delivered as a daily file." },
    ],
    related: ["customer-service-outsourcing", "salesforce", "bpo"],
  }),
  b({
    slug: "data-entry", name: "Data Entry", icon: "doc",
    line: "Accurate document, catalogue and record processing.",
    seo: { title: "Data Entry Outsourcing Services | SaiSatwik", description: "Data entry outsourcing: invoices, documents, catalogues and records keyed and checked with double-entry and validation rules, delivered into your ERP or systems within agreed turnaround times." },
    hero: {
      eyebrow: "Data entry", h1: ["Clean data in,", "on time, every batch."],
      sub: "We key and check invoices, forms, catalogues and records with double-entry and validation rules, and deliver straight into your ERP or systems within an agreed turnaround.",
      cta: "Discuss data entry", screen: "data-qa",
      facts: [{ v: "Double-keyed", l: "Where accuracy matters" }, { v: "Validated", l: "Rules checked before delivery" }, { v: "Turnaround SLAs", l: "Per batch" }],
    },
    problems: {
      h2: ["Bad data", "is expensive."], intro: "Errors in data entry surface later as payment mistakes, wrong stock and audit findings.",
      items: [
        { p: "Finance staff spend days keying supplier invoices.", o: "Invoices keyed and checked overnight, ready for approval." },
        { p: "Product catalogues are incomplete and inconsistent.", o: "Catalogue data enriched and standardised." },
        { p: "Backlogs build at month-end and year-end.", o: "A team that scales for peaks." },
      ],
    },
    scope: {
      h2: ["What we", "process."], intro: "Structured and unstructured inputs.",
      groups: [
        { t: "Finance documents", items: ["Supplier invoices", "Expense receipts", "Bank and payment data"] },
        { t: "Product data", items: ["Catalogue creation", "Attribute enrichment", "Image and description checks"] },
        { t: "Records", items: ["Forms and applications", "HR and customer records", "Legacy data migration"] },
        { t: "Quality", items: ["Double-entry", "Validation rules", "Accuracy reporting"] },
      ],
    },
    stack: ["SAP", "Business Central", "Excel", "OCR tools", "Shopify", "Custom portals"],
    industries: ["retail", "healthcare", "logistics", "bfsi"],
    faqs: [
      { q: "How do you keep data secure?", a: "Access is limited to named staff on managed devices, under confidentiality agreements, with your data kept in your systems where possible." },
      { q: "Do you use OCR?", a: "Yes, where it helps. OCR extracts the first draft and our team checks and corrects it." },
      { q: "Can you enter data directly into SAP?", a: "Yes, with user access you provide, or via upload templates." },
    ],
    related: ["bpo", "customer-service-outsourcing", "process-consulting"],
  }),
];
