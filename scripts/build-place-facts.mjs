#!/usr/bin/env node
// Regenerates data/place-facts.js from data/place-facts.json after manual edits.
// A field with no source listing it is kept in `unconfirmed` so the app flags it.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FIELDS = ["hours", "closed", "admission", "duration", "best", "address"];
const src = JSON.parse(fs.readFileSync(path.join(root, "data/place-facts.json"), "utf8"));
for (const rec of Object.values(src.places)) {
  const backed = new Set((rec.sources || []).flatMap(s => s.fields || []));
  const unc = new Set(rec.unconfirmed || []);
  for (const f of FIELDS) if (!rec[f] || !backed.has(f)) unc.add(f);
  rec.unconfirmed = FIELDS.filter(f => unc.has(f));
}
fs.writeFileSync(path.join(root, "data/place-facts.json"), JSON.stringify(src, null, 2) + "\n");
fs.writeFileSync(path.join(root, "data/place-facts.js"),
  "// Generated from data/place-facts.json — researched hours, admission, visit time, best time and address with sources.\n" +
  `export const placeFactsMeta = ${JSON.stringify(src.meta)};\n` +
  `export const placeFacts = ${JSON.stringify(src.places, null, 1)};\n`);
console.log(`place-facts: ${Object.keys(src.places).length} places written.`);
