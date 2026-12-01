/**
 * The thank-you page (/<branch>/admissions/thank-you/). After the gateway
 * accepts a lead the enquiry form leaves a note here and opens the page with
 * a full page load, so Tag Manager sees a real page view of the thank-you
 * URL. The page reads the note once: the conversion event fires for a real
 * enquiry only, never on a reload or a direct visit, and only on the branch
 * the enquiry was made for. The note holds the programme, which names the
 * event (src/lib/gtm.ts), and where on the page the form was.
 */
import type { BranchSlug } from "@/content/branches";
import type { ProgramSlug } from "@/content/enquiry";

const KEY = "lp-thank-you";

export type PendingThankYou = { school: BranchSlug; program: ProgramSlug; source: "hero" | "cta"; grade: string };

/** Remembers the accepted enquiry for the thank-you page; false when storage is unavailable. */
export function rememberThankYou(pending: PendingThankYou): boolean {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(pending));
    return true;
  } catch {
    return false;
  }
}

/** The enquiry waiting for this branch's thank-you page, removed as it is read; null on a reload or direct visit. */
export function takeThankYou(school: BranchSlug): PendingThankYou | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    const pending = JSON.parse(raw) as Partial<PendingThankYou> | null;
    if (!pending || pending.school !== school || typeof pending.program !== "string") return null;
    return { school, program: pending.program, source: pending.source === "cta" ? "cta" : "hero", grade: String(pending.grade ?? "") };
  } catch {
    return null;
  }
}
