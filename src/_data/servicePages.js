import fs from "node:fs";
const langs = ["en", "de", "es"];
const read = (p) => JSON.parse(fs.readFileSync(new URL(p, import.meta.url)));
export default function () {
  const all = Object.fromEntries(langs.map((l) => [l, { ...read(`./ui/${l}.json`), ...read(`./text/${l}.json`) }]));
  const pages = [];
  for (const l of langs) {
    all[l].services.forEach((s, i) => {
      const alts = Object.fromEntries(langs.map((x) => [x, `${all[x].prefix}/${(all[x].services[i] || s).slug}/`]));
      pages.push({ locale: l, index: i, ...s, url: alts[l], alts });
    });
  }
  return pages;
}
