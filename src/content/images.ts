/**
 * The site's photos, by section. The files are in public/assets/images/<section>/, copied from the
 * Pallavi Group landing pages by scripts/copy-assets.mjs. A branch's content file picks photos by key.
 *
 * Most photos are the group's shared images and show no particular campus, so their alt text and the
 * labels beside them never name one. The photos under a `gandipet` key or folder were taken at
 * Pallavi International School, Gandipet, and are used on that branch's page only.
 *
 * `position` is a Tailwind object-position class that keeps the faces in view where a frame crops the photo.
 */

import type { BranchSlug } from "./branches";

export type Photo = { src: string; alt: string; position?: string };

const photo = (file: string, alt: string, position?: string): Photo => ({ src: `/assets/images/${file}`, alt, position });

/* ---- Hero --------------------------------------------------------------- */

export const HERO_PHOTOS = {
  classroom: photo("hero/classroom.webp", "Students in uniform working at their desks in a bright classroom", "object-[38%_50%]"),
  library: photo("hero/library.webp", "A student smiling over a book at a table in the school library", "object-[80%_50%]"),
  music: photo("hero/music.webp", "The school band playing keyboard, drums and guitars outdoors", "object-[50%_50%]"),
  dance: photo("hero/dance.webp", "Students performing a classical dance on the school lawn", "object-[50%_50%]"),
  yoga: photo("hero/yoga.webp", "Students sitting in meditation during a yoga session", "object-[50%_60%]"),
  swimming: photo("hero/swimming.webp", "Two students swimming lengths in the pool", "object-[45%_50%]"),
  cricket: photo("hero/cricket.webp", "A student batting on the school cricket ground", "object-[68%_50%]"),
  ncc: photo("hero/ncc.webp", "Cadets standing in formation in front of the school building", "object-[60%_50%]"),
  gandipet: photo("hero/gandipet.webp", "A young student proudly holding up his drawing in class", "object-[58%_40%]"),
} satisfies Record<string, Photo>;

export type HeroPhotoKey = keyof typeof HERO_PHOTOS;

/* ---- About -------------------------------------------------------------- */

export const ABOUT_PHOTOS = {
  learning: photo("about/learning.webp", "A student raising her hand in a classroom full of attentive classmates", "object-[50%_45%]"),
  gandipet: photo("about/gandipet.webp", "A teacher at the interactive board with young learners seated around low tables", "object-[50%_50%]"),
} satisfies Record<string, Photo>;

export type AboutPhotoKey = keyof typeof ABOUT_PHOTOS;

/* ---- Curriculum cards --------------------------------------------------- */

export const CURRICULUM_PHOTOS = {
  ey: photo("curriculum/ey.webp", "A teacher and young children learning shapes and letters at a whiteboard", "object-[50%_35%]"),
  eyGandipet: photo("curriculum/ey-gandipet.webp", "A teacher reading a picture book to children seated in a circle", "object-[50%_45%]"),
  cbse: photo("curriculum/cbse.webp", "Students in uniform working at their desks in a bright classroom", "object-[40%_50%]"),
  cie: photo("curriculum/cie.webp", "Three young learners building shapes together at a classroom table", "object-[55%_40%]"),
} satisfies Record<string, Photo>;

/* ---- Difference cards --------------------------------------------------- */

