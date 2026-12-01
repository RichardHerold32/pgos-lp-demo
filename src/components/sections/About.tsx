import Image from "next/image";
import type { Branch } from "@/content/branches";
import { ABOUT_PHOTOS } from "@/content/images";
import type { BranchContent } from "@/content/types";
import { containerLg, section, videoFrame } from "@/lib/ui";

type AboutProps = {
  branch: Branch;
  about: BranchContent["about"];
};

// The school's introduction beside a photo. Once the school has a film, set `videoId` in its content file
// and the same frame shows the YouTube video instead.
export default function About({ branch, about }: AboutProps) {
  const photo = ABOUT_PHOTOS[about.image];

  return (
    <section className={section} id="about">
      <div className={containerLg}>
        <div className="grid grid-cols-2 items-center gap-10 max-lg:grid-cols-1 max-lg:gap-6">
          <div>
            <h2 className="reveal mb-4 font-heading text-[32px] font-bold leading-[1.06] tracking-[-0.03em] text-navy lg:text-[48px]">
              {branch.brandName}, <span className="text-green">{branch.area}</span>
            </h2>
            <p className="reveal reveal-1 mb-4 text-[16px] leading-[1.6] text-muted lg:text-[17px] lg:leading-[28px]">{about.paragraphs[0]}</p>
            <p className="reveal reveal-2 text-[16px] leading-[1.6] text-muted lg:text-[17px] lg:leading-[28px]">{about.paragraphs[1]}</p>
          </div>
          {about.videoId ? (
            <div className="overflow-hidden rounded-[24px] bg-black shadow-[0_14px_35px_rgb(12_46_24/0.1)]">
              <iframe
                src={`https://www.youtube.com/embed/${about.videoId}?rel=0`}
                title={branch.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className={videoFrame}
              />
            </div>
          ) : (
            <div className="relative aspect-video overflow-hidden rounded-[24px] bg-mint-100 shadow-[0_14px_35px_rgb(12_46_24/0.1)]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 991px) 100vw, 50vw"
                className={`object-cover ${photo.position ?? ""}`}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
