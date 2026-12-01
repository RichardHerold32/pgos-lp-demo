/**
 * Validation rules and attribution types shared by the enquiry form and the
 * lead request (src/lib/submitLead.ts). Same rules as the Pallavi Group
 * landing pages' forms. Nothing here touches window or process.env.
 */

/** Shown when the lead gateway answers with an error and no message of its own. */
export const LEAD_API_ERROR = "We could not save your enquiry right now. Please call us instead.";
/** Shown when the request could not be made at all. */
export const LEAD_NETWORK_ERROR = "We could not reach the enquiry service. Please call us instead.";

/* ---- Validation ---------------------------------------------------------- */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

export const ALLOWED_EMAIL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "rediffmail.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
  "live.com",
  "ymail.com",
  "rocketmail.com",
  "aol.com",
  "protonmail.com",
  "zoho.com",
  "zohomail.com",
  "mail.com",
  "gmx.com",
  "fastmail.com",
];

export const ALLOWED_EMAIL_TLDS = [".edu", ".ac.in", ".gov.in", ".nic.in"];

/** True when the address uses one of the allowed mail providers or ends with an allowed institutional suffix. */
export function isAllowedEmailDomain(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1] ?? "";
  if (!domain) return false;
  return ALLOWED_EMAIL_DOMAINS.includes(domain) || ALLOWED_EMAIL_TLDS.some((tld) => domain.endsWith(tld));
}

/** An Indian mobile number: 10 digits, starting with 6 to 9. */
export const MOBILE_RE = /^[6-9]\d{9}$/;

/** Strips everything but digits and keeps the last 10, so a country code (+91, 0091) drops off. */
export function normalizeMobile(raw: string): string {
  return String(raw).replace(/\D/g, "").slice(-10);
}

/* ---- Attribution --------------------------------------------------------- */

export type Attribution = { utm_source: string; utm_medium: string; utm_campaign: string; gclid: string; fbclid: string };

export const ATTRIBUTION_KEYS: (keyof Attribution)[] = ["utm_source", "utm_medium", "utm_campaign", "gclid", "fbclid"];
export const EMPTY_ATTRIBUTION: Attribution = { utm_source: "", utm_medium: "", utm_campaign: "", gclid: "", fbclid: "" };

/**
 * The CRM's own names for the campaign parameters, which the group's ad links
 * also use (?leadSourceName=…&leadMedium=…&leadCampaignName=…). Read when the
 * utm_* parameter is absent.
 */
export const ATTRIBUTION_ALIASES: Partial<Record<keyof Attribution, string>> = {
  utm_source: "leadSourceName",
  utm_medium: "leadMedium",
  utm_campaign: "leadCampaignName",
};
