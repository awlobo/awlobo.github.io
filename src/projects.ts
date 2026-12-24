// One entry per project. `look` picks the sticker style in style.css (.sticker.<look>).
export interface Project {
  name: string;
  /** Lettering on the sticker, if it differs from the name. */
  label?: string;
  look: "cat" | "cyanotype" | "plain";
  text: string;
  /** Short facts, such as what it's built with, shown as a small line under the text. */
  details: string[];
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: "Gattarot",
    look: "cat",
    text: "The cats have seen your future and they're not impressed.",
    details: ["In Spanish", "TypeScript", "Vite", "PWA"],
    links: [
      { label: "Play", href: "/gattarot/" },
      { label: "Code", href: "https://github.com/awlobo/gattarot" },
    ],
  },
  {
    name: "Cyanovert",
    label: "cyanovert",
    look: "cyanotype",
    text: "Photos in, cyanotype negatives out.",
    details: ["TypeScript", "Vite", "Web Workers"],
    links: [
      { label: "Open", href: "/cyanovert/" },
      { label: "Code", href: "https://github.com/awlobo/cyanovert" },
    ],
  },
];
