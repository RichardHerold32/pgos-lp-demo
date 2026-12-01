import Icon from "@/components/Icon";
import type { BranchContent } from "@/content/types";

export default function Cta({ cta }: { cta: BranchContent["cta"] }) {
  return (
    <section
      id="final-cta"
      className="relative overflow-hidden bg-navy2 px-5 py-[38px] text-white after:absolute after:-bottom-[120px] after:-right-20 after:size-[250px] after:rounded-full after:border after:border-white/[.14] max-sm:px-3.5 max-sm:py-[34px]"
    >
      <div className="relative z-[1] mx-auto flex w-[min(1180px,calc(100%-40px))] items-center justify-between gap-[30px] px-3 max-lg:flex-col max-lg:items-start max-sm:w-[calc(100%-28px)] min-[576px]:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] 2xl:max-w-[1320px]">
        <div>
          <div className="reveal mb-3 text-[13px] font-bold uppercase leading-[1.5] tracking-[0.12em] text-sun">
            Admissions Open 2027–28
          </div>
          <h2 className="reveal reveal-1 mb-3 font-heading text-[32px] font-bold leading-[1.06] tracking-[-0.03em] text-white lg:text-[48px]">
            {cta.title}
          </h2>
          <p className="reveal reveal-2 text-[17px] leading-[1.6] text-white/85 lg:leading-[28px]">{cta.body}</p>
        </div>
        <a
          href="#banner-form-row"
          className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-sun px-7 py-4 text-[17px] font-semibold leading-[1.5] text-navy transition-colors duration-200 hover:bg-sun-dark"
        >
          Enquire Now
          <Icon name="ArrowRight" className="size-5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
