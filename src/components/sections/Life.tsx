import Image from "next/image";
import LifeSports from "@/components/sections/LifeSports";
import { LIFE_PHOTOS, sportCards } from "@/content/images";
import type { BranchContent } from "@/content/types";
import { containerLg, eyebrow, heading, intro, section, sectionHead } from "@/lib/ui";

type LifeProps = {
  /** "PMS Alwal" */
  shortName: string;
  life: BranchContent["life"];
  /** Gandipet's sports list may also use the photos of its own facilities. */
  gandipet?: boolean;
};

const HALF = "(max-width: 991px) 50vw, 25vw";
const WIDE = "(max-width: 991px) 100vw, 50vw";

// Where each of the seven photos sits in the mosaic: two columns on phones and tablets, four columns in
// three rows on desktop. The first, fourth, sixth and seventh frames are wide, the others close to square.
const TILES = [
  { tile: "col-span-2 aspect-[16/10] lg:row-span-2", sizes: WIDE },
  { tile: "aspect-[4/3]", sizes: HALF },
  { tile: "aspect-[4/3]", sizes: HALF },
  { tile: "col-span-2 aspect-[2/1]", sizes: WIDE },
  { tile: "aspect-[4/3]", sizes: HALF },
  { tile: "aspect-[4/3] lg:col-span-2", sizes: "50vw" },
  { tile: "col-span-2 aspect-[2/1] lg:col-span-1", sizes: "(max-width: 991px) 100vw, 25vw" },
];

export default function Life({ shortName, life, gandipet = false }: LifeProps) {
  const { cards, others } = sportCards(life.sports.list, gandipet);

  return (
    <section className={`${section} bg-cream`} id="life">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>Life at {shortName}</div>
          <h2 className={heading}>Where Learning Comes to Life</h2>
          <p className={intro}>{life.intro}</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3 lg:auto-rows-[200px] lg:grid-cols-4 lg:gap-4 xl:auto-rows-[250px]">
          {life.photos.map((item, index) => {
            const photo = LIFE_PHOTOS[item.image];
            return (
              <figure
                key={item.image}
                className={`group relative overflow-hidden rounded-[20px] bg-mint-100 shadow-[0_8px_24px_rgb(12_46_24/0.08)] lg:aspect-auto ${TILES[index].tile}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={TILES[index].sizes}
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${photo.position ?? ""}`}
                />
                {/* Clear over the photo, deep green only behind the label. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_46_23/0)_55%,rgb(10_46_23/0.5)_80%,rgb(10_46_23/0.85)_100%)]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 font-heading text-[15px] font-bold leading-[1.2] tracking-[-0.01em] text-white sm:text-[18px] lg:p-5 lg:text-[20px]">
                  {item.label}
                </figcaption>
              </figure>
            );
          })}
        </div>
        <LifeSports shortName={shortName} number={life.sports.number} title={life.sports.title} cards={cards} others={others} />
      </div>
    </section>
  );
}
