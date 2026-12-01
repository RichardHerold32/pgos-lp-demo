/**
 * Duplicate guard: the phone numbers and emails of leads this browser has
 * already sent, kept in localStorage per branch (a family may enquire at two
 * campuses). A number or email is added only after the gateway accepted the
 * lead, so a failed attempt can be retried.
 */
import type { BranchSlug } from "@/content/branches";
import { normalizeMobile } from "./lead";

const mobilesKey = (branch: BranchSlug) => `pgos:${branch}:submittedMobileNumbers`;
const emailsKey = (branch: BranchSlug) => `pgos:${branch}:submittedEmails`;

export const DUPLICATE_PHONE_MESSAGE = "An enquiry has already been submitted with this phone number. Please use a different phone number.";
export const DUPLICATE_EMAIL_MESSAGE = "An enquiry has already been submitted with this email. Please use a different email.";

function readList(key: string): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(key) ?? "null") as unknown;
    return Array.isArray(list) ? list.map(String) : [];
  } catch {
    return [];
  }
}

function writeList(key: string, list: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Storage blocked: nothing to remember.
  }
}

/** Messages for the fields that repeat an earlier enquiry from this browser; empty when neither does. */
export function findDuplicateLead(branch: BranchSlug, mobileNumber: string, email: string): { phone?: string; email?: string } {
  if (typeof window === "undefined") return {};
  const result: { phone?: string; email?: string } = {};
  const mobile = normalizeMobile(mobileNumber);
  if (mobile && readList(mobilesKey(branch)).some((m) => normalizeMobile(m) === mobile)) result.phone = DUPLICATE_PHONE_MESSAGE;
  const address = email.trim().toLowerCase();
  if (address && readList(emailsKey(branch)).some((e) => e.trim().toLowerCase() === address)) result.email = DUPLICATE_EMAIL_MESSAGE;
  return result;
}

/** Call once the gateway has accepted the lead. */
export function rememberSubmittedLead(branch: BranchSlug, mobileNumber: string, email: string): void {
  if (typeof window === "undefined") return;
  writeList(mobilesKey(branch), [...readList(mobilesKey(branch)), normalizeMobile(mobileNumber)]);
  writeList(emailsKey(branch), [...readList(emailsKey(branch)), email.trim()]);
}
