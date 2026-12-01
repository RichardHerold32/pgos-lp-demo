"use client";

import Image from "next/image";
import Icon from "@/components/Icon";
import { DIFFERENCE_PHOTOS } from "@/content/images";
import type { BranchContent } from "@/content/types";
import { containerLg, eyebrow, heading, iconBlue, iconGold, intro, section, sectionHead } from "@/lib/ui";
import { useCarousel } from "@/lib/useCarousel";

type DifferenceProps = {
  /** "PMS Alwal" */
  shortName: string;
  difference: BranchContent["difference"];
};

const CARD_COUNT = 6;

// Below 768px the cards are a slider: one card per view on phones, two on small tablets.
// From 768px up they are a grid and nothing slides. Must stay in step with the slide widths below.
function getVisibleCount() {
  if (window.innerWidth <= 576) return 1;
  if (window.innerWidth <= 767) return 2;
  return CARD_COUNT;
}

const navButton =
  "grid size-[42px] flex-none place-items-center rounded-full bg-green text-white transition-[background-color,opacity] duration-200 hover:bg-navy2 disabled:pointer-events-none disabled:opacity-30";

export default function Difference({ shortName, difference }: DifferenceProps) {
  const cards = difference.cards.map((card) => ({ ...card, photo: DIFFERENCE_PHOTOS[card.image] }));
  const { visible, current, maxIndex, dragging, goTo, trackTransform, viewport } = useCarousel(
    CARD_COUNT,
    getVisibleCount,
    1,
  );
  const sliding = visible < CARD_COUNT;

  return (
    <section className={`${section} bg-cream`} id="difference">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>The {shortName} Difference</div>
          <h2 className={heading}>Experiences That Go Beyond the Classroom</h2>
          <p className={intro}>{difference.intro}</p>
        </div>
        <div role="group" aria-roledescription="carousel" aria-label={`The ${shortName} Difference`}>
          {/* Slider below 768px: drag, swipe or use the buttons. Negative margin cancels the slides' side padding. */}
          <div
            className={`mt-6 max-md:-mx-1.5 max-md:touch-pan-y max-md:select-none max-md:overflow-hidden max-md:pb-2 ${
              dragging ? "max-md:cursor-grabbing" : "max-md:cursor-grab"
            }`}
            {...(sliding ? viewport : {})}
          >
            {/* The first and last cards are wide photo panels with the text over the photo; the four between
                are photo-on-top cards. Two columns on tablets, four on wide screens. */}
            <div
              className={`flex will-change-transform max-md:[transform:var(--track)] motion-reduce:transition-none md:grid md:grid-cols-2 md:gap-4 md:will-change-auto xl:grid-cols-4 ${
                dragging ? "" : "max-md:transition-transform max-md:duration-500 max-md:ease-[cubic-bezier(.22,.61,.36,1)]"
              }`}
              style={{ "--track": trackTransform } as React.CSSProperties}
            >
              {cards.map((card, index) => {
                const featured = index === 0 || index === CARD_COUNT - 1;
                const slide = `max-w-full flex-[0_0_100%] px-1.5 sm:max-w-[50%] sm:flex-[0_0_50%] md:max-w-none md:px-0 ${
                  featured ? "md:col-span-2" : ""
                }`;

                if (featured) {
                  return (
                    <div key={card.title} data-slide={index} className={slide}>
                      <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-deep shadow-[0_8px_24px_rgb(12_46_24/0.12)] transition-[transform,box-shadow] duration-300 ease-out md:min-h-[420px] md:justify-end md:hover:-translate-y-1 md:hover:shadow-card">
                        {/* Phones: the photo sits above the text. Wider screens: it fills the card behind the text. */}
                        <div className="relative aspect-[16/10] overflow-hidden md:absolute md:inset-0 md:aspect-auto">
                          <Image
                            src={card.photo.src}
                            alt={card.photo.alt}
                            fill
                            draggable={false}
                            sizes="(max-width: 576px) 100vw, (max-width: 767px) 50vw, (max-width: 1199px) 100vw, 50vw"
                            className={`object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.04] ${card.photo.position ?? ""}`}
                          />
                        </div>
                        {/* Clear over the faces, deep green behind the text. */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_46_23/0)_30%,rgb(10_46_23/0.7)_62%,rgb(10_46_23/0.94)_100%)] max-md:hidden"
                        />
                        <div className="relative p-6 max-sm:p-5 md:p-8">
                          <div className="grid size-[48px] place-items-center rounded-[14px] bg-sun text-navy">
                            <Icon name={card.icon} className="size-[22px]" />
                          </div>
                          <h3 className="mt-4 font-heading text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-white md:text-[30px]">
                            {card.title}
                          </h3>
                          <p className="mt-2 max-w-[480px] text-[16px] leading-[1.6] text-white/85 lg:text-[17px] lg:leading-[28px]">
                            {card.text}
                          </p>
                          <span className="mt-4 inline-flex rounded-full bg-white/12 px-3.5 py-2 text-[14px] font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm">
                            {card.tag}
                          </span>
                        </div>
                      </article>
                    </div>
                  );
                }

                return (
                  <div key={card.title} data-slide={index} className={slide}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_8px_24px_rgb(12_46_24/0.05)] transition-[transform,box-shadow] duration-300 ease-out md:hover:-translate-y-1 md:hover:shadow-card">
                      <div className="relative">
                        <div className="relative aspect-[16/10] overflow-hidden bg-mint-100">
                          <Image
                            src={card.photo.src}
                            alt={card.photo.alt}
                            fill
                            draggable={false}
                            sizes="(max-width: 576px) 100vw, (max-width: 1199px) 50vw, 25vw"
                            className={`object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.05] ${card.photo.position ?? ""}`}
                          />
                        </div>
                        {/* The icon chip straddles the photo's bottom edge. */}
                        <div
                          className={`absolute -bottom-6 left-5 grid size-[48px] place-items-center rounded-[14px] ring-4 ring-white ${
                            index % 2 === 0 ? iconBlue : iconGold
                          }`}
                        >
                          <Icon name={card.icon} className="size-[22px]" />
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col px-5 pb-5 pt-10">
                        <h3 className="font-heading text-[20px] font-bold leading-[1.25] tracking-[-0.02em] text-navy">
                          {card.title}
                        </h3>
                        <p className="mt-2 flex-1 text-[16px] leading-[1.6] text-muted">{card.text}</p>
                        <span className="mt-4 inline-flex self-start rounded-full bg-mint-100 px-3.5 py-2 text-[14px] font-semibold text-green">
                          {card.tag}
                        </span>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Slider controls, shown only where the cards slide. */}
          <div className="mt-3 flex items-center justify-center gap-4 md:hidden">
            <button
              type="button"
              aria-label="Previous card"
              disabled={current === 0}
              onClick={() => goTo(current - 1)}
              className={navButton}
            >
              <Icon name="ChevronLeft" className="size-5" />
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }, (_, dot) => (
                <button
                  key={dot}
                  type="button"
                  aria-label={`Card ${dot + 1}`}
                  aria-current={dot === current}
                  onClick={() => goTo(dot)}
                  className={`h-2.5 rounded-full transition-[width,background-color,opacity] duration-300 ${
                    dot === current ? "w-6 bg-sun opacity-100" : "w-2.5 bg-green opacity-25"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next card"
              disabled={current === maxIndex}
              onClick={() => goTo(current + 1)}
              className={navButton}
            >
              <Icon name="ChevronRight" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
