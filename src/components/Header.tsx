"use client";

import Image from "next/image";
import { useState } from "react";
import { useEnquiry } from "@/components/EnquiryModal";
import Icon from "@/components/Icon";
import type { Branch } from "@/content/branches";
import { containerXl } from "@/lib/ui";

type HeaderProps = {
  branch: Branch;
  /** False when the branch has no parent quotes, so the menu does not link to a missing section. */
  hasParents?: boolean;
};

export default function Header({ branch, hasParents = true }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const openEnquiry = useEnquiry();

  const menu = [
    { href: "#glance", label: "At a Glance" },
    { href: "#experience", label: "Pallavi Experience" },
    { href: "#about", label: "About" },
    { href: "#curricula", label: "Curriculum" },
    { href: "#difference", label: "Pallavi Difference" },
    ...(hasParents ? [{ href: "#parents", label: "Parents" }] : []),
    { href: "#schools", label: "Campuses" },
    { href: "#faqs", label: "FAQs" },
  ];

  return (
    <header className="sticky top-0 z-[9999] bg-white shadow-[0_1px_0_#e9edeb]">
      <nav className="py-1.5">
        <div
          className={`${containerXl} grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-2 max-sm:gap-x-1.5 xl:flex xl:flex-nowrap xl:justify-between xl:gap-3`}
        >
          {/* A plain link (full page load), so each branch's page starts with its own Tag Manager container. */}
          <a href={branch.path} className="col-start-1 row-start-1 min-w-0 py-[5px]" aria-label={branch.name}>
            <Image
              src={branch.logo.src}
              alt={branch.name}
              width={branch.logo.width}
              height={branch.logo.height}
              loading="eager"
              className="h-9 w-auto max-w-full sm:h-10 xl:h-[46px]"
            />
          </a>

          <>
              <button
                type="button"
                aria-controls="siteMenu"
                aria-expanded={open}
                aria-label="Toggle menu"
                onClick={() => setOpen((value) => !value)}
                className="col-start-2 row-start-1 flex-none rounded-md px-2 py-1.5 text-navy max-sm:px-1.5 max-sm:py-1 xl:hidden"
              >
                <Icon name={open ? "X" : "Menu"} className="size-6 max-sm:size-[22px]" />
              </button>

              <div
                id="siteMenu"
                className={`col-span-full row-start-2 grid w-full transition-[grid-template-rows] duration-[350ms] ease-[ease] xl:flex xl:w-auto xl:flex-auto ${
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div
                  className={`min-h-0 overflow-hidden xl:visible xl:flex xl:flex-1 xl:overflow-visible ${
                    open ? "" : "invisible"
                  }`}
                >
                  <ul className="flex flex-1 flex-col items-start gap-x-1 gap-y-0.5 pb-3 pt-2 xl:flex-row xl:items-center xl:justify-center xl:p-0">
                    {menu.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="block whitespace-nowrap py-2.5 text-[15px] font-semibold leading-[1.2] text-navy hover:text-green focus:text-green xl:p-2 xl:text-[13px]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>

          {/* Opens the enquiry form in the popup. */}
          <div className="col-start-3 row-start-1 flex flex-none items-center justify-end xl:ml-2">
            <button
              type="button"
              onClick={openEnquiry}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-sun px-4 py-2.5 text-[16px] font-semibold leading-none text-navy transition-colors duration-200 hover:bg-sun-dark max-sm:gap-1 max-sm:px-3 max-sm:py-2 max-sm:text-[13px] max-[380.02px]:px-2.5 max-[380.02px]:text-[12px]"
            >
              <Icon name="ClipboardList" className="size-5 max-sm:size-4" />
              Enquire Now
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
