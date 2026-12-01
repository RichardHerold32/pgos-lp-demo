import Image from "next/image";
import type { BranchSlug } from "@/content/branches";
import type { CurriculumOffer } from "@/content/enquiry";
import { CURRICULUM_PHOTOS } from "@/content/images";
import type { BranchContent } from "@/content/types";
import { badge, bodyText, containerLg, eyebrow, heading, section, sectionHead } from "@/lib/ui";

type CurriculumProps = {
  branch: BranchSlug;
  /** The curricula the branch offers, with their grade ranges, from its class master (src/content/enquiry.ts). */
  offers: CurriculumOffer[];
  /** A sentence or two per curriculum. */
  text: BranchContent["curriculum"];
  /** "Early Years and CBSE, from Nursery to Grade X." */
  summary: string;
};

// One card per curriculum the branch offers: Early Years and CBSE at most branches, and Cambridge
// International as well at Gandipet. Two cards sit centred side by side; three fill the row.
export default function Curriculum({ branch, offers, text, summary }: CurriculumProps) {
  const cards = offers.map((offer) => ({
    ...offer,
    text: text[offer.key] ?? "",
    // Gandipet's Early Years classes have their own photo, taken at the campus.
    photo: offer.key === "ey" && branch === "gandipet" ? CURRICULUM_PHOTOS.eyGandipet : CURRICULUM_PHOTOS[offer.key],
  }));
  const three = cards.length >= 3;

  return (
    <section className={section} id="curricula">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>{cards.length > 1 ? "Our Curricula" : "Our Curriculum"}</div>
          <h2 className={heading}>{summary}</h2>
        </div>
        <div
          className={`mx-auto mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5 ${
            three ? "lg:grid-cols-3" : cards.length === 2 ? "max-w-[880px]" : "max-w-[440px] md:grid-cols-1"
          }`}
        >
          {cards.map((item, index) => (
            <article
              key={item.key}
              className={`flex flex-col overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_8px_24px_rgb(12_46_24/0.06)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-card ${
                // With three cards, the third spans both columns on tablets, its photo beside its text.
                three && index === 2 ? "md:max-lg:col-span-2 md:max-lg:flex-row" : ""
              }`}
            >
              <div
                className={`relative aspect-video overflow-hidden bg-mint-100 ${
                  three && index === 2 ? "md:max-lg:aspect-auto md:max-lg:w-[46%] md:max-lg:flex-none" : ""
                }`}
              >
                <Image
                  src={item.photo.src}
                  alt={item.photo.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"
                  className={`object-cover ${item.photo.position ?? ""}`}
                />
              </div>
              <div
                className={`flex flex-1 flex-col border-t-[3px] border-sun p-6 max-sm:p-5 ${
                  three && index === 2 ? "md:max-lg:justify-center md:max-lg:border-l-[3px] md:max-lg:border-t-0 md:max-lg:p-8" : ""
                }`}
              >
                <span className={`${badge} self-start`}>{item.grades}</span>
                <h3 className="reveal mt-4 font-heading text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-navy lg:text-[24px]">
                  {item.title}
                </h3>
                <p className={`reveal reveal-1 mt-2 ${bodyText}`}>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
