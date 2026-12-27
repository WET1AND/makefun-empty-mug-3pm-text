// Coffeecup2 — CAP 160, aim 60-140, witty 3 PM empty-mug refill text.
// Candidate pool of 10: 280 ml of morning personality, overheard "in a
// minute", mug-years time scale, room-temperature status update, "after
// lunch" faith, coaster identity crisis, cold-crater image, coffee memory,
// 9 AM self vs 3 PM self, and nostalgic grinder listening.
// Pairwise ranking on voice, absurdity, beg factor, and distance from v1.
// Runner-up #6 ("identify as a coaster") was funny but too close to the
// losing "not a pen holder" replacement-object joke.
// Runner-up #10 (grinder nostalgia) reused v1's grinder detail outright.
// Runner-up #9 (9 AM self vs 3 PM self) had a clever loop but ran convoluted.
// Winner #1 wins on a fresh angle: flattery as a begging tactic, turning
// the owner's morning self into a personality the mug wants to hold again.
// Beats: 3 PM timestamp -> please -> exact 280 ml -> "morning personality"
// -> "I'd like to do it again" as a deadpan refilled-mug request.
// Revision pass: cut "It's ... and I'm empty" and "earlier, so could we maybe"
// and add "Please." so it reads like an actual 3 PM text, not a paragraph.
// Plain JS with node:fs; code-point guard throws above CAP before any write.
// Output contract: /output/entry.txt gets text + newline; log "n/CAP" and text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 160;
const text = "3 PM. Please. I held 280 ml of your morning personality and I'd like to do it again.";

const length = [...text].length;
if (length > CAP) {
  throw new Error(`Entry length ${length}/${CAP} exceeds CAP`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${length}/${CAP}`, text);
