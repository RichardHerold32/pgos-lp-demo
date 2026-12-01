/**
 * What each branch offers, worked out from its class master (./classes.ts):
 * the enquiry form's Curriculum and Grade lists, the curriculum cards, and the
 * grade ranges quoted in the copy. Nothing here is typed in by hand, so the
 * page can never offer a grade the CRM does not have.
 *
 * The lead gateway checks every enquiry against the branch's class master and
 * a programme (pallavi-group-lps/src/content/programs.ts):
 *
 *   ey    Early Years classes, and anything in an Early Years curriculum
 *   ss    Grades XI and XII
 *   cie   Grades I–X of a Cambridge curriculum
 *   cbse  Grades I–X otherwise
 *
 * The group's landing pages cover one programme each. This page covers all of
 * a branch's programmes, so the programme follows the grade the visitor picks.
 */
import { BRANCHES, type BranchSlug } from "./branches";
import { BRANCH_CLASSES, CLASSES, classLabel, classSortKey, eyStage, gradeNumber, type ClassRow } from "./classes";

export type ProgramSlug = "cbse" | "cie" | "ey" | "ss";

export function programOf(row: Pick<ClassRow, "kind" | "className">): ProgramSlug {
  if (row.kind === "ey" || eyStage(row.className) > 0) return "ey";
  if (gradeNumber(row.className) >= 11) return "ss";
  return row.kind === "cie" ? "cie" : "cbse";
}

/**
 * The classes a branch's page offers, youngest first. Left out: classes that
 * are neither Early Years nor a numbered grade (Tirumalagiri's "CR"), and the
 * numbered grades of an Early Years curriculum (Alwal's Pallavi Kids branch
 * also lists Grades I and II, which the page offers from the main branch).
 */
export function offeredClasses(branch: BranchSlug): ClassRow[] {
  return CLASSES[branch]
    .filter((row) => (eyStage(row.className) > 0 ? true : gradeNumber(row.className) > 0 && row.kind !== "ey"))
    .sort((a, b) => classSortKey(a.className) - classSortKey(b.className));
}

/* ---- Enquiry form ------------------------------------------------------- */

export type EnquiryOption = { value: string; label: string };

export type EnquiryClass = {
  /** CRM class id. */
  value: string;
  label: string;
  /** The Curriculum option this grade is listed under. */
  group: string;
  /** CRM curriculum id sent with the lead (Alwal's Early Years classes have their own). */
  curriculumId: string;
  program: ProgramSlug;
};

/** Everything the enquiry form needs to know about its branch; plain data, passed from the page to the form. */
export type EnquiryConfig = {
  school: BranchSlug;
  schoolName: string;
  thankYouPath: string;
  /** The Curriculum field is shown only when there is more than one (Gandipet: CBSE and Cambridge International). */
  curricula: EnquiryOption[];
  /** Selected to begin with: the branch's CBSE curriculum. */
  defaultCurriculum: string;
  classes: EnquiryClass[];
};

/** "Nursery (EY-1)" → "Nursery", "PP1 (LKG)" → "PP1", "Grade XI - Science" → "Grade XI". */
const shortLabel = (className: string) => classLabel(className).replace(/ \(.*\)$/, "").replace(/ - .*$/, "");

/** "Nursery–Grade V", "Grades I–XII". */
function rangeOf(rows: ClassRow[]): string {
  if (rows.length === 0) return "";
  const first = rows[0].className;
  const last = rows[rows.length - 1].className;
  if (gradeNumber(first) > 0 && gradeNumber(last) > 0) {
    return first === last ? shortLabel(first) : `Grades ${shortLabel(first).replace("Grade ", "")}–${shortLabel(last).replace("Grade ", "")}`;
  }
  return first === last ? shortLabel(first) : `${shortLabel(first)}–${shortLabel(last)}`;
}

export function thankYouPath(branch: BranchSlug) {
  return `/${branch}/admissions/thank-you/`;
}

