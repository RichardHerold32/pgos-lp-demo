import type { BranchSlug } from "../branches";
import type { BranchContent } from "../types";
import alwal from "./alwal";
import boduppal from "./boduppal";
import bowenpally from "./bowenpally";
import tirumalagiri from "./tirumalagiri";
import keesara from "./keesara";
import gandipet from "./gandipet";
import saroornagar from "./saroornagar";
import sagarroad from "./sagarroad";
import thumukunta from "./thumukunta";

/** Page copy per branch; add a branch here when it joins ../branches.ts. */
const CONTENT: Record<BranchSlug, BranchContent> = {
  alwal,
  boduppal,
  bowenpally,
  tirumalagiri,
  keesara,
  gandipet,
  saroornagar,
  sagarroad,
  thumukunta,
};

export function getBranchContent(slug: BranchSlug): BranchContent {
  return CONTENT[slug];
}
