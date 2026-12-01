import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { GROUP_NAME } from "@/content/branches";
import { btnGold } from "@/lib/ui";

// Shown for any address that is not a page; the static export writes it as 404.html.
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-cream px-5 py-16 text-center">
      <Image src="/assets/images/logos/pgos-emblem.png" alt={GROUP_NAME} width={640} height={640} className="size-24" />
      <p className="mt-6 text-[13px] font-bold uppercase tracking-[0.14em] text-green">Page not found</p>
      <h1 className="mt-3 max-w-[640px] font-heading text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-navy sm:text-[46px]">
        This page is not part of our admissions site.
      </h1>
      <p className="mt-4 max-w-[520px] text-[17px] leading-[1.6] text-muted">
        Choose a campus of the {GROUP_NAME} to see its curricula and enquire about admissions for 2027–28.
      </p>
      <Link href="/" className={`${btnGold} group mt-8 h-[52px] px-7 text-[17px]`}>
        Choose a campus
        <Icon name="ArrowRight" className="size-5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </main>
  );
}
