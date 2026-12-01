import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ThankYouBody from "@/components/ThankYouBody";
import { BRANCH_SLUGS, getBranch } from "@/content/branches";

export const dynamicParams = false;

export function generateStaticParams() {
  return BRANCH_SLUGS.map((branch) => ({ branch }));
}

export async function generateMetadata({ params }: PageProps<"/[branch]/admissions/thank-you">): Promise<Metadata> {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) return {};
  return {
    title: `Thank you | ${branch.name} | Admissions 2027–28`,
    robots: { index: false, follow: false },
  };
}

export default async function ThankYouPage({ params }: PageProps<"/[branch]/admissions/thank-you">) {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) notFound();

  return <ThankYouBody branch={branch} />;
}
