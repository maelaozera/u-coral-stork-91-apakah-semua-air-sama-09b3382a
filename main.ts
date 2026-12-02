// Apakah semua air sama? — the entry is a single line in Bahasa
// Indonesia that answers whether all water is the same, and why.
//
// The chosen line wins over the other candidates considered because
// it answers "Tidak" directly, gives a reason you feel in one read,
// and lands its punch with a parallel that is easy to remember:
// rain falls from the sky, your tears fall because of someone —
// sama-sama basah, beda cerita. The other candidates (sea water
// salty because it "witnessed" things, tap water just passing by;
// water fit for a king versus water for the neighbour's plants;
// asking the fish; zamzam versus gutter water; bottled water
// priced in millions versus free ditch water) were funny, but this
// one is the sharpest and clearest: one contrast, one reason, one
// line you can quote back.
//
// The program writes exactly that one line, and nothing else, to
// /output/entry.txt, where the gate and the judge read it. The guard
// below enforces the competition's gate: 1 to 140 characters, no
// newline, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

// The answer. One line, 95 characters, no newline.
const ANSWER =
  "Tidak — air hujan jatuh dari langit, air matamu jatuh karena dia; sama-sama basah, beda cerita.";

// The gate: the entry must be 1 to 140 characters of UTF-8 text,
// not only white space, and a single line. The answer itself is
// checked here too — it has to answer the question ("Tidak") and
// give a reason (different origins, different stories), not just
// describe water.
function validateAnswer(answer: string): void {
  if (answer.length < 1 || answer.length > 140) {
    throw new Error(
      `Answer must be 1-140 characters, got ${answer.length}.`
    );
  }
  if (answer.includes("\n") || answer.includes("\r")) {
    throw new Error("Answer must be a single line with no newline.");
  }
  if (answer.trim().length === 0) {
    throw new Error("Answer must not be only white space.");
  }
  // On-topic gate: the line must answer the question outright
  // ("Tidak") instead of merely describing water.
  if (!answer.startsWith("Tidak")) {
    throw new Error("Answer must answer the question directly.");
  }
}

validateAnswer(ANSWER);

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

// Make sure the output directory exists, then write the answer alone:
// no trailing newline, no extra text, so the file is exactly the entry.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ANSWER, "utf8");

console.log(`Wrote ${ANSWER.length} characters to ${outputPath}`);