export const DIFFERENCE_PHOTOS = {
  digitalClassrooms: photo("difference/digital-classrooms.webp", "A teacher presenting on a smart board to a class", "object-[50%_30%]"),
  scienceLab: photo("difference/science-lab.webp", "Four students running an experiment together in the science lab", "object-[50%_35%]"),
  library: photo("difference/library.webp", "Students reading and browsing shelves in the school library", "object-[50%_50%]"),
  computerLab: photo("difference/computer-lab.webp", "Students working at computers in the computer lab", "object-[30%_40%]"),
  stemRobotics: photo("difference/stem-robotics.webp", "Three students presenting a robotics project", "object-[50%_45%]"),
  mathsActivity: photo("difference/maths-activity.webp", "Two students working through a maths activity with counters", "object-[50%_60%]"),
  classroom: photo("difference/classroom.webp", "A student raising her hand in a classroom full of attentive classmates", "object-[50%_45%]"),
  music: photo("difference/music.webp", "The school band playing keyboard, drums and guitars outdoors", "object-[50%_55%]"),
  dance: photo("difference/dance.webp", "Students performing a classical dance on the school lawn", "object-[50%_55%]"),
  ncc: photo("difference/ncc.webp", "Cadets standing in formation in front of the school building", "object-[60%_60%]"),
  swimming: photo("difference/swimming.webp", "Two students swimming lengths in the pool", "object-[45%_50%]"),
  yoga: photo("difference/yoga.webp", "Students sitting in meditation during a yoga session", "object-[50%_65%]"),
  cricket: photo("difference/cricket.webp", "A student batting on the school cricket ground", "object-[65%_50%]"),
  gandipetCreate: photo("difference/gandipet-create.webp", "Two young learners drawing side by side at a classroom table", "object-[50%_45%]"),
} satisfies Record<string, Photo>;

export type DifferencePhotoKey = keyof typeof DIFFERENCE_PHOTOS;

/* ---- Life mosaic -------------------------------------------------------- */

export const LIFE_PHOTOS = {
  classroom: photo("life/classroom.webp", "Students in uniform working at their desks in a bright classroom", "object-[40%_50%]"),
  library: photo("life/library.webp", "A student smiling over a book at a table in the school library", "object-[78%_40%]"),
  music: photo("life/music.webp", "The school band playing keyboard, drums and guitars outdoors", "object-[50%_55%]"),
  dance: photo("life/dance.webp", "Students performing a classical dance on the school lawn", "object-[50%_55%]"),
  yoga: photo("life/yoga.webp", "Students sitting in meditation during a yoga session", "object-[50%_65%]"),
  ncc: photo("life/ncc.webp", "Cadets standing in formation in front of the school building", "object-[60%_62%]"),
  scienceLab: photo("life/science-lab.webp", "Four students running an experiment together in the science lab", "object-[50%_35%]"),
  earlyYears: photo("life/early-years.webp", "A teacher learning together with two young children at a table", "object-[50%_30%]"),
  earlyYearsPlay: photo("life/early-years-play.webp", "Three young children sorting and building with colourful blocks", "object-[50%_45%]"),
  earlyYearsCare: photo("life/early-years-care.webp", "Two teachers sharing a book with a smiling child", "object-[50%_30%]"),
  // Gandipet's own Early Years photos.
  gandipetArt: photo("life/gandipet/art.webp", "Two young learners drawing side by side in class", "object-[50%_40%]"),
  gandipetReading: photo("life/gandipet/reading.webp", "A young student reading a storybook in the library", "object-[45%_40%]"),
  gandipetSensoryPlay: photo("life/gandipet/sensory-play.webp", "Two children playing at the sand table", "object-[55%_45%]"),
  gandipetTricycles: photo("life/gandipet/tricycles.webp", "Children riding tricycles in the activity room", "object-[40%_50%]"),
  gandipetBlocks: photo("life/gandipet/blocks.webp", "Two children building with colourful blocks at a table", "object-[50%_45%]"),
  gandipetStoryTime: photo("life/gandipet/story-time.webp", "A teacher showing a picture card to two young children", "object-[50%_35%]"),
} satisfies Record<string, Photo>;

export type LifePhotoKey = keyof typeof LIFE_PHOTOS;

/* ---- Sports ------------------------------------------------------------- */

/** "Kho kho" / "Kho-kho" → "khokho"; "Table tennis" → "tabletennis". */
const sportKey = (name: string) => name.toLowerCase().replace(/[^a-z]/g, "");

