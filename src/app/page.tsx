import type { Metadata } from "next";
import Image from "next/image";
import Icon from "@/components/Icon";
import { BRANCH_LIST, GROUP_NAME } from "@/content/branches";
import { curriculaOffered } from "@/content/enquiry";
import { accent, badge, containerLg } from "@/lib/ui";

// The site's front door: every campus of the group, each linking to its own admissions page
// (/<branch>/admissions/). Not indexed; the branch pages are the landing pages.
export const metadata: Metadata = {
  title: `${GROUP_NAME} | Admissions 2027–28 | Choose Your Campus`,
  description: `Admissions open for 2027–28 at the ${GROUP_NAME}, Hyderabad. Choose a campus to see its curricula and enquire.`,
  robots: { index: false, follow: false },
};

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col bg-cream">
      <header className="bg-white shadow-[0_1px_0_#e9edeb]">
        <div className={`${containerLg} flex items-center gap-3 py-3`}>
          <Image
            src="/assets/images/logos/pgos-emblem.png"
            alt=""
            width={640}
            height={640}
            loading="eager"
            className="size-12 flex-none sm:size-14"
          />
          <div className="min-w-0">
            <div className="font-heading text-[20px] font-bold leading-[1.1] tracking-[-0.02em] text-navy sm:text-[24px]">{GROUP_NAME}</div>
            <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-green sm:text-[13px]">Established 1994 · Hyderabad</div>
          </div>
        </div>
      </header>

      <main className={`${containerLg} flex-1 pb-14 pt-10 lg:pb-20 lg:pt-14`}>
        <div className="text-center">
          <p className={`fade-up ${badge}`}>
            <span aria-hidden="true" className="size-2 rounded-full bg-sun" />
            Admissions Open 2027–28
          </p>
          <h1 className="fade-up reveal-1 mx-auto mt-4 max-w-[820px] font-heading text-[36px] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy sm:text-[48px] lg:text-[60px]">
            Choose your campus, <span className={`${accent} text-green`}>begin the journey.</span>
          </h1>
          <p className="fade-up reveal-2 mx-auto mt-4 max-w-[620px] text-[17px] leading-[1.6] text-muted lg:text-[19px]">
            Nine campuses across Hyderabad. Pick the one closest to you to see what it offers and to speak with its admissions team.
          </p>
        </div>

        <ul className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
          {BRANCH_LIST.map((branch) => (
            <li key={branch.slug}>
              {/* A plain link (full page load), so the branch's page starts with its own Tag Manager container. */}
              <a
                href={branch.path}
                aria-label={`${branch.name}: admissions`}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_8px_24px_rgb(12_46_24/0.06)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green"
              >
                <div className="flex aspect-[16/7] items-center justify-center px-7 py-6">
                  <Image
                    src={branch.logo.src}
                    alt=""
                    width={branch.logo.width}
                    height={branch.logo.height}
                    className="h-auto max-h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-1 items-center justify-between gap-3 border-t-[3px] border-sun px-5 py-4">
                  <div className="min-w-0">
                    <h2 className="font-heading text-[20px] font-bold leading-[1.15] tracking-[-0.02em] text-navy">{branch.shortName}</h2>
                    <p className="mt-1 text-[13px] font-bold uppercase tracking-[0.1em] text-green">
                      {curriculaOffered(branch.slug)
                        .map((offer) => offer.title)
                        .join(" · ")}
                    </p>
                  </div>
                  <span className="grid size-11 flex-none place-items-center rounded-full bg-green text-white transition-colors duration-200 group-hover:bg-navy2">
                    <Icon name="ArrowRight" className="size-5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </main>

      <footer className="bg-deep py-6 text-center text-[13px] leading-[1.6] text-white/70">
        <div className={containerLg}>© 2026 {GROUP_NAME}, established 1994.</div>
      </footer>
    </div>
  );
}
