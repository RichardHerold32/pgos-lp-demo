"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import Icon from "@/components/Icon";
import type { Branch } from "@/content/branches";
import { CAMPUS_PHOTOS } from "@/content/images";
import { containerLg, eyebrow, heading, section, sectionHead } from "@/lib/ui";
import { useCarousel } from "@/lib/useCarousel";

type SchoolsProps = {
  /** The group's other campuses; each card opens that campus's admissions page. */
  campuses: Pick<Branch, "slug" | "name" | "brandName" | "area" | "path">[];
};

/** Milliseconds each position stays before the slider moves on by itself. */
const AUTOPLAY_MS = 4500;

// Cards in view: four on wide screens, three on laptops, two on tablets, one on phones.
// Must stay in step with the slide widths set in the class names below.
function getVisibleCount() {
  if (window.innerWidth >= 1200) return 4;
  if (window.innerWidth >= 992) return 3;
  if (window.innerWidth >= 576) return 2;
  return 1;
}

const navButton =
  "grid size-12 flex-none place-items-center rounded-full bg-white text-navy shadow-[0_10px_24px_-8px_rgb(12_46_24/0.35)] ring-1 ring-line transition-[background-color,color,transform,box-shadow] duration-300 ease-[cubic-bezier(.22,.61,.36,1)] hover:scale-105 hover:bg-green hover:text-white hover:ring-green active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun max-lg:size-11";

