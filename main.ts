// run265 — A Poem for the Last Message You Never Sent.
// Writes one chosen poem (V5 of 8 variants) to /output/entry.txt.
// Deterministic: same bytes on every run, no network, no randomness.
// One idea only: messages still typed at night to someone who has been
// gone three winters — small weather reports from a life they'll never read,
// deleted before sending, because heaven has no signal and the living
// are lonelier than the dead ever need to know.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "You've been gone three winters now,\n" +
  "and still I type to you at night —\n" +
  "small weather reports from a life\n" +
  "you'll never read: it snowed today,\n" +
  "the dog learned a new trick,\n" +
  "I finally fixed the leaking tap.\n" +
  "\n" +
  "I press delete before I send,\n" +
  "because heaven has no signal,\n" +
  "and the dead don't need to know\n" +
  "how lonely the living can get.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
