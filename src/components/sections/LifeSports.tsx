"use client";

import Image from "next/image";
import Icon from "@/components/Icon";
import type { SportCard } from "@/content/images";
import { useCarousel } from "@/lib/useCarousel";

type LifeSportsProps = {
  /** "PMS Alwal" */
  shortName: string;
  /** The figure in the gold badge: "11", "5+". */
  number: string;
  title: string;
  /** The branch's sports that have a photo. The cards are portrait. */
  cards: SportCard[];
  /** The branch's other sports, listed as chips. */
  others: string[];
};

// Must stay in step with the slide widths set in the class names below.
function getVisibleCount() {
  if (window.innerWidth <= 576) return 2;
  if (window.innerWidth <= 1199) return 3;
  return 4;
}

const navButton =
  "grid size-[42px] flex-none place-items-center rounded-full bg-green text-white transition-[background-color,opacity] duration-200 hover:bg-navy2 disabled:pointer-events-none disabled:opacity-30 max-sm:size-9";

// The branch's sports: a slider of photo cards, then the sports without a photo as chips. With too few
// photos to slide, the cards sit centred and the controls are left out.
export default function LifeSports({ shortName, number, title, cards, others }: LifeSportsProps) {
  const { visible, current, maxIndex, dragging, goTo, trackTransform, viewport } = useCarousel(cards.length, getVisibleCount, 4);
  const sliding = cards.length > visible;

  return (
    <div className="mt-10 max-sm:mt-8" role="group" aria-roledescription="carousel" aria-label={`Sports at ${shortName}`}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="grid h-[52px] min-w-[52px] flex-none place-items-center rounded-[14px] bg-sun px-3 font-heading text-[22px] font-bold tracking-[-0.02em] text-navy max-sm:h-11 max-sm:min-w-11 max-sm:text-[18px]">
            {number}
          </span>
          <h3 className="reveal font-heading text-[16px] font-bold leading-[1.25] tracking-[-0.01em] text-navy sm:text-[20px] lg:text-[24px]">{title}</h3>
        </div>
        {sliding && (
          <div className="flex flex-none gap-2">
            <button type="button" aria-label="Previous sports" disabled={current === 0} onClick={() => goTo(current - 1)} className={navButton}>
              <Icon name="ChevronLeft" className="size-5 max-sm:size-4" />
            </button>
            <button type="button" aria-label="Next sports" disabled={current === maxIndex} onClick={() => goTo(current + 1)} className={navButton}>
              <Icon name="ChevronRight" className="size-5 max-sm:size-4" />
            </button>
          </div>
        )}
      </div>
      {cards.length > 0 && (
        // Negative margin cancels the slides' side padding.
        <div
          className={`-mx-[6px] mt-4 touch-pan-y select-none overflow-hidden lg:-mx-2 ${dragging ? "cursor-grabbing" : sliding ? "cursor-grab" : ""}`}
          {...(sliding ? viewport : {})}
        >
          <div
            className={`flex will-change-transform motion-reduce:transition-none ${sliding ? "" : "justify-center"} ${
              dragging ? "" : "transition-transform duration-500 ease-[cubic-bezier(.22,.61,.36,1)]"
            }`}
            style={{ transform: sliding ? trackTransform : undefined }}
          >
            {cards.map((sport, slide) => (
              <div
                key={sport.label}
                data-slide={slide}
                className="max-w-[50%] flex-[0_0_50%] px-[6px] sm:max-w-[33.333%] sm:flex-[0_0_33.333%] lg:px-2 xl:max-w-[25%] xl:flex-[0_0_25%]"
              >
                <figure className="group relative aspect-[4/5] overflow-hidden rounded-[20px] bg-mint-100">
                  <Image
                    src={sport.src}
                    alt={sport.alt}
                    fill
                    draggable={false}
                    sizes="(max-width: 576px) 50vw, (max-width: 1199px) 33vw, 25vw"
                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${sport.position ?? ""}`}
                  />
                  {/* Clear over the photo, deep green only behind the label. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_46_23/0)_55%,rgb(10_46_23/0.5)_80%,rgb(10_46_23/0.85)_100%)]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 font-heading text-[15px] font-bold leading-[1.2] tracking-[-0.01em] text-white sm:text-[18px] lg:p-5 lg:text-[20px]">
                    {sport.label}
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Progress: the thumb is as wide as the share of cards in view. */}
      {sliding && (
        <div className="mx-auto mt-5 h-1 w-full max-w-[220px] overflow-hidden rounded-full bg-green/15" aria-hidden="true">
          <div
            className="h-full rounded-full bg-sun transition-[margin-left] duration-500 ease-[cubic-bezier(.22,.61,.36,1)] motion-reduce:transition-none"
            style={{
              width: `${(visible / cards.length) * 100}%`,
              marginLeft: `${(current / cards.length) * 100}%`,
            }}
          />
        </div>
      )}
      {others.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="text-[14px] font-bold uppercase tracking-[0.1em] text-green">{cards.length > 0 ? "Also on offer" : "On offer"}</span>
          {others.map((sport) => (
            <span key={sport} className="inline-flex h-9 items-center rounded-full border border-line bg-white px-4 text-[15px] font-semibold text-navy">
              {sport}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
