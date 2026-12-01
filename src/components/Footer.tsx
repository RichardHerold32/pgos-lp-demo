import Image from "next/image";
import Icon from "@/components/Icon";
import PhoneLink from "@/components/PhoneLink";
import type { Branch } from "@/content/branches";

// Deep green bar: the branch's logo on a white chip, its address and phone.
export default function Footer({ branch }: { branch: Branch }) {
  return (
    <footer className="bg-deep py-7 text-white/80">
      <div className="mx-auto flex w-full max-w-[1208px] flex-col items-start gap-6 px-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex flex-none items-center rounded-[10px] bg-white px-3.5 py-2">
          <Image
            src={branch.logo.src}
            alt={branch.name}
            width={branch.logo.width}
            height={branch.logo.height}
            className="h-9 w-auto"
          />
        </div>
        <div className="flex flex-col gap-2.5 text-[15px] leading-[1.5] lg:items-end lg:text-[16px]">
          <address className="flex items-start gap-2.5 not-italic lg:max-w-[560px] lg:text-right">
            <Icon name="MapPin" className="mt-[3px] size-[18px] flex-none text-sun" />
            <a href={branch.contact.mapsHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              {branch.contact.address}
            </a>
          </address>
          <PhoneLink href={branch.contact.phoneHref} className="inline-flex items-center gap-2.5 font-semibold text-white hover:text-sun">
            <Icon name="Phone" className="size-[18px] flex-none text-sun" />
            +91 {branch.contact.phoneDisplay}
          </PhoneLink>
        </div>
      </div>
    </footer>
  );
}
