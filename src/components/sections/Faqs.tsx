"use client";

import { useId, useState } from "react";
import Icon from "@/components/Icon";
import PhoneLink from "@/components/PhoneLink";
import { containerLg, eyebrow, heading, section, sectionHead } from "@/lib/ui";

/** `phone`: the answer ends by inviting a call to the branch's admissions number. */
export type FaqItem = { q: string; a: string; phone?: boolean };

type FaqsProps = {
  /** "PMS Alwal" */
  shortName: string;
  /** The page's admissions questions first, then the branch's own. Split into two columns here. */
  items: FaqItem[];
  phone: { display: string; href: string };
};

export default function Faqs({ shortName, items, phone }: FaqsProps) {
  const baseId = useId();
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];
  // One answer open at a time; clicking the open question closes it.
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className={section} id="faqs">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>FAQs</div>
          <h2 className={heading}>Questions Parents Ask About {shortName}</h2>
        </div>
        {/* Each column is its own stack, so opening an answer moves only the cards below it. */}
        <div className="mt-5 grid grid-cols-2 items-start gap-4 max-sm:grid-cols-1 max-sm:gap-3">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-3">
              {column.map((faq, faqIndex) => {
                const id = `${baseId}-${columnIndex}-${faqIndex}`;
                const open = openId === id;
                return (
                  <div
                    key={faq.q}
                    data-faq
                    data-open={open}
                    className={`rounded-[16px] border bg-white transition-[border-color,box-shadow] duration-300 ease-out ${
                      open
                        ? "border-green/40 shadow-[0_14px_30px_rgb(12_46_24/0.1)]"
                        : "border-line shadow-[0_6px_18px_rgb(12_46_24/0.04)] hover:border-green/30 hover:shadow-[0_10px_24px_rgb(12_46_24/0.08)]"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        id={`${id}-question`}
                        aria-expanded={open}
                        aria-controls={`${id}-answer`}
                        onClick={() => setOpenId(open ? null : id)}
                        className="group flex w-full items-center justify-between gap-4 rounded-[16px] px-[22px] py-[18px] text-left font-heading text-[17px] font-bold leading-[1.4] tracking-[-0.005em] text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green/50 max-sm:px-[18px] max-sm:py-4 max-sm:text-[16px]"
                      >
                        {faq.q}
                        <span
                          aria-hidden="true"
                          className={`grid size-[30px] flex-none place-items-center rounded-full transition-[transform,background-color,color] duration-300 ease-[cubic-bezier(.22,.61,.36,1)] motion-reduce:transition-none ${
                            open
                              ? "rotate-45 bg-green text-white"
                              : "bg-mint-100 text-green group-hover:bg-mint-200"
                          }`}
                        >
                          <Icon name="Plus" className="size-4" strokeWidth={2.5} />
                        </span>
                      </button>
                    </h3>
                    {/* The row grows from 0fr to 1fr, which animates the height without measuring it. */}
                    <div
                      id={`${id}-answer`}
                      role="region"
                      aria-labelledby={`${id}-question`}
                      inert={!open}
                      className={`grid transition-[grid-template-rows,opacity] duration-[350ms] ease-[cubic-bezier(.22,.61,.36,1)] motion-reduce:transition-none ${
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-line px-[22px] pb-5 pt-4 text-[16px] leading-[1.6] text-muted max-sm:px-[18px] lg:text-[17px] lg:leading-[28px]">
                          {faq.a}
                          {faq.phone && (
                            <>
                              {" "}
                              You can also call our admissions team on{" "}
                              <PhoneLink href={phone.href} className="whitespace-nowrap font-semibold text-green hover:text-navy2">
                                {phone.display}
                              </PhoneLink>
                              .
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
