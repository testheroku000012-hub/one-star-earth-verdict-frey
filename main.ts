import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Earth, filed by a disappointed alien tourist.
// Deadpan hotel-review voice: the amenities are fine, the transport is not.
const line = "The complimentary air was breathable and the sunrise arrived on time, but guests are expected to sit in metal boxes burning ancient plants just to cross town. One star for Earth; stunning views, would not return.";

// Gate: 1-250 characters, at most two sentences, no trailing newline.
if (line.length < 1 || line.length > 250) {
  throw new Error(`entry must be 1-250 characters, got ${line.length}`);
}
if ((line.match(/\./g) ?? []).length > 2) {
  throw new Error("entry must be at most two sentences");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} characters)`);
