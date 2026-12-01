import Script from "next/script";
import { notFound } from "next/navigation";
import { BRANCH_SLUGS, getBranch } from "@/content/branches";
import { gtmLoaderScript } from "@/lib/gtm";

// One folder per branch: /alwal, /gandipet, … Only the branches in src/content/branches.ts exist;
// the static export writes a page for each and anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return BRANCH_SLUGS.map((branch) => ({ branch }));
}

// Each branch has its own Google Tag Manager container, loaded on its pages only.
export default async function BranchLayout({ children, params }: LayoutProps<"/[branch]">) {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) notFound();

  return (
    <>
      {children}
      <Script id={`gtm-${branch.slug}`} strategy="afterInteractive">
        {gtmLoaderScript(branch.gtmId)}
      </Script>
    </>
  );
}
