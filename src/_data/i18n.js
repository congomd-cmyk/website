import fs from "node:fs";
const read = (p) => JSON.parse(fs.readFileSync(new URL(p, import.meta.url)));
export default function () {
  const out = {};
  for (const l of ["en", "de", "es"]) out[l] = { ...read(`./ui/${l}.json`), ...read(`./text/${l}.json`) };
  return out;
}
