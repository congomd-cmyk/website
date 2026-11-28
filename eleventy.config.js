export default function (cfg) {
  cfg.addGlobalData("thisYear", new Date().getFullYear());
  cfg.addPassthroughCopy("src/assets");
  cfg.addPassthroughCopy("src/css");
  cfg.addPassthroughCopy("src/admin");
  cfg.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  const today = new Date(new Date().toISOString().slice(0, 10));
  const sortAsc = (a, b) => new Date(a.date) - new Date(b.date);
  cfg.addFilter("upcoming", (ev) => (ev || []).filter((e) => new Date(e.date) >= today).sort(sortAsc));
  cfg.addFilter("past", (ev) => (ev || []).filter((e) => new Date(e.date) < today).sort((a, b) => -sortAsc(a, b)));
  cfg.addFilter("day", (d) => new Date(d).toLocaleDateString("en-GB", { day: "2-digit" }));
  cfg.addFilter("mon", (d) => new Date(d).toLocaleDateString("en-GB", { month: "short" }).slice(0, 3).toUpperCase());
  cfg.addFilter("year", (d) => new Date(d).getFullYear());
  cfg.addFilter("iso", (d) => new Date(d).toISOString().slice(0, 10));
  cfg.addFilter("json", (v) => JSON.stringify(v));
  cfg.addFilter("paras", (t) => (t || "").split(/\n\s*\n/).map((p) => `<p>${p.trim()}</p>`).join(""));

  return { dir: { input: "src", output: "_site" }, htmlTemplateEngine: "njk" };
}
