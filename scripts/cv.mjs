// Builds cv/out/cv.pdf from cv/data.json using the installed Chrome. cv/ is gitignored.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const chrome =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const cv = JSON.parse(readFileSync(path("cv/data.json"), "utf8"));

const esc = (value) =>
  String(value ?? "").replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (url, text = url.replace("https://", "")) => `<a href="${esc(url)}">${esc(text)}</a>`;
const section = (title, body) => (body ? `<section><h2>${title}</h2>${body}</section>` : "");
const dates = (x) => [x.start_date, x.end_date].filter(Boolean).map(esc).join(" – ");
const tags = (list = []) => `<p class="tags">${list.map(esc).join(" · ")}</p>`;
const rows = (list, left, right) =>
  list.map((x) => `<p><b>${esc(x[left])}</b> ${esc([x[right]].flat().join(", "))}</p>`).join("");

const { me } = cv;
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${esc(me.name)} CV</title><style>
  @page { size: A4; margin: 16mm 18mm; }
  body { font: 10pt/1.45 system-ui, sans-serif; color: #1f242b; margin: 0; }
  h1, h2 { color: #0f4c81; margin: 0; }
  h2 { font-size: 11pt; text-transform: uppercase; border-bottom: 1px solid #aaa; margin: 14px 0 6px; break-after: avoid; }
  h3 { font-size: 10.5pt; margin: 8px 0 0; break-after: avoid; }
  p { margin: 2px 0; }
  a { color: #0f4c81; text-decoration: none; }
  article { break-inside: avoid; }
  .tags, small { color: #666; font-size: 8.5pt; font-weight: normal; }
</style></head><body>
<h1>${esc(me.name)}</h1>
<p>${esc(me.title)}</p>
<p>${[esc(me.location), esc(me.phone), me.email && link(`mailto:${me.email}`, me.email)].filter(Boolean).join(" · ")}</p>
<p>${[me.website, me.github, me.linkedin].filter(Boolean).map((u) => link(u)).join(" · ")}</p>
${section("Experience", cv.experience.map((job) => `
  <h3>${esc(job.company)} <small>${esc(job.location)} · ${dates(job)}</small></h3>
  ${job.roles.map((role) => `<article>
    <p><b>${esc(role.position)}</b> <small>${dates(role)}</small></p>
    ${role.description.map((d) => `<p>${esc(d)}</p>`).join("")}
    ${tags(role.tags)}
  </article>`).join("")}`).join(""))}
${section("Projects", cv.projects.map((p) => `<article>
  <h3>${esc(p.name)} <small>${esc(p.date)}</small></h3>
  <p>${esc(p.description)}</p>
  <p>${[p.link, p.github].filter(Boolean).map((u) => link(u)).join(" · ")}</p>
  ${tags(p.tags)}
</article>`).join(""))}
${section("Skills", rows(cv.skills, "name", "items"))}
${section("Languages", rows(cv.languages, "name", "level"))}
${section("Education", rows(cv.education, "date", "name"))}
${section("Volunteering", rows(cv.volunteering, "date", "name"))}
</body></html>`;

mkdirSync(path("cv/out"), { recursive: true });
writeFileSync(path("cv/out/cv.html"), html);
// A throwaway profile, so this does not clash with a Chrome that is already open.
const profile = mkdtempSync(join(tmpdir(), "cv-chrome-"));
try {
  execFileSync(
    chrome,
    [
      "--headless",
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--no-pdf-header-footer",
      `--print-to-pdf=${path("cv/out/cv.pdf")}`,
      pathToFileURL(path("cv/out/cv.html")).href,
    ],
    { stdio: "ignore", timeout: 60_000 },
  );
} finally {
  rmSync(profile, { recursive: true, force: true });
}
console.log(`Wrote ${path("cv/out/cv.pdf")}`);
