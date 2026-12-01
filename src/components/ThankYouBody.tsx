import type { CSSProperties } from "react";
import Image from "next/image";
import Icon, { type IconKey } from "@/components/Icon";
import { ThankYouArt } from "@/components/ThankYouArt";
import { ThankYouTracker } from "@/components/ThankYouTracker";
import type { Branch } from "@/content/branches";

// A branch's thank-you page: the school's logo over "Thank You!", the envelope illustration, what happens
// next and a button back to the branch's page. The enquiry form opens it once the enquiry has been accepted.
// Animations are in globals.css (.lp-thank-you).

const STEPS: { icon: IconKey; title: string; text: string }[] = [
  { icon: "ClipboardCheck", title: "We review your enquiry", text: "Our admissions team has your details." },
  { icon: "PhoneCall", title: "We call you back", text: "Within one working day." },
  { icon: "School", title: "You visit the campus", text: "Meet our teachers and see the school." },
];

/** Delay for the staggered fade-up (see .lp-thank-you__rise in globals.css). */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function ThankYouBody({ branch }: { branch: Branch }) {
  return (
    <main className="lp-thank-you flex min-h-svh flex-col items-center px-4 pb-14 pt-8 text-center lg:pb-20 lg:pt-10">
      {/* Plain links (full page loads), so Tag Manager sees each page view. */}
      <a href={branch.path} className="inline-flex shrink-0 items-center" aria-label={branch.name}>
        <Image
          src={branch.logo.src}
          alt={branch.name}
          width={branch.logo.width}
          height={branch.logo.height}
          loading="eager"
          className="h-10 w-auto max-w-[86vw] lg:h-[52px]"
        />
      </a>

      {/* Tag Manager conversion event, once per accepted enquiry. */}
      <ThankYouTracker school={branch.slug} />

      <section className="flex w-full flex-1 flex-col items-center justify-center pt-8 lg:pt-10">
        <p
          className="lp-thank-you__rise inline-flex items-center gap-1.5 rounded-full bg-mint-100 px-3.5 py-1.5 text-[13px] font-semibold text-green"
          style={delay(0)}
        >
          <Icon name="CircleCheck" className="size-4" />
          Enquiry received
        </p>
        <h1
          className="lp-thank-you__rise mt-5 font-heading text-[46px] font-bold leading-none tracking-[-0.03em] text-navy lg:text-[64px]"
          style={delay(80)}
        >
          Thank You!
        </h1>
        <p className="lp-thank-you__rise mt-2.5 text-[16px] text-muted lg:text-[19px]" style={delay(160)}>
          for choosing {branch.shortName}
        </p>

        <ThankYouArt className="mt-5 h-auto w-[290px] lg:mt-6 lg:w-[380px]" />

        <p
          className="lp-thank-you__rise mt-5 text-[16px] leading-[1.7] text-navy lg:mt-6 lg:text-[18px]"
          style={delay(500)}
        >
          Your submission has been received.
          <br />
          We will be in touch and contact you soon!
        </p>

        <ol
          className="lp-thank-you__rise mt-8 grid w-full max-w-[360px] gap-3 text-left sm:max-w-[860px] sm:grid-cols-3 lg:mt-10"
          style={delay(620)}
          aria-label="What happens next"
        >
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="flex items-start gap-3 rounded-2xl border border-line bg-white/80 p-4 backdrop-blur-sm"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint-100 text-green">
                <Icon name={step.icon} className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-navy">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </span>
                <span className="mt-0.5 block text-[13.5px] leading-snug text-muted">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <a
          href={branch.path}
          className="lp-thank-you__rise group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-green px-8 text-[16px] font-semibold text-white shadow-[0_10px_24px_-10px_rgb(12_46_24/0.55)] transition hover:-translate-y-0.5 hover:bg-navy2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2 lg:mt-10 lg:h-[52px]"
          style={delay(740)}
        >
          Back to {branch.shortName}
          <Icon name="ArrowRight" className="size-[18px] transition-transform group-hover:translate-x-0.5" />
        </a>
      </section>
    </main>
  );
}
