/**
 * Branch registry for the Pallavi Group of Schools admissions pages.
 *
 * One entry per branch; each branch has one page, /<branch>/admissions
 * (src/app/[branch]/admissions/page.tsx). The branch's CRM class ids are in
 * ./classes/<branch>.ts and its page copy in ./branchContent/<branch>.ts.
 *
 * Phones and CBSE affiliation numbers are from the group's school contact
 * sheet (2026-10-15); addresses and map links from each school's own website.
 */

export const BRANCH_SLUGS = ["alwal", "boduppal", "bowenpally", "tirumalagiri", "keesara", "gandipet", "saroornagar", "sagarroad", "thumukunta"] as const;

export type BranchSlug = (typeof BRANCH_SLUGS)[number];

/** Pallavi Model School · Pallavi International School · Pallavi Aware International School */
export type Brand = "PMS" | "PIS" | "PAIS";

export const BRAND_NAMES: Record<Brand, string> = {
  PMS: "Pallavi Model School",
  PIS: "Pallavi International School",
  PAIS: "Pallavi Aware International School",
};

export const GROUP_NAME = "Pallavi Group of Schools";

export type Contact = {
  /** "72860 94427" */
  phoneDisplay: string;
  /** "tel:+917286094427" */
  phoneHref: string;
  address: string;
  mapsHref: string;
};

export type Branch = {
  slug: BranchSlug;
  /** The branch's own Google Tag Manager container, loaded on its pages by src/app/[branch]/layout.tsx. */
  gtmId: string;
  brand: Brand;
  /** "Pallavi Model School" */
  brandName: string;
  /** "Pallavi Model School, Alwal" */
  name: string;
  /** "PMS Alwal" */
  shortName: string;
  /** Locality, used in copy ("in Alwal"). */
  area: string;
  city: string;
  /** "/alwal/admissions/" (trailing slash: the static export serves index.html from the folder). */
  path: string;
  contact: Contact;
  /** Under public/assets/images/logos; `width` and `height` are the SVG's viewBox and set the aspect ratio. */
  logo: { src: string; width: number; height: number };
  /** CBSE affiliation number, shown in the FAQs and the footer; unset where the branch has none on record. */
  affiliationNo?: string;
};

type Seed = Pick<Branch, "slug" | "gtmId" | "brand" | "area" | "contact" | "affiliationNo"> & { logo: [width: number, height: number] };

