/**
 * Sends an enquiry to the Pallavi Group lead gateway, which holds the CRM
 * tokens, stores the lead and delivers it to the branch's CRM. The page holds
 * no CRM URL or token. The request body is the one the group's landing pages
 * send (pallavi-group-lps/src/lib/submitLead.ts), so the same gateway route
 * (/sites/pallavi/enquiry) accepts it.
 *
 * The gateway validates the fields again and checks the class against the
 * branch's class master and the programme, so `school`, `program`,
 * `curriculumId` and `classId` must agree (src/content/enquiry.ts builds them
 * from the class master). It adds the branch's admission type itself: every
 * Pallavi branch is a day school.
 *
 * Demo mode: the site is a static export with no server of its own, so
 * without NEXT_PUBLIC_ENQUIRY_URL nothing is sent. The enquiry is logged to
 * the browser console and treated as accepted, so the form opens the
 * thank-you page. In production set NEXT_PUBLIC_ENQUIRY_URL to the gateway
 * (for example /api/enquiry where nginx passes that path to the gateway).
 *
 * The lead's attribution comes from sessionStorage (captured on page load by
 * LeadBootstrap). This page does not ask for the visitor's location, so the
 * location fields go out empty.
 *
 * Answers: {ok:true}, {ok:true, duplicate:true} when the CRM already has the
 * number, {ok:true, queued:true} when the CRM was slow (the gateway retries),
 * or {ok:false, error} with a message for the visitor.
 */
import type { BranchSlug } from "@/content/branches";
import type { ProgramSlug } from "@/content/enquiry";
import { LEAD_API_ERROR, LEAD_NETWORK_ERROR } from "./lead";
import { getLeadAttribution } from "./leadAttribution";

/** The lead endpoint; empty = demo mode. Inlined at build time. */
const ENQUIRY_URL = process.env.NEXT_PUBLIC_ENQUIRY_URL || "";

const TIMEOUT_MS = 15_000;

export type LeadInput = {
  school: BranchSlug;
  program: ProgramSlug;
  /** Which form on the page sent it: the hero card or the popup. */
  source: "hero" | "cta";
  studentName: string;
  parentName: string;
  email: string;
  /** 10 digits, without the country code. */
  phone: string;
  curriculumId: string;
  classId: string;
  /** Single-use Cloudflare Turnstile token ("" when Turnstile is not configured). */
  turnstileToken: string;
};

/** `demo`: nothing was sent (no lead endpoint configured). `duplicate`: the CRM already had this number. */
export type SubmitLeadResult = { ok: true; demo: boolean; duplicate: boolean } | { ok: false; message: string };

type GatewayReply = { ok?: boolean; duplicate?: boolean; queued?: boolean; error?: string };

export async function submitLead(input: LeadInput): Promise<SubmitLeadResult> {
  const attribution = getLeadAttribution();
  const body = {
    studentName: input.studentName,
    parentName: input.parentName,
    email: input.email,
    countryCode: "+91",
    phone: input.phone,
    // The gateway reads every field as a string.
    curriculumId: input.curriculumId,
    classId: input.classId,
    leadLatitude: "",
    leadLongitude: "",
    leadCity: "",
    utmSource: attribution.utm_source,
    utmMedium: attribution.utm_medium,
    utmCampaign: attribution.utm_campaign,
    gclid: attribution.gclid,
    fbclid: attribution.fbclid,
    turnstileToken: input.turnstileToken,
    source: input.source,
    school: input.school,
    program: input.program,
    page: window.location.href,
  };

  if (!ENQUIRY_URL) {
    console.info("[enquiry] demo mode, nothing sent:", body);
    return { ok: true, demo: true, duplicate: false };
  }

  let response: Response;
  try {
    response = await fetch(ENQUIRY_URL, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (err) {
    console.error("[enquiry] gateway unreachable:", err);
    return { ok: false, message: LEAD_NETWORK_ERROR };
  }
  const reply = (await response.json().catch(() => null)) as GatewayReply | null;
  if (!response.ok || !reply?.ok) {
    console.error(`[enquiry] gateway responded ${response.status}:`, reply);
    return { ok: false, message: reply?.error || LEAD_API_ERROR };
  }
  return { ok: true, demo: false, duplicate: Boolean(reply.duplicate) };
}
