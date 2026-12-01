import CountUp from "@/components/CountUp";
import Icon from "@/components/Icon";
import type { BranchContent } from "@/content/types";
import { eyebrow, heading, iconBlue, iconGold } from "@/lib/ui";

type StatsProps = {
  /** "PMS Alwal" */
  shortName: string;
  tiles: BranchContent["stats"];
};

// Five of the branch's own figures. A whole number counts up from 0 when the section scrolls into view;
// its prefix and suffix, and any figure given as text, are shown as they are.
export default function Stats({ shortName, tiles }: StatsProps) {
  return (
    <section id="glance" aria-label={`${shortName} at a glance`} className="border-b border-line bg-white">
      <div className="px-3 pb-2.5 pt-[25px] text-center max-sm:pb-[5px] max-sm:pt-[22px]">
        <div className={eyebrow}>{shortName} at a Glance</div>
        <h2 className={heading}>The Numbers Behind an All-Round Education</h2>
      </div>
      <div className="grid w-full grid-cols-5 gap-2.5 px-5 pb-7 pt-4 max-lg:gap-2 max-lg:px-3 max-lg:pb-[22px] max-sm:grid-cols-2 max-sm:gap-2.5 max-sm:px-3.5 max-sm:pb-4">
        {tiles.map((stat, index) => (
          <div
            key={stat.label}
            className="group relative flex min-w-0 flex-col items-center rounded-2xl border border-line bg-white px-2 pb-3.5 pt-4 text-center shadow-[0_8px_24px_rgb(12_46_24/0.06)] transition-[transform,box-shadow] duration-200 ease-[ease] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgb(12_46_24/0.12)] max-md:px-1 max-sm:px-2.5 max-sm:py-[18px] max-sm:last:col-span-full max-sm:last:w-[calc(50%-5px)] max-sm:last:justify-self-center"
          >
            <div
              className={`mx-auto mb-3 grid size-12 place-items-center rounded-full transition-transform duration-200 ease-[ease] group-hover:scale-[1.06] max-sm:size-10 ${
                index % 2 === 0
                  ? `${iconGold} shadow-[0_6px_14px_rgb(242_178_51/0.16)]`
                  : `${iconBlue} shadow-[0_6px_14px_rgb(12_46_24/0.12)]`
              }`}
            >
              <Icon name={stat.icon} className="size-[22px] max-sm:size-[18px]" />
            </div>
            <div className="flex min-h-8 w-full items-center justify-center font-heading text-[28px] font-extrabold leading-[0.8] tracking-[-0.05em] text-green max-lg:min-h-6 max-lg:text-[20px] max-sm:min-h-[34px] max-sm:text-[28px]">
              {"count" in stat ? <CountUp value={stat.count} prefix={stat.prefix} suffix={stat.suffix} /> : stat.text}
            </div>
            {/* Tighter between 576px and 768px, where five narrow cards must still fit the longer labels. */}
            <div className="mt-1 flex min-h-7 w-full items-start justify-center text-balance text-[11px] font-bold uppercase tracking-[0.08em] text-navy max-lg:text-[9px] max-md:tracking-[0.02em] max-sm:tracking-[0.08em]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
