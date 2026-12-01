import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { LeadBootstrap } from "@/components/LeadBootstrap";
import { GROUP_NAME } from "@/content/branches";
import "./globals.css";

// The Pallavi Group landing pages' self-hosted fonts: Bricolage Grotesque for headings,
// Instrument Sans for everything else, Instrument Serif Italic for the accent line.
const bricolage = localFont({
  src: "../fonts/bricolage-latin.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const instrument = localFont({
  src: "../fonts/instrument-latin.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

const instrumentSerif = localFont({
  src: "../fonts/instrument-serif-italic-latin.woff2",
  variable: "--font-instrument-serif",
  weight: "400",
  style: "italic",
  display: "swap",
});

// The chat widget stays off unless its ID is provided in the environment.
const KENYT_BOT_ID = process.env.NEXT_PUBLIC_KENYT_BOT_ID;

// Site-wide defaults. Each branch page sets its own title, description, canonical URL and Open Graph
// tags (src/app/[branch]/admissions/page.tsx); the thank-you pages set their own title.
export const metadata: Metadata = {
  // Absolute base for the canonical and Open Graph URLs; set NEXT_PUBLIC_SITE_URL to the live address.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${GROUP_NAME} | Admissions 2027–28, Hyderabad`,
  description: `Admissions open for 2027–28 at the ${GROUP_NAME}, Hyderabad. Book your child's seat.`,
  // Kept from before: not indexed. Switch to { index: true, follow: true } once the pages are live.
  robots: { index: false, follow: false },
  // Icons: src/app/favicon.ico, icon.png and apple-icon.png (the Pallavi Group crest).
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${bricolage.variable} ${instrument.variable} ${instrumentSerif.variable} antialiased`}>
      <body>
        {/* Remembers campaign parameters (utm_*, gclid, fbclid); the enquiry form sends them with every lead. */}
        <LeadBootstrap />
        {children}
        {/* Google Tag Manager is per branch: each branch's own container loads in src/app/[branch]/layout.tsx. */}
        {KENYT_BOT_ID && (
          <Script
            src="https://www.kenyt.ai/botapp/ChatbotUI/dist/js/bot-loader.js"
            data-bot={KENYT_BOT_ID}
            strategy="lazyOnload"
          />
        )}
      </body>
    </html>
  );
}
