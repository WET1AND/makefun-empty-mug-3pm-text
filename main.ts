// Empty desk mug text entry — CAP 160, target 110-158, one witty message.
// Candidate pool: 10 drafted mug texts including handle-out-for-the-coroner,
// lanyard and water cooler, coaster identification, vending-machine receipt,
// "only thing you've put in me is a sigh", ceramic memorial, 12:04 meeting,
// do-you-still-love-me pen holder, rim open toward the kettle, and four walks
// past to the coffee machine.
// Pairwise ranking on specificity, twist, numbers, scene, memorability, voice.
// Runner-up #8 had the killer pen-holder fear but no concrete betrayal.
// Runner-up #3 shared that fear yet read like a status email, not a text.
// Runner-up #7 had the sharpest office detail (12:04 meeting, grinder) but
// no dread of being replaced by stationery.
// Winner #10 wins by combining all of it: 3 PM, empty since noon, four walks
// past, the audible grinder, and the mug's flat "I am not a pen holder. Please."
// Beats: timestamp -> duration -> specific betrayal -> overheard evidence ->
// dignity collapsing into one-word plea. Dramatic, passive-aggressive, clean.
// Revision pass: cut "on your way" and added "running" to the grinder so the
// betrayal is more direct and the machine is audibly active right now.
// Cap check: code-point length guard throws above CAP before any file write.
// Output contract: /output/entry.txt gets text + newline; log "n/CAP" and text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 160;
const text = "3 PM, empty since noon, and you've walked past me four times to the coffee machine. I can hear the grinder running. I am not a pen holder. Please.";

const length = [...text].length;
if (length > CAP) {
  throw new Error(`Entry length ${length}/${CAP} exceeds CAP`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${length}/${CAP}`, text);
