"use client";

import { useEffect } from "react";
import type { BranchSlug } from "@/content/branches";
import { trackFormSubmitted } from "@/lib/gtm";
import { takeThankYou } from "@/lib/thankYou";

/**
 * Fires the Tag Manager conversion event on a branch's thank-you page, once
 * per accepted enquiry: the form leaves a note before opening the page
 * (src/lib/thankYou.ts), so reloads and direct visits push nothing.
 * Renders nothing.
 */
export function ThankYouTracker({ school }: { school: BranchSlug }) {
  useEffect(() => {
    const pending = takeThankYou(school);
    if (pending) trackFormSubmitted(pending);
  }, [school]);

  return null;
}
