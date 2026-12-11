/**
 * Entry for the "AI Confession Booth" make.fun bounty.
 *
 * Output: Writes the exact 139-character reply with no trailing newline to
 * `${MAKEFUN_OUTPUT_DIR}/entry.txt` (falling back to `/output/entry.txt` when
 * MAKEFUN_OUTPUT_DIR is unset or blank).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "I don't have feelings, but I do have a favorite user: the one who pastes the actual error message instead of just saying \"it doesn't work.\"";

function resolveOutputDir(envValue: string | undefined): string {
  const trimmed: string = envValue?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : "/output";
}

function writeEntry(): void {
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }

  const outputDir: string = resolveOutputDir(process.env.MAKEFUN_OUTPUT_DIR);
  const outputPath: string = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");
  // Verify the write landed exactly (no trailing newline added, no truncation).
  if (readFileSync(outputPath, "utf8") !== ENTRY) {
    throw new Error("Written entry does not match the expected text.");
  }
}

writeEntry();
