"use client";

import type { ReactNode } from "react";
import { trackPhoneClick } from "@/lib/gtm";

/** A tel: link that reports its clicks to Tag Manager (the group's mobevenT event, src/lib/gtm.ts). */
export default function PhoneLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={className} onClick={(event) => trackPhoneClick(event.currentTarget)}>
      {children}
    </a>
  );
}