const SEEDS: Record<BranchSlug, Seed> = {
  alwal: {
    slug: "alwal",
    gtmId: "GTM-MX3NN8M",
    brand: "PMS",
    area: "Alwal",
    affiliationNo: "3630045",
    logo: [703, 140.8],
    contact: {
      phoneDisplay: "72860 94427",
      phoneHref: "tel:+917286094427",
      address: "Near Alwal City, Father Balaiah Nagar, Alwal, Secunderabad, Telangana 500010",
      mapsHref: "https://maps.app.goo.gl/sGZSTgZ6Uv7gP2ULA",
    },
  },
  boduppal: {
    slug: "boduppal",
    gtmId: "GTM-N3PFN5B",
    brand: "PMS",
    area: "Boduppal",
    affiliationNo: "3630212",
    logo: [703, 140.8],
    contact: {
      phoneDisplay: "76600 02469",
      phoneHref: "tel:+917660002469",
      address: "Road No. 3, near Ambedkar Statue, West Hanuman Nagar, Boduppal, Hyderabad, Telangana 500092",
      mapsHref: "https://maps.app.goo.gl/yU3HCrfsb9dvuvxh6",
    },
  },
  bowenpally: {
    slug: "bowenpally",
    gtmId: "GTM-5H4HH5ZN",
    brand: "PMS",
    area: "Bowenpally",
    affiliationNo: "130145",
    logo: [703, 140.8],
    contact: {
      phoneDisplay: "70329 93299",
      phoneHref: "tel:+917032993299",
      address: "9-1-51/5, Arevalli Enclave, Parkview Enclave, Bowenpally, Secunderabad, Telangana 500009",
      mapsHref: "https://maps.app.goo.gl/iVkpUFRKTaRS3285A",
    },
  },
  tirumalagiri: {
    slug: "tirumalagiri",
    gtmId: "GTM-56VWNVH",
    brand: "PMS",
    area: "Tirumalagiri",
    logo: [703, 140.8],
    contact: {
      phoneDisplay: "90148 58950",
      phoneHref: "tel:+919014858950",
      address: "Ward No. 7, Lal Bazaar, Tirumalagiri, Secunderabad, Telangana 500015",
      mapsHref: "https://maps.app.goo.gl/RPQijY2GewYgw1W3A",
    },
  },
  keesara: {
    slug: "keesara",
    gtmId: "GTM-MW9DHGP",
    brand: "PIS",
    area: "Keesara",
    affiliationNo: "3630444",
    logo: [733.8, 115.8],
    contact: {
      phoneDisplay: "76600 02459",
      phoneHref: "tel:+917660002459",
      address: "Plot No. 4-98, Ahmedguda, Keesara Mandal, Hyderabad, Telangana 501301",
      mapsHref: "https://maps.app.goo.gl/7Zn9dDtgwxrFmSwu7",
    },
  },
  gandipet: {
    slug: "gandipet",
    gtmId: "GTM-KLVV6ZCR",
    brand: "PIS",
    area: "Gandipet",
    affiliationNo: "3630333",
    logo: [747.5, 88.8],
    contact: {
      phoneDisplay: "70933 31170",
      phoneHref: "tel:+917093331170",
      address: "786, Himayath Nagar, Gandipet X Road, Moinabad Mandal, Hyderabad, Telangana 500075",
      mapsHref: "https://maps.google.com/?q=Pallavi+International+School+Gandipet",
    },
  },
  saroornagar: {
    slug: "saroornagar",
    gtmId: "GTM-5J3BX2KV",
    brand: "PAIS",
    area: "Saroornagar",
    affiliationNo: "3630290",
    logo: [739.5, 117.7],
    contact: {
      phoneDisplay: "91001 88822",
      phoneHref: "tel:+919100188822",
      address: "Beside Aware Global Hospitals, Bairamalguda, Saroornagar, Hyderabad, Telangana 500035",
      mapsHref: "https://maps.app.goo.gl/K8sM9W3dHBUHAMmA9",
    },
  },
  sagarroad: {
    slug: "sagarroad",
    gtmId: "GTM-TG2RZ6VX",
    brand: "PIS",
    area: "Sagar Road",
    logo: [824.91, 109.97],
    contact: {
      phoneDisplay: "73866 34100",
      phoneHref: "tel:+917386634100",
      address: "Hyderabad–Nagarjuna Sagar Highway, Chintapally Guda, Ibrahimpatnam, Hyderabad, Telangana 501510",
      mapsHref: "https://maps.app.goo.gl/FFRsKxsYLpE4ji8T7",
    },
  },
  // The contact sheet gives Thumukunta the same CBSE affiliation number as Boduppal (3630212), so none is shown here.
  thumukunta: {
    slug: "thumukunta",
    gtmId: "GTM-MMHPCXZZ",
    brand: "PIS",
    area: "Thumukunta",
    logo: [990.33, 155.26],
    contact: {
      phoneDisplay: "80191 96363",
      phoneHref: "tel:+918019196363",
      address: "Survey No. 129, Boston House, Shamirpet Road, Thumukunta, Telangana 500078",
      mapsHref: "https://maps.app.goo.gl/W2fJT1KkVnA2JV2f8",
    },
  },
};

export const BRANCHES: Record<BranchSlug, Branch> = Object.fromEntries(
  BRANCH_SLUGS.map((slug) => {
    const { logo, ...seed } = SEEDS[slug];
    const branch: Branch = {
      ...seed,
      brandName: BRAND_NAMES[seed.brand],
      name: `${BRAND_NAMES[seed.brand]}, ${seed.area}`,
      shortName: `${seed.brand} ${seed.area}`,
      city: "Hyderabad",
      path: `/${slug}/admissions/`,
      logo: { src: `/assets/images/logos/${slug}.svg`, width: logo[0], height: logo[1] },
    };
    return [slug, branch];
  }),
) as Record<BranchSlug, Branch>;

export const BRANCH_LIST: Branch[] = BRANCH_SLUGS.map((slug) => BRANCHES[slug]);

export function isBranchSlug(slug: string): slug is BranchSlug {
  return (BRANCH_SLUGS as readonly string[]).includes(slug);
}

export function getBranch(slug: string | undefined): Branch | undefined {
  return slug && isBranchSlug(slug) ? BRANCHES[slug] : undefined;
}
