"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { installPgosEvents } from "@/lib/gtm";
import { captureLeadAttribution } from "@/lib/leadAttribution";

/**
 * Runs once per page view from the root layout: remembers the campaign
 * parameters of the current address (utm_source, utm_medium, utm_campaign,
 * gclid, fbclid), which the enquiry form reads back when a lead is sent, and
 * announces the group's event tracking as loaded (src/lib/gtm.ts). It does
 * not ask for the visitor's location. Renders nothing.
 */
export function LeadBootstrap() {
  const pathname = usePathname();

  useEffect(() => {
    installPgosEvents();
  }, []);

  useEffect(() => {
    captureLeadAttribution();
  }, [pathname]);

  return null;
}
