/**
 * Google Tag Manager events.
 *
 * Each branch has its own container (`gtmId` in src/content/branches.ts),
 * loaded on its pages by src/app/[branch]/layout.tsx; events pushed here wait
 * in window.dataLayer until it arrives. The events are the Pallavi Group's
 * site-wide "PGOS Events System", as on the group's landing pages
 * (pallavi-group-lps/src/lib/gtm.ts), so the same triggers work here:
 *
 *   eventsSystemLoaded           once per page load, when the tracking is ready
 *   <program>-pgosFormSubmitted  the gateway accepted a new lead; pushed once, on the
 *                                thank-you page
 *   <program>-mobevenT           a tel: link was clicked
 *
 * <program> is cbse, cie, ey or ss. The group's landing pages cover one
 * programme each; this page covers all of a branch's programmes, so the form
 * event follows the grade the visitor chose, and phone clicks (which have no
 * grade) are counted under cbse. These names are the triggers configured
 * inside the containers and must not be renamed.
 */
import type { ProgramSlug } from "@/content/enquiry";

type EventData = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: EventData[];
    PGOSEvents?: { track: typeof trackEvent; initialize: () => void };
  }
}

/** Pushes an event to the dataLayer (with a timestamp), logs it for DevTools and announces it as a DOM event. */
export function trackEvent(eventName: string, eventData: EventData = {}) {
  if (typeof window === "undefined") return;
  const eventObject: EventData = { event: eventName, timestamp: new Date().toISOString(), ...eventData };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(eventObject);
  console.info("Custom event triggered:", eventName, eventObject);
  document.dispatchEvent(new CustomEvent("customEventTracked", { detail: { eventName, eventData }, bubbles: true, cancelable: true }));
}

/** An enquiry was accepted as a new lead. */
export function trackFormSubmitted({ program, source, grade }: { program: ProgramSlug; source: "hero" | "cta"; grade: string }) {
  trackEvent(`${program}-pgosFormSubmitted`, {
    formId: `${program}-${source}-form`,
    formType: "main_enquiry",
    formSource: source,
    program,
    grade,
  });
}

/** A tel: link was clicked. */
export function trackPhoneClick(link: HTMLAnchorElement, program: ProgramSlug = "cbse") {
  trackEvent(`${program}-mobevenT`, {
    phoneNumber: link.getAttribute("href")?.replace(/^tel:/, "") ?? "",
    elementText: (link.textContent ?? "").trim(),
    pageUrl: window.location.href,
    pageTitle: document.title,
    program,
  });
}

let installed = false;

/** Exposes window.PGOSEvents and announces the tracking as loaded, once per page load (called by LeadBootstrap). */
export function installPgosEvents() {
  if (typeof window === "undefined" || installed) return;
  installed = true;
  window.PGOSEvents = {
    track: trackEvent,
    // The group's site script re-attaches DOM listeners here; on these pages the components push the events themselves.
    initialize: () => {},
  };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "eventsSystemLoaded", message: "PGOS Events System Initialized Successfully" });
}

/** The standard Tag Manager loader snippet for one container. */
export function gtmLoaderScript(gtmId: string) {
  return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`;
}
