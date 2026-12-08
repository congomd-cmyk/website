export default function (cfg) {
  cfg.addGlobalData("thisYear", new Date().getFullYear());
  cfg.addPassthroughCopy("src/assets");
  cfg.addPassthroughCopy("src/css");
  cfg.addPassthroughCopy("src/admin");
  cfg.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  cfg.addPassthroughCopy("src/*.txt"); // IndexNow key
  cfg.addPassthroughCopy({ "src/_headers": "_headers" });
  cfg.addPassthroughCopy({ "src/_redirects": "_redirects" });

  const today = new Date(new Date().toISOString().slice(0, 10));
  const sortAsc = (a, b) => new Date(a.date) - new Date(b.date);
  cfg.addFilter("upcoming", (ev) => (ev || []).filter((e) => new Date(e.date) >= today).sort(sortAsc));
  cfg.addFilter("past", (ev) => (ev || []).filter((e) => new Date(e.date) < today).sort((a, b) => -sortAsc(a, b)));
  cfg.addFilter("day", (d) => new Date(d).toLocaleDateString("en-GB", { day: "2-digit" }));
  cfg.addFilter("mon", (d) => new Date(d).toLocaleDateString("en-GB", { month: "short" }).slice(0, 3).toUpperCase());
  cfg.addFilter("year", (d) => new Date(d).getFullYear());
  cfg.addFilter("iso", (d) => new Date(d).toISOString().slice(0, 10));
  cfg.addFilter("json", (v) => JSON.stringify(v));
  // Text blocks separated by an empty line. "## " = heading, lines starting with "- " = bullet list.
  cfg.addFilter("paras", (t) =>
    (t || "").split(/\n\s*\n/).map((b) => {
      b = b.trim();
      if (b.startsWith("### ")) return `<h3>${b.slice(4)}</h3>`;
      if (b.startsWith("## ")) return `<h2>${b.slice(3)}</h2>`;
      const lines = b.split("\n").map((l) => l.trim());
      if (lines.every((l) => l.startsWith("- "))) return `<ul>${lines.map((l) => `<li>${l.slice(2)}</li>`).join("")}</ul>`;
      return `<p>${b}</p>`;
    }).join("")
  );

  return { dir: { input: "src", output: "_site" }, htmlTemplateEngine: "njk" };
}
