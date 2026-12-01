import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ApplyNowFab from "@/components/ApplyNowFab";
import { EnquiryProvider } from "@/components/EnquiryModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import About from "@/components/sections/About";
import Curriculum from "@/components/sections/Curriculum";
import Cta from "@/components/sections/Cta";
import Difference from "@/components/sections/Difference";
import Experience from "@/components/sections/Experience";
import Faqs, { type FaqItem } from "@/components/sections/Faqs";
import Hero from "@/components/sections/Hero";
import Life from "@/components/sections/Life";
import Schools from "@/components/sections/Schools";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import { getBranchContent } from "@/content/branchContent";
import { BRANCH_LIST, BRANCH_SLUGS, getBranch, type Branch } from "@/content/branches";
import { buildEnquiryConfig, curriculaNames, curriculaOffered, curriculaWithGrades, gradeSpan } from "@/content/enquiry";

// One admissions page per branch: /alwal/admissions, /gandipet/admissions, …
// The static export writes one for every branch in src/content/branches.ts; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return BRANCH_SLUGS.map((branch) => ({ branch }));
}

/** "Early Years and CBSE, from Nursery to Grade X." All of it from the branch's class master. */
function offerSummary(branch: Branch) {
  const { from, to } = gradeSpan(branch.slug);
  return `${curriculaNames(branch.slug)}, from ${from} to ${to}.`;
}

export async function generateMetadata({ params }: PageProps<"/[branch]/admissions">): Promise<Metadata> {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) return {};
  const title = `${branch.name} | Admissions 2027–28 | ${curriculaNames(branch.slug)}`;
  const { description } = getBranchContent(branch.slug).meta;
  return {
    title,
    description,
    alternates: { canonical: branch.path },
    openGraph: { title, description, type: "website", locale: "en_IN", url: branch.path, siteName: branch.name },
  };
}

/** The two admissions questions every branch page opens its FAQs with, answered from the branch's own data. */
function admissionsFaqs(branch: Branch): FaqItem[] {
  return [
    {
      q: `Which curricula and grades does ${branch.shortName} offer?`,
      a: `${branch.name} offers ${curriculaWithGrades(branch.slug)} for the 2027–28 academic year.${
        branch.affiliationNo ? ` The school is affiliated to CBSE (Affiliation No. ${branch.affiliationNo}).` : ""
      }`,
    },
    {
      q: `How can parents apply for admission at ${branch.shortName}?`,
      a: "Enquire through the form on this page with your child’s grade and your contact details, and our admissions team will call you back within one working day. Visit the campus and speak with the team, understand the admission process for your child’s grade, then complete the required documents and formalities.",
      phone: true,
    },
  ];
}

export default async function AdmissionsPage({ params }: PageProps<"/[branch]/admissions">) {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) notFound();

  const content = getBranchContent(branch.slug);
  const offers = curriculaOffered(branch.slug);
  const summary = offerSummary(branch);
  const otherCampuses = BRANCH_LIST.filter((other) => other.slug !== branch.slug).map(({ slug, name, brandName, area, path }) => ({
    slug,
    name,
    brandName,
    area,
    path,
  }));

  return (
    <EnquiryProvider config={buildEnquiryConfig(branch.slug)}>
      <Header branch={branch} hasParents={content.testimonials.length > 0} />
      <RevealOnScroll />
      <main>
        <Hero branch={branch} hero={content.hero} curricula={offers} summary={summary} />
        <Stats shortName={branch.shortName} tiles={content.stats} />
        <Experience experience={content.experience} />
        <About branch={branch} about={content.about} />
        <Curriculum branch={branch.slug} offers={offers} text={content.curriculum} summary={summary} />
        <Difference shortName={branch.shortName} difference={content.difference} />
        <Testimonials quotes={content.testimonials} />
        <Life shortName={branch.shortName} life={content.life} gandipet={branch.slug === "gandipet"} />
        <Schools campuses={otherCampuses} />
        <Faqs
          shortName={branch.shortName}
          items={[...admissionsFaqs(branch), ...content.faqs]}
          phone={{ display: branch.contact.phoneDisplay, href: branch.contact.phoneHref }}
        />
        <Cta cta={content.cta} />
      </main>
      {/* Floating button, bottom right: opens the enquiry form popup. */}
      <ApplyNowFab />
      <Footer branch={branch} />
    </EnquiryProvider>
  );
}
