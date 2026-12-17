// The One Reply That Ends Any Group-Chat Argument
//
// Judge brief: a deadpan referee picks the single message that would
// actually stop a heated group chat cold — funnier first, then relatable,
// original, and punchy within 25 words. No follow-up may be needed.
//
// Candidates considered (avoiding the saturated court-ruling / next-typer-
// hosts / Mom-has-entered-the-chat angles):
//  A. "New rule: every reply must start with 'As the family disappointment,'
//      Go." — funny format gag, but it invites more replies instead of
//      ending the thread.
//  B. "Type your next point as a haiku or concede. 5-7-5, cowards."
//      — original, yet it transforms the argument rather than stopping it.
//  C. "Quick show of hands: who remembers what started this? Exactly.
//      Adjourned by amnesia." — relatable, but "adjourned" is crowded.
//  D. Promote the argument to in-person: nobody typing furiously from the
//      couch wants to defend the point on a porch, in daylight, holding a
//      casserole. The threat of showing up is what silences the chat.
//
// D wins on criterion 1 (it stops the thread, because continuing means
// RSVPing) while staying deadpan and specific.
//
// Revision: cut "Congratulations, you've all been" (throat-clearing the
// brief penalises) so the promotion lands in the first three words, moved
// it to "my porch" for a concrete stage, and spent the saved words on the
// closing jab — the courage is only ever typed, never brought. That last
// phrase is the laugh, and it dares anyone to reply and prove it wrong.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "This argument has been promoted to in-person: Sunday, 2 p.m., my porch. " +
  "Bring receipts, a side dish, and the courage you're typing with.";

const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 280 || words > 25) {
  throw new Error(`entry out of bounds: ${line.length} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
