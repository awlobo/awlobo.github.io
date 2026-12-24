import bolt from "./art/bolt.svg";
import flame from "./art/flame.svg";
import { stickOn } from "./extras";
import { projects, type Project } from "./projects";

const list = document.querySelector<HTMLElement>("#project-list")!;
const panel = document.querySelector<HTMLElement>("#project-panel")!;

function element<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]>) {
  return Object.assign(document.createElement(tag), props);
}

// Every description sits in the same grid cell and only one is visible, so the panel is
// always as tall as the longest one and nothing moves when the selection changes.
function description(project: Project) {
  const card = element("div", {});
  const footer = element("div", { className: "footer" });
  const links = element("div", { className: "links" });
  links.append(...project.links.map(({ label, href }) => element("a", { className: "btn", textContent: label, href })));
  footer.append(element("p", { className: "details", textContent: project.details.join(" · ") }), links);
  card.append(
    element("h3", { textContent: project.name }),
    element("p", { textContent: project.text }),
    footer,
  );
  return card;
}

const entries = projects.map((project) => {
  const sticker = element("button", { type: "button", className: `sticker ${project.look}` });
  sticker.append(element("span", { textContent: project.label ?? project.name }));
  return { sticker, card: description(project) };
});

function select(selected: (typeof entries)[number]) {
  for (const entry of entries) {
    entry.sticker.setAttribute("aria-pressed", String(entry === selected));
    entry.card.style.visibility = entry === selected ? "visible" : "hidden";
  }
}

for (const entry of entries) {
  entry.sticker.addEventListener("click", () => select(entry));
  list.append(entry.sticker);
  panel.append(entry.card);
}
select(entries[0]);

const email = document.querySelector<HTMLAnchorElement>("#email")!;
email.href = `mailto:${email.dataset.user}@${email.dataset.domain}`;

stickOn(panel, { bolt, flame });
