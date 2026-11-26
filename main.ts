// The dog's excuse, assembled from its beats: the name of the thing,
// the dog's job, and the dog's verdict on its own conduct. Same bytes
// out, different shape in. Written verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

function setup(): string {
  return "It was called homework";
}

function duty(): string {
  return "my job is keeping work out of this house";
}

function verdict(): string {
  return "I was only doing my job";
}

function excuse(): string {
  return `${setup()}, and ${duty()}. ${verdict()}.`;
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, ENTRY_FILE), excuse(), "utf8");