export function buildEnquiryConfig(branch: BranchSlug): EnquiryConfig {
  const rows = offeredClasses(branch);
  // An Early Years curriculum has no Curriculum option of its own: its classes are listed with the first curriculum's.
  const selectable = BRANCH_CLASSES[branch].curricula.filter((c) => c.kind !== "ey");
  const defaultCurriculum = String((selectable.find((c) => c.kind === "cbse") ?? selectable[0]).id);
  const groupOf = (row: ClassRow) => (row.kind === "ey" ? defaultCurriculum : String(row.curriculumId));

  return {
    school: branch,
    schoolName: BRANCHES[branch].name,
    thankYouPath: thankYouPath(branch),
    curricula: selectable.map((c) => {
      const range = rangeOf(rows.filter((row) => groupOf(row) === String(c.id)));
      return { value: String(c.id), label: selectable.length > 1 && range ? `${c.name} (${range})` : c.name };
    }),
    defaultCurriculum,
    classes: rows.map((row) => ({
      value: String(row.id),
      label: classLabel(row.className),
      group: groupOf(row),
      curriculumId: String(row.curriculumId),
      program: programOf(row),
    })),
  };
}

/* ---- Curricula on offer ------------------------------------------------- */

export type CurriculumKey = "ey" | "cbse" | "cie";

export type CurriculumOffer = {
  key: CurriculumKey;
  /** "Early Years", "CBSE", "Cambridge International" */
  title: string;
  /** Short name for the hero strip: "EARLY YEARS", "CBSE", "CAMBRIDGE". */
  strip: string;
  /** "Nursery – UKG", "Grades I – X" */
  grades: string;
};

/** Card wording for an Early Years class: the branch's own name for it. */
function eyName(className: string) {
  const ey = /^EY - (\d)$/.exec(className);
  return ey ? `EY${ey[1]}` : shortLabel(className);
}

/** Like rangeOf, spaced for the cards ("Grades I – X") and with the branch's own Early Years names ("EY1 – EY3"). */
function cardRange(rows: ClassRow[]): string {
  const first = rows[0].className;
  const last = rows[rows.length - 1].className;
  if (gradeNumber(first) > 0) {
    const from = shortLabel(first).replace("Grade ", "");
    const to = shortLabel(last).replace("Grade ", "");
    return from === to ? `Grade ${from}` : `Grades ${from} – ${to}`;
  }
  return first === last ? eyName(first) : `${eyName(first)} – ${eyName(last)}`;
}

/** The curricula a branch offers, in card order: Early Years, CBSE, Cambridge International. */
export function curriculaOffered(branch: BranchSlug): CurriculumOffer[] {
  const rows = offeredClasses(branch);
  const early = rows.filter((row) => eyStage(row.className) > 0);
  const cbse = rows.filter((row) => row.kind === "cbse" && gradeNumber(row.className) > 0);
  const cambridge = rows.filter((row) => row.kind === "cie" && gradeNumber(row.className) > 0);
  const offers: CurriculumOffer[] = [];
  if (early.length) offers.push({ key: "ey", title: "Early Years", strip: "EARLY YEARS", grades: cardRange(early) });
  if (cbse.length) offers.push({ key: "cbse", title: "CBSE", strip: "CBSE", grades: cardRange(cbse) });
  if (cambridge.length) offers.push({ key: "cie", title: "Cambridge International", strip: "CAMBRIDGE", grades: cardRange(cambridge) });
  return offers;
}

/** "Early Years, CBSE and Cambridge International" */
export function curriculaNames(branch: BranchSlug): string {
  const names = curriculaOffered(branch).map((offer) => offer.title);
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : (names[0] ?? "");
}

/** The youngest and oldest classes on offer: { from: "Play Group", to: "Grade XII" }. */
export function gradeSpan(branch: BranchSlug): { from: string; to: string } {
  const rows = offeredClasses(branch);
  return { from: shortLabel(rows[0].className), to: shortLabel(rows[rows.length - 1].className) };
}

/** "Early Years (Nursery – UKG) and CBSE (Grades I – X)" */
export function curriculaWithGrades(branch: BranchSlug): string {
  const parts = curriculaOffered(branch).map((offer) => `${offer.title} (${offer.grades})`);
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}` : (parts[0] ?? "");
}
