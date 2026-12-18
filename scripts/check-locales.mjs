// Verifies that every locale file has exactly the same keys as the source locale (hu).
// Run with `npm run i18n:check`; it also runs before every `npm run build`.
import { readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "i18n", "locales");
const SOURCE = "hu";

/** Flattens nested JSON into "a.b.0" -> value pairs. */
function flatten(node, prefix = "", out = {}) {
  if (node !== null && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) {
      flatten(value, prefix ? `${prefix}.${key}` : key, out);
    }
  } else {
    out[prefix] = node;
  }
  return out;
}

const locales = Object.fromEntries(
  readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .map((file) => [file.replace(".json", ""), flatten(JSON.parse(readFileSync(join(dir, file), "utf8")))])
);

const source = locales[SOURCE];
if (!source) {
  console.error(`i18n: source locale "${SOURCE}.json" not found in ${dir}`);
  process.exit(1);
}

let failed = false;
for (const [lang, entries] of Object.entries(locales)) {
  if (lang === SOURCE) continue;
  const missing = Object.keys(source).filter((key) => !(key in entries));
  const extra = Object.keys(entries).filter((key) => !(key in source));
  const empty = Object.keys(entries).filter((key) => typeof entries[key] === "string" && entries[key].trim() === "");
  if (missing.length || extra.length || empty.length) {
    failed = true;
    console.error(`i18n: "${lang}.json" is out of sync with "${SOURCE}.json"`);
    missing.forEach((key) => console.error(`  missing: ${key}`));
    extra.forEach((key) => console.error(`  extra:   ${key}`));
    empty.forEach((key) => console.error(`  empty:   ${key}`));
  }
}

if (failed) process.exit(1);
console.log(`i18n: ${Object.keys(locales).join(", ")} are in sync (${Object.keys(source).length} keys)`);
