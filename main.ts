// Entry for make.fun competition u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// "The Funniest Thing Your Washing Machine Would Say"
// Writes one first-person line in a washing machine's voice to /output/entry.txt.
// No network, no secrets. Node 22, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have rinsed your gym socks, your secrets, and one very guilty receipt, and I am the only one in this house who never tells.";

const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

function gateCheck(line) {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    fail(`entry must be 1-280 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    fail("entry must not be whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be exactly one line");
  }
  if (line.includes("\u2014") || line.includes("\u2013")) {
    fail("entry must not contain an em dash or en dash");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      fail("entry must not contain control characters");
    }
  }
  return chars;
}

const ENTRY_CHARS = gateCheck(LINE);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");

// Read back and verify the file matches exactly.
const readBack = readFileSync(OUTPUT_FILE, "utf8");
if (readBack !== LINE) {
  fail("read-back mismatch: file content does not match the entry line");
}
if ([...readBack].length !== ENTRY_CHARS) {
  fail("read-back mismatch: character count differs");
}
if (readBack.endsWith("\n") || readBack.endsWith("\r")) {
  fail("read-back mismatch: file must not end with a trailing newline");
}
if (Buffer.byteLength(readBack, "utf8") !== [...readBack].length) {
  fail("read-back mismatch: entry must be plain ASCII text");
}

console.log(`Wrote ${OUTPUT_FILE} (${ENTRY_CHARS} characters)`);
console.log(readBack);
