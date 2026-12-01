"use client";

import Icon from "@/components/Icon";
import type { Testimonial } from "@/content/types";
import { containerLg, eyebrow, heading, section, sectionHead } from "@/lib/ui";
import { useCarousel } from "@/lib/useCarousel";

// Must stay in step with the slide widths set in the class names below.
function getVisibleCount() {
  if (window.innerWidth <= 576) return 1;
  if (window.innerWidth <= 991) return 2;
  return 3;
}

const navButton =
  "grid size-[42px] flex-none place-items-center rounded-full bg-green text-white transition-[background-color,opacity] duration-200 hover:bg-navy2 disabled:pointer-events-none disabled:opacity-30";

/** "Sravanthi Reddy" → "SR" */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .slice(0, 2)
    .join("")
    .toUpperCase();

// The avatar chips cycle through the page's greens and gold.
const AVATAR_TONES = ["bg-green text-white", "bg-sun text-navy", "bg-mint-200 text-green"];

// Parent quotes as cards: three in view on desktop, two on tablets, one on phones; drag, swipe or use the buttons.
// The section is left out when a branch has no quotes.
export default function Testimonials({ quotes }: { quotes: Testimonial[] }) {
  const { visible, current, maxIndex, dragging, goTo, trackTransform, viewport } = useCarousel(quotes.length, getVisibleCount, 3);

  if (quotes.length === 0) return null;
  const sliding = visible < quotes.length;

  return (
    <section className={section} id="parents">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>Parent Voices</div>
          <h2 className={heading}>Trusted by Families, Chosen for a Confident Start.</h2>
        </div>
        <div role="group" aria-roledescription="carousel" aria-label="Parent voices">
          {/* Negative margin cancels the slides' side padding; vertical padding leaves room for the card shadows. */}
          <div
            className={`-mx-2 mt-3 touch-pan-y select-none overflow-hidden py-4 ${dragging ? "cursor-grabbing" : sliding ? "cursor-grab" : ""}`}
            {...(sliding ? viewport : {})}
          >
            <div
              className={`flex will-change-transform motion-reduce:transition-none ${
                dragging ? "" : "transition-transform duration-500 ease-[cubic-bezier(.22,.61,.36,1)]"
              }`}
              style={{ transform: trackTransform }}
            >
              {quotes.map((item, slide) => (
                <div
                  key={item.name}
                  data-slide={slide}
                  className="max-w-full flex-[0_0_100%] px-2 sm:max-w-[50%] sm:flex-[0_0_50%] lg:max-w-[33.333%] lg:flex-[0_0_33.333%]"
                >
                  <figure className="relative flex h-full flex-col rounded-[24px] border border-line bg-white p-6 shadow-[0_8px_24px_rgb(12_46_24/0.06)] max-sm:p-5">
                    {/* Gold quote chip on the card's top edge, mint watermark behind the text. */}
                    <span className="grid size-11 flex-none place-items-center rounded-[14px] bg-sun text-navy shadow-[0_6px_14px_rgb(242_178_51/0.25)]">
                      <Icon name="Quote" className="size-5" />
                    </span>
                    <Icon name="Quote" className="pointer-events-none absolute right-5 top-5 size-16 text-mint-100" strokeWidth={1.5} />
                    <blockquote className="relative mt-5 flex-1 font-heading text-[18px] font-medium leading-[1.45] tracking-[-0.01em] text-navy lg:text-[19px]">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                      <span
                        aria-hidden="true"
                        className={`grid size-11 flex-none place-items-center rounded-full text-[14px] font-bold ${AVATAR_TONES[slide % AVATAR_TONES.length]}`}
                      >
                        {initials(item.name)}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[16px] font-semibold leading-[1.3] text-navy">{item.name}</span>
                        <span className="block text-[14px] leading-[1.4] text-muted">{item.meta}</span>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>
          {/* Slider controls, shown only when some cards are out of view. */}
          {sliding && (
            <div className="mt-2 flex items-center justify-center gap-4">
              <button type="button" aria-label="Previous quotes" disabled={current === 0} onClick={() => goTo(current - 1)} className={navButton}>
                <Icon name="ChevronLeft" className="size-5" />
              </button>
              <div className="flex items-center gap-2">
                {Array.from({ length: maxIndex + 1 }, (_, dot) => (
                  <button
                    key={dot}
                    type="button"
                    aria-label={`Quotes ${dot + 1}`}
                    aria-current={dot === current}
                    onClick={() => goTo(dot)}
                    className={`h-2.5 rounded-full transition-[width,background-color,opacity] duration-300 ${
                      dot === current ? "w-6 bg-sun opacity-100" : "w-2.5 bg-green opacity-25"
                    }`}
                  />
                ))}
              </div>
              <button type="button" aria-label="Next quotes" disabled={current === maxIndex} onClick={() => goTo(current + 1)} className={navButton}>
                <Icon name="ChevronRight" className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
