/**
 * Tool and platform logos (PNG, public/logos/), keyed by the names used in service stacks.
 * Rendered from the open-source Iconify "logos"/"devicon" sets and Simple Icons.
 * SAP products deliberately have no logo: SaiSatwik is not an SAP partner, so they show as names only.
 */
const L: Record<string, string> = {
  "React": "react", "React Native": "react", "Next.js": "nextjs", "Expo": "expo", "Node.js": "nodejs", ".NET": "dotnet", "Python": "python",
  "PostgreSQL": "postgresql", "SQL Server": "sqlserver", "AWS": "aws", "Azure": "azure", "Microsoft Azure": "azure", "Power BI": "powerbi",
  "TypeScript": "typescript", "Redis": "redis", "Docker": "docker", "GitHub Actions": "githubactions", "Firebase": "firebase", "Stripe": "stripe",
  "Apple Pay": "applepay", "Google Maps": "googlemaps", "Sentry": "sentry", "Shopify": "shopify", "Java": "java", "Kubernetes": "kubernetes",
  "Kafka": "kafka", "dbt": "dbt", "Business Central": "dynamics365", "Dynamics 365 Business Central": "dynamics365", "Business Central online": "dynamics365",
  "Power Automate": "powerautomate", "Salesforce": "salesforce", "Salesforce Sales Cloud": "salesforce", "Sales Cloud": "salesforce", "Service Cloud": "salesforce",
  "Salesforce Service Cloud": "salesforce", "Salesforce Messaging": "salesforce", "Salesforce Mobile": "salesforce", "Flow": "salesforce",
  "Lightning Web Components": "salesforce", "Apex": "apex", "MuleSoft": "mulesoft", "Google Cloud": "googlecloud", "Terraform": "terraform", "PHP": "php",
  "Jira": "jira", "Jira Service Management": "jira", "Confluence": "confluence", "Miro": "miro", "Microsoft": "microsoft", "Microsoft 365": "m365",
  "Zendesk": "zendesk", "Zendesk Messaging": "zendesk", "Zoho Desk": "zoho", "Zoho CRM": "zoho", "WhatsApp Business": "whatsapp",
  "WhatsApp Business Platform": "whatsapp", "Microsoft Teams": "teams", "Intercom": "intercom", "Help Scout": "helpscout", "Gmail": "gmail",
  "Outlook": "outlook", "ServiceNow": "servicenow", "Slack": "slack", "HubSpot": "hubspot", "Excel": "excel", "Visio": "visio",
  "LinkedIn": "linkedin", "Zoom": "zoom", "Google Meet": "googlemeet",
};

export const logoFor = (name: string): string | undefined => (L[name] ? `/logos/${L[name]}.png` : undefined);
