import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fixed: seasons now arrive in order. Known issue: your region will still get all four before lunch.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only whitespace, with no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${ENTRY.length} characters`);
}
if (ENTRY.endsWith("\n")) {
  throw new Error("Entry must not end with a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
