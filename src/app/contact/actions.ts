"use server";
import { COUNTRIES, TOPICS, TOPIC_KEYS } from "@/content/contact";
import { CONTACT } from "@/content/more";

export type ContactState = {
  ok: boolean;
  message?: string;
  errors?: Partial<Record<"name" | "email" | "country" | "topic" | "message", string>>;
  values?: Record<string, string>;
};

const MAX = { name: 120, email: 160, company: 160, phone: 40, message: 2000 };

/**
 * Contact form handler. Validates on the server, drops bot submissions (honeypot field),
 * then emails the enquiry through Resend when RESEND_API_KEY is set (CONTACT_TO overrides
 * the recipient, CONTACT_FROM the sender). Without a key it logs the enquiry in development
 * and, in production, tells the visitor to email instead, so no enquiry is silently lost.
 */
export async function sendEnquiry(_prev: ContactState, form: FormData): Promise<ContactState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const v = { name: get("name"), email: get("email"), company: get("company"), country: get("country"), phone: get("phone"), topic: get("topic"), message: get("message") };

  if (get("website")) return { ok: true }; // honeypot: humans never see this field

  const errors: ContactState["errors"] = {};
  if (!v.name) errors.name = "Please tell us your name.";
  else if (v.name.length > MAX.name) errors.name = "That name is too long.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email) || v.email.length > MAX.email) errors.email = "Please enter a valid email address.";
  if (!COUNTRIES.includes(v.country)) errors.country = "Please choose a country.";
  if (!TOPIC_KEYS.includes(v.topic)) errors.topic = "Please choose what this is about.";
  if (v.message.length > MAX.message) errors.message = `Please keep it under ${MAX.message} characters.`;
  if (Object.keys(errors).length) return { ok: false, errors, values: v };

  const topic = TOPICS.find((t) => t.k === v.topic)!.label;
  const lines = [
    `Topic: ${topic}`, `Name: ${v.name}`, `Email: ${v.email}`,
    `Company: ${v.company.slice(0, MAX.company) || "-"}`, `Country: ${v.country}`, `Phone: ${v.phone.slice(0, MAX.phone) || "-"}`,
    "", v.message || "(no message)",
  ];

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "production") { console.log("[contact] enquiry (no RESEND_API_KEY, not sent)\n" + lines.join("\n")); return { ok: true }; }
    return { ok: false, values: v, message: `Our form is not connected yet. Please email ${CONTACT.email} or call ${CONTACT.phone}.` };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "SaiSatwik website <website@saisatwik.com>",
        to: [process.env.CONTACT_TO ?? CONTACT.email],
        reply_to: v.email,
        subject: `Website enquiry: ${topic} (${v.name}${v.company ? `, ${v.company}` : ""})`,
        text: lines.join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
    return { ok: true };
  } catch (e) {
    console.error("[contact] send failed", e);
    return { ok: false, values: v, message: `Something went wrong sending that. Please email ${CONTACT.email} or try again.` };
  }
}