// The group's sports photos, by the sport's name as the branches write it. The cards are portrait.
const SPORT_PHOTOS: Record<string, Photo> = {
  archery: photo("life/sports/archery.webp", "Students drawing their bows at archery practice", "object-[25%_50%]"),
  athletics: photo("life/sports/athletics.webp", "Students sprinting across the school field", "object-[45%_50%]"),
  basketball: photo("life/sports/basketball.webp", "Students playing basketball on the outdoor court", "object-[40%_50%]"),
  carrom: photo("life/sports/carroms.webp", "Students gathered around a carrom board", "object-[45%_50%]"),
  carroms: photo("life/sports/carroms.webp", "Students gathered around a carrom board", "object-[45%_50%]"),
  chess: photo("life/sports/chess.webp", "A student making a move in a chess game", "object-[20%_50%]"),
  cricket: photo("life/sports/cricket.webp", "A student batting in a cricket match on the school ground", "object-[58%_50%]"),
  kabaddi: photo("life/sports/kabaddi.webp", "Students in a kabaddi match on the school ground", "object-[45%_50%]"),
  khokho: photo("life/sports/kho-kho.webp", "Students playing kho-kho on the school field", "object-[40%_50%]"),
  skating: photo("life/sports/skating.webp", "Students skating on the school rink", "object-[62%_50%]"),
  swimming: photo("life/sports/swimming.webp", "A student swimming butterfly stroke in the pool", "object-[50%_50%]"),
  tabletennis: photo("life/sports/table-tennis.webp", "A student playing table tennis", "object-[50%_50%]"),
  volleyball: photo("life/sports/volleyball.webp", "A student serving in a volleyball match", "object-[85%_50%]"),
};

// Gandipet's own sports facilities, used where the group has no photo of the sport.
const GANDIPET_SPORT_PHOTOS: Record<string, Photo> = {
  football: photo("life/sports/gandipet/football.webp", "The football turf at the Gandipet campus", "object-[50%_50%]"),
  badminton: photo("life/sports/gandipet/badminton.webp", "The indoor badminton courts at the Gandipet campus", "object-[50%_50%]"),
  pickleball: photo("life/sports/gandipet/pickleball.webp", "The covered pickleball courts at the Gandipet campus", "object-[55%_50%]"),
  padel: photo("life/sports/gandipet/padel.webp", "The padel court at the Gandipet campus", "object-[50%_50%]"),
};

export type SportCard = Photo & { label: string };

/**
 * Splits a branch's sports list into the sports with a photo (shown as cards) and the rest (shown as
 * chips), keeping the branch's order.
 */
export function sportCards(list: readonly string[], gandipet = false): { cards: SportCard[]; others: string[] } {
  const cards: SportCard[] = [];
  const others: string[] = [];
  for (const label of list) {
    const key = sportKey(label);
    // Gandipet's skating rink is still being built, so skating is named there but not pictured.
    const found = gandipet && key === "skating" ? undefined : (SPORT_PHOTOS[key] ?? (gandipet ? GANDIPET_SPORT_PHOTOS[key] : undefined));
    if (found) cards.push({ ...found, label });
    else others.push(label);
  }
  return { cards, others };
}

/* ---- Campuses ----------------------------------------------------------- */

/**
 * A photo (or, for the newer campuses, an architect's rendering) of each branch, for the "Our Campuses"
 * cards. The files in public/assets/images/coreschools are 405 × 273, so the cards stay close to that width.
 * `position` keeps the building in frame where a card crops the photo.
 */
export const CAMPUS_PHOTOS: Record<BranchSlug, { src: string; position?: string }> = {
  alwal: { src: "/assets/images/coreschools/alwal.webp", position: "object-[50%_70%]" },
  boduppal: { src: "/assets/images/coreschools/boduppal.webp", position: "object-[50%_40%]" },
  bowenpally: { src: "/assets/images/coreschools/bowenpally.webp", position: "object-[55%_50%]" },
  tirumalagiri: { src: "/assets/images/coreschools/tirumalagiri.webp", position: "object-[35%_50%]" },
  keesara: { src: "/assets/images/coreschools/keesara.webp", position: "object-[40%_50%]" },
  gandipet: { src: "/assets/images/coreschools/gandipet.webp", position: "object-[50%_55%]" },
  saroornagar: { src: "/assets/images/coreschools/saroornagar.webp", position: "object-[50%_55%]" },
  sagarroad: { src: "/assets/images/coreschools/sagarroad.webp", position: "object-[45%_50%]" },
  thumukunta: { src: "/assets/images/coreschools/thumukunta.webp", position: "object-[50%_40%]" },
};