// The group's other campuses as photo cards, each with only the school's name over a soft deep-green
// veil, in a slider that moves on by itself and loops. Drag it with the mouse, swipe it, or use the
// buttons and dots. It holds still while the visitor points at it, tabs into it, drags it, or has the
// section out of view, and never moves by itself for visitors who prefer reduced motion.
export default function Schools({ campuses }: SchoolsProps) {
  const { visible, current, maxIndex, dragging, goTo, trackTransform, viewport } = useCarousel(campuses.length, getVisibleCount, 4);

  const rootRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const canSlide = maxIndex > 0;
  const playing = canSlide && !reducedMotion && inView && pageVisible && !hovered && !focused && !dragging;

  // Looping: past the last position comes the first, before the first comes the last.
  const next = () => goTo(current >= maxIndex ? 0 : current + 1);
  const prev = () => goTo(current <= 0 ? maxIndex : current - 1);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      query.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The latest goTo, for the timer below (goTo is a new function on every render).
  const goToRef = useRef(goTo);
  useEffect(() => {
    goToRef.current = goTo;
  });

  // One timer per position: a click, a drag or a dot starts the count again from the new position.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => goToRef.current(current >= maxIndex ? 0 : current + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [playing, current, maxIndex]);

  // Keyboard focus inside the slider holds it still; a mouse click on a button or dot does not.
  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).matches(":focus-visible")) setFocused(true);
  };
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  };

  return (
    <section className={`${section} bg-cream`} id="schools">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>Our Campuses</div>
          <h2 className={heading}>One Group Across Hyderabad. Find the Campus Closest to You.</h2>
        </div>

        <div
          ref={rootRef}
          className="relative mt-4"
          role="region"
          aria-roledescription="carousel"
          aria-label="Our campuses"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          {/* The clipping box reaches past the cards on every side so their shadows show; from 992px its side
              edges fade out, so the shadows (and the next cards' edges) trail off instead of being cut. On
              phones it runs to the screen edges. */}
          <div
            className={`-mx-3 touch-pan-y select-none overflow-hidden px-1 pb-12 pt-3 lg:-mx-8 lg:px-6 lg:[mask-image:linear-gradient(90deg,transparent,#000_24px,#000_calc(100%-24px),transparent)] ${
              dragging ? "cursor-grabbing" : canSlide ? "cursor-grab" : ""
            }`}
            {...viewport}
          >
            <ul
              className={`flex will-change-transform motion-reduce:transition-none ${
                dragging ? "" : "transition-transform duration-[800ms] ease-[cubic-bezier(.22,.61,.36,1)]"
              }`}
              style={{ transform: trackTransform }}
              aria-live={playing ? "off" : "polite"}
            >
              {campuses.map((campus, slide) => {
                const photo = CAMPUS_PHOTOS[campus.slug];
                const shown = slide >= current && slide < current + visible;
                return (
                  <li
                    key={campus.slug}
                    data-slide={slide}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${slide + 1} of ${campuses.length}`}
                    className="max-w-full flex-[0_0_100%] px-2 sm:max-w-[50%] sm:flex-[0_0_50%] lg:max-w-[33.333%] lg:flex-[0_0_33.333%] xl:max-w-[25%] xl:flex-[0_0_25%]"
                  >
                    {/* A plain link (full page load), so the other campus's page starts with its own Tag Manager container. */}
                    <a
                      href={campus.path}
                      draggable={false}
                      tabIndex={shown ? 0 : -1}
                      className={`group relative block aspect-[6/5] overflow-hidden rounded-[24px] bg-navy2 shadow-[0_18px_40px_-18px_rgb(12_46_24/0.45)] transition-[transform,box-shadow,opacity] duration-500 ease-[cubic-bezier(.22,.61,.36,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-20px_rgb(12_46_24/0.55)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:aspect-[5/4] lg:aspect-square ${
                        shown ? "opacity-100" : "opacity-60"
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt=""
                        fill
                        draggable={false}
                        sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, (max-width: 1199px) 33vw, 25vw"
                        className={`pointer-events-none object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,.61,.36,1)] group-hover:scale-[1.07] ${photo.position ?? ""}`}
                      />
                      {/* Transparent veil: clear over the building, deepening behind the name. */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_46_23/0.05)_0%,rgb(10_46_23/0.1)_40%,rgb(10_46_23/0.55)_72%,rgb(10_46_23/0.9)_100%)]"
                      />
                      {/* A fine inner rim, like a mount around a print. */}
                      <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-[18px] ring-1 ring-inset ring-white/25" />

                      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 lg:p-[18px] xl:p-5">
                        <span className="min-w-0">
                          <span className="block text-[11px] font-bold uppercase leading-[1.3] tracking-[0.16em] text-sun">{campus.brandName}</span>
                          <span className="mt-1 block font-heading text-[26px] font-bold leading-[1.05] tracking-[-0.02em] text-white lg:text-[24px] xl:text-[26px]">
                            {campus.area}
                          </span>
                          {/* Gold rule that draws out on hover. */}
                          <span
                            aria-hidden="true"
                            className="mt-3 block h-[2px] w-8 rounded-full bg-sun transition-[width] duration-500 ease-[cubic-bezier(.22,.61,.36,1)] group-hover:w-14"
                          />
                        </span>
                        <span
                          aria-hidden="true"
                          className="grid size-10 flex-none place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-sm transition-colors duration-300 group-hover:bg-sun group-hover:text-navy group-hover:ring-sun"
                        >
                          <Icon name="ArrowRight" className="size-[18px] -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                        </span>
                      </span>
                      <span className="sr-only">{campus.name}: admissions</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {canSlide && (
            // Below 992px the buttons sit either side of the dots; from 992px they float on the slider's edges.
            <div className="-mt-6 flex items-center justify-center gap-5">
              <button
                type="button"
                aria-label="Previous campuses"
                onClick={prev}
                className={`${navButton} lg:absolute lg:-left-6 lg:top-[calc(50%-30px)] lg:-translate-y-1/2 lg:hover:-translate-x-0.5 xl:-left-7`}
              >
                <Icon name="ChevronLeft" className="size-5" />
              </button>

              {/* One dot per position; the current one fills gold as the slider counts down to the next move. */}
              <div className="flex items-center gap-2">
                {Array.from({ length: maxIndex + 1 }, (_, dot) => {
                  const active = dot === current;
                  return (
                    <button
                      key={dot}
                      type="button"
                      aria-label={`Show campuses from ${dot + 1}`}
                      aria-current={active}
                      onClick={() => goTo(dot)}
                      className={`relative h-2.5 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(.22,.61,.36,1)] ${
                        active ? "w-9 bg-green/20" : "w-2.5 bg-green/25 hover:bg-green/45"
                      }`}
                    >
                      {active && (
                        <span
                          key={`${current}-${playing}`}
                          aria-hidden="true"
                          className={`absolute inset-y-0 left-0 rounded-full bg-sun ${playing ? "campus-progress" : "w-full"}`}
                          style={playing ? { animationDuration: `${AUTOPLAY_MS}ms` } : undefined}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-label="Next campuses"
                onClick={next}
                className={`${navButton} lg:absolute lg:-right-6 lg:top-[calc(50%-30px)] lg:-translate-y-1/2 lg:hover:translate-x-0.5 xl:-right-7`}
              >
                <Icon name="ChevronRight" className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
