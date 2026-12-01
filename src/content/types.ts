/**
 * The copy of one branch's admissions page (/<branch>/admissions), section by section, in page order.
 * One file per branch in ./branchContent/. Everything here is plain data: text, icon names and photo keys.
 *
 * Not in these files, because it is worked out from the branch registry and the class master instead
 * (./branches.ts, ./enquiry.ts): the school's name, phone and address, the curricula it offers and their
 * grade ranges, the enquiry form's lists, and the two admissions FAQs.
 *
 * The tuples fix how many items a section's layout holds.
 */
import type { IconKey } from "@/components/Icon";
import type { AboutPhotoKey, DifferencePhotoKey, HeroPhotoKey, LifePhotoKey } from "./images";

type Five<T> = [T, T, T, T, T];
type Six<T> = [T, T, T, T, T, T];
type Seven<T> = [T, T, T, T, T, T, T];

/**
 * One figure in "At a Glance". `count` animates from 0 and suits whole numbers ("30" + suffix "+",
 * prefix "1:" + "30", "100" + suffix "%"). `text` is shown as written, for anything else ("4.5", "6D").
 * Keep the value short (about six characters) and the label to a few words.
 */
export type StatTile = { icon: IconKey; label: string } & ({ count: number; prefix?: string; suffix?: string } | { text: string });

export type IconText = { icon: IconKey; title: string; text: string };

export type DifferenceCard = IconText & {
  /** Short line in the pill under the text. */
  tag: string;
  image: DifferencePhotoKey;
};

export type Testimonial = { quote: string; name: string; meta: string };

export type Faq = { q: string; a: string };

export type BranchContent = {
  /** Search-result description. The title is built from the school's name and curricula. */
  meta: { description: string };

  hero: {
    /** The line under the school's name: `plain` in the body colour, then `accent` in the serif italic. */
    tagline: { plain: string; accent: string };
    image: HeroPhotoKey;
  };

  /** "<School> at a Glance": five figures. */
  stats: Five<StatTile>;

  /** "The Pallavi Experience": six points around the group emblem. */
  experience: { intro: string; items: Six<IconText> };

  /** Two paragraphs beside a photo (or a YouTube video, once the school has one: set `videoId`). */
  about: { paragraphs: [string, string]; image: AboutPhotoKey; videoId?: string };

  /** One or two sentences per curriculum card. Only the curricula the branch offers are shown. */
  curriculum: { ey?: string; cbse: string; cie?: string };

  /**
   * "The <School> Difference": six cards. The first and the last are wide photo panels, so give those
   * two a landscape photo with room around the faces.
   */
  difference: { intro: string; cards: Six<DifferenceCard> };

  /** Parent quotes; an empty list hides the section. */
  testimonials: Testimonial[];

  /** "Life at <School>": seven photos, then the sports slider. */
  life: {
    intro: string;
    photos: Seven<{ image: LifePhotoKey; label: string }>;
    sports: {
      /** The figure in the gold badge: "11", "5+". */
      number: string;
      /** The heading beside it. */
      title: string;
      /** Sports with a group photo become cards; the others are listed as chips. */
      list: string[];
    };
  };

  /** Shown after the two admissions FAQs the page builds itself. */
  faqs: Faq[];

  cta: { title: string; body: string };
};
