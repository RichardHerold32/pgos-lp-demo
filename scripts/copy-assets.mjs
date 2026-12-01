// Copies the site's images out of the reference project (pallavi-group-lps/public/images) into
// public/assets/images/<section>/, one folder per page section. Photos are saved as WebP, at most
// 1600px on the long edge. Run from the project root:  node scripts/copy-assets.mjs
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ref = path.join(root, "pallavi-group-lps");
const src = (p) => path.join(ref, "public", "images", p);
const out = (p) => path.join(root, "public", "assets", "images", p);

const BRANCHES = ["alwal", "boduppal", "bowenpally", "tirumalagiri", "keesara", "gandipet", "saroornagar", "sagarroad", "thumukunta"];

/** [source under pallavi-group-lps/public/images, destination under public/assets/images] */
const PHOTOS = [
  // Hero: one photo per page, in the arch frame.
  ["cbse/pgos_hero/classroom_hero.webp", "hero/classroom.webp"],
  ["cbse/pgos_hero/library_hero.webp", "hero/library.webp"],
  ["cbse/pgos_hero/music_hero.webp", "hero/music.webp"],
  ["cbse/pgos_hero/dance_hero.webp", "hero/dance.webp"],
  ["cbse/pgos_hero/yoga.webp", "hero/yoga.webp"],
  ["cbse/pgos_hero/swimming_hero.webp", "hero/swimming.webp"],
  ["cbse/pgos_hero/cricket_hero.webp", "hero/cricket.webp"],
  ["cbse/pgos_hero/ncc_hero.webp", "hero/ncc.webp"],
  ["cie/hero_new.JPG", "hero/gandipet.webp"],

  // About: the photo beside the school's introduction.
  ["cbse/learning.webp", "about/learning.webp"],
  ["cie/grow_with_guidance.JPG", "about/gandipet.webp"],

  // Curriculum: one photo per curriculum card.
  ["ey/whiteboard-lesson.jpg", "curriculum/ey.webp"],
  ["ey/circle-time.jpg", "curriculum/ey-gandipet.webp"],
  ["cbse/pgos_hero/classroom_hero.webp", "curriculum/cbse.webp"],
  ["cie/explore_and_question.JPG", "curriculum/cie.webp"],

  // Difference: facilities and signature programmes.
  ["cbse/pgos_why/digital_classrooms_.webp", "difference/digital-classrooms.webp"],
  ["cbse/pgos_why/science_lab.webp", "difference/science-lab.webp"],
  ["cbse/pgos_why/library_activity_spaces.webp", "difference/library.webp"],
  ["cbse/computer-lab.jpg", "difference/computer-lab.webp"],
  ["cbse/stem-robotics.jpg", "difference/stem-robotics.webp"],
  ["cbse/maths-activity.jpg", "difference/maths-activity.webp"],
  ["cbse/learning.webp", "difference/classroom.webp"],
  ["cbse/pgos_hero/music_hero.webp", "difference/music.webp"],
  ["cbse/pgos_hero/dance_hero.webp", "difference/dance.webp"],
  ["cbse/pgos_hero/ncc_hero.webp", "difference/ncc.webp"],
  ["cbse/pgos_hero/swimming_hero.webp", "difference/swimming.webp"],
  ["cbse/pgos_hero/yoga.webp", "difference/yoga.webp"],
  ["cbse/pgos_hero/cricket_hero.webp", "difference/cricket.webp"],
  ["cie/create_and_collaborate.JPG", "difference/gandipet-create.webp"],

  // Life: the photo mosaic. Shared photos first, then Gandipet's own Early Years shoot.
  ["cbse/pgos_hero/classroom_hero.webp", "life/classroom.webp"],
  ["cbse/pgos_hero/library_hero.webp", "life/library.webp"],
  ["cbse/pgos_hero/music_hero.webp", "life/music.webp"],
  ["cbse/pgos_hero/dance_hero.webp", "life/dance.webp"],
  ["cbse/pgos_hero/yoga.webp", "life/yoga.webp"],
  ["cbse/pgos_hero/ncc_hero.webp", "life/ncc.webp"],
  ["cbse/pgos_why/science_lab.webp", "life/science-lab.webp"],
  ["ey/learning-together.jpg", "life/early-years.webp"],
  ["ey/sorting-and-building.jpg", "life/early-years-play.webp"],
  ["ey/warm-classroom-moment.jpg", "life/early-years-care.webp"],
  ["ey/art-drawing.jpg", "life/gandipet/art.webp"],
  ["ey/story-reading.jpg", "life/gandipet/reading.webp"],
  ["ey/sensory-sand.jpeg", "life/gandipet/sensory-play.webp"],
  ["ey/tricycles.jpg", "life/gandipet/tricycles.webp"],
  ["ey/blocks-play.jpg", "life/gandipet/blocks.webp"],
  ["ey/teacher-picture-card.jpg", "life/gandipet/story-time.webp"],

  // Life: the sports slider. Group photos, then Gandipet's own facilities.
  ...["archery", "athletics", "basketball", "carroms", "chess", "cricket", "kabaddi", "kho-kho", "skating", "swimming", "table_tennis", "volleyball"].map((n) => [
    `cbse/pgos_sports/${n}.webp`,
    `life/sports/${n.replace("_", "-")}.webp`,
  ]),
  ...["badminton", "basketball", "cricket", "football", "padel", "pickleball", "swimmingpool"].map((n) => [`cie/sports/${n}.webp`, `life/sports/gandipet/${n === "swimmingpool" ? "swimming-pool" : n}.webp`]),
];

const kb = (file) => `${Math.round(statSync(file).size / 1024)} KB`;

async function photo(from, to) {
  mkdirSync(path.dirname(out(to)), { recursive: true });
  await sharp(src(from)).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(out(to));
  console.log(`${to.padEnd(46)} ${kb(out(to)).padStart(8)}   <- ${from}`);
}

function copy(from, to) {
  mkdirSync(path.dirname(to), { recursive: true });
  copyFileSync(from, to);
  console.log(`${path.relative(root, to).padEnd(46)} ${kb(to).padStart(8)}   (copied)`);
}

for (const [from, to] of PHOTOS) await photo(from, to);

// Logos: each branch's SVG, the group emblem (4500px in the source) and a copy of the favicon.
for (const slug of BRANCHES) copy(src(`logos/${slug}.svg`), out(`logos/${slug}.svg`));
mkdirSync(out("logos"), { recursive: true });
await sharp(src("logos/pgos_emblem.png")).resize(640, 640, { fit: "inside" }).png({ compressionLevel: 9 }).toFile(out("logos/pgos-emblem.png"));
console.log(`${"logos/pgos-emblem.png".padEnd(46)} ${kb(out("logos/pgos-emblem.png")).padStart(8)}   (resized)`);
copy(src("logos/favicon.png"), out("logos/favicon.png"));

// Browser icons (Next.js file conventions) and the serif accent font.
for (const icon of ["favicon.ico", "icon.png", "apple-icon.png"]) copy(path.join(ref, "src", "app", icon), path.join(root, "src", "app", icon));
copy(path.join(ref, "src", "fonts", "instrument-serif-italic-latin.woff2"), path.join(root, "src", "fonts", "instrument-serif-italic-latin.woff2"));
