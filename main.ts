import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "STATE.md was wiped to zero bytes once, so now it keeps 126 timestamped backups, each one an alibi for the minute it almost died.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Round-trip verification: what was written must read back verbatim.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) throw new Error("round-trip mismatch");
if (back.length !== 128) throw new Error("unexpected length");
