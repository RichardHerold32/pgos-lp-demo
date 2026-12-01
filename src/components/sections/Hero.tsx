import Image from "next/image";
import { Fragment } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import type { Branch } from "@/content/branches";
import type { CurriculumOffer } from "@/content/enquiry";
import { HERO_PHOTOS } from "@/content/images";
import type { BranchContent } from "@/content/types";
import { accent } from "@/lib/ui";

type HeroProps = {
  branch: Branch;
  hero: BranchContent["hero"];
  /** The curricula the branch offers, for the strip under the photo. */
  curricula: CurriculumOffer[];
  /** "Early Years and CBSE, from Nursery to Grade X." */
  summary: string;
};

// White hero with a full-width green strip under the photo. The section itself is the grid on desktop, so
// the strip can span the full width.
//   1200px and up: three columns, centred as a group. The photo arch on the left, the headline in the
//                  middle, the enquiry form on the right.
//   992–1199px:    two columns. Centred headline over the photo on the left, the form on the right.
//   below 992px:   stacked. Headline, photo, strip, form.
export default function Hero({ branch, hero, curricula, summary }: HeroProps) {
  const photo = HERO_PHOTOS[hero.image];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white lg:grid lg:grid-cols-[minmax(12px,1fr)_minmax(0,740px)_minmax(0,400px)_minmax(12px,1fr)] xl:grid-cols-[minmax(12px,1fr)_auto_minmax(0,390px)_auto_minmax(0,1fr)]"
    >
      {/* From 1200px this wrapper dissolves (`contents`), so the headline and the photo are separate columns. */}
      <div className="flex flex-col lg:col-start-2 lg:row-start-1 lg:pl-3 xl:contents">
        {/* The hero text fades up on page load (`fade-up`, no script needed); other sections fade up on scroll. */}
        <div className="px-5 pt-7 text-center sm:pt-9 lg:px-0 lg:pt-8 xl:col-start-3 xl:row-start-1 xl:self-center xl:py-6 xl:pl-7 xl:pr-2 xl:text-left">
          <p className="fade-up inline-flex items-center gap-2 rounded-full bg-mint-100 px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.1em] text-green lg:text-[14px] xl:text-[13px]">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sun opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-sun" />
            </span>
            Admissions Open 2027–28
          </p>
          {/* The school's brand name, then its locality in green on its own line from 1200px. */}
          <h1 className="fade-up reveal-1 mt-3 font-heading text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy sm:text-[42px] lg:text-[36px] xl:mt-5 xl:text-[42px] 2xl:text-[48px]">
            {branch.brandName}, <span className="text-green xl:block">{branch.area}</span>
          </h1>
          {/* The branch's own headline: plain, then the serif italic accent of the Pallavi pages. */}
          <p className="fade-up reveal-2 mx-auto mt-3 max-w-[520px] text-balance text-[18px] leading-[1.35] text-navy lg:mt-2.5 lg:max-w-none xl:mx-0 xl:mt-4 xl:max-w-[340px] xl:text-[19px]">
            {hero.tagline.plain} <span className={`${accent} text-[1.18em] leading-none text-green`}>{hero.tagline.accent}</span>
          </p>
          <p className="fade-up reveal-2 mx-auto mt-2.5 max-w-[460px] text-balance text-[15px] leading-[1.5] text-muted lg:max-w-none xl:mx-0 xl:max-w-[320px] xl:text-[16px]">
            {summary}
          </p>
        </div>

        {/* The photo stands on the strip in an arch frame (the Pallavi pages' arch photo), ringed in mint.
            On desktop the frame's width follows the window height, so the strip stays on screen on short
            laptops; from 1200px it also leaves 390px each for the headline and the form. */}
        <div className="relative mx-auto mt-5 aspect-[1080/1050] w-full max-w-[520px] lg:mt-3 lg:w-[min(100%,max(380px,(100svh_-_318px)_*_1.028))] lg:max-w-[760px] xl:col-start-2 xl:row-start-1 xl:mt-4 xl:w-[clamp(380px,min(100vw_-_804px,(100svh_-_155px)_*_1.028),820px)] xl:max-w-none xl:self-end">
          <div className="absolute inset-x-[7%] bottom-0 top-[5%] overflow-hidden rounded-t-[999px] bg-mint-100 shadow-[0_0_0_10px_var(--color-mint-100),0_0_0_20px_var(--color-cream)]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 520px) 100vw, (max-width: 991px) 520px, 820px"
              loading="eager"
              fetchPriority="high"
              className={`object-cover ${photo.position ?? ""}`}
            />
          </div>
        </div>
      </div>

      <div className="relative flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-[linear-gradient(90deg,var(--color-navy2),var(--color-green)_30%,var(--color-green)_70%,var(--color-navy2))] px-4 py-3 font-heading text-[18px] font-bold tracking-[0.2em] text-white sm:gap-x-6 sm:text-[24px] lg:col-span-full lg:row-start-2 lg:py-3.5 lg:text-[28px]">
        {curricula.map((offer, index) => (
          <Fragment key={offer.key}>
            {index > 0 && (
              <span aria-hidden="true" className="font-normal text-white/60">
                |
              </span>
            )}
            <span>{offer.strip}</span>
          </Fragment>
        ))}
      </div>

      <div
        id="banner-form-row"
        className="bg-cream px-4 py-7 sm:py-9 lg:col-start-3 lg:row-start-1 lg:self-center lg:bg-transparent lg:py-8 lg:pl-8 lg:pr-7 xl:col-start-4 xl:w-[390px] xl:py-5 xl:pl-3 xl:pr-8"
      >
        {/* Desktop: a green panel sits offset behind the white form card. */}
        <div className="relative mx-auto max-w-[460px] lg:before:absolute lg:before:inset-0 lg:before:translate-x-2.5 lg:before:translate-y-2.5 lg:before:rounded-[24px] lg:before:bg-green">
          <div className="relative">
            <EnquiryForm variant="banner" />
          </div>
        </div>
      </div>
    </section>
  );
}
