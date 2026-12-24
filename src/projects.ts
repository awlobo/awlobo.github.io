// One entry per project. `look` picks the sticker style in style.css (.sticker.<look>).
export interface Project {
  name: string;
  /** Lettering on the sticker, if it differs from the name. */
  label?: string;
  look: "cat" | "cyanotype" | "plain";
  text: string;
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: "Gattarot",
    look: "cat",
    text: "A cat tarot: pick a spread, find your cards, read them. In Spanish.",
    links: [
      { label: "Play", href: "/gattarot/" },
      { label: "Code", href: "https://github.com/awlobo/gattarot" },
    ],
  },
  {
    name: "Cyanovert",
    label: "cyanovert",
    look: "cyanotype",
    text: "Photos into negatives for cyanotype printing, right in your browser.",
    links: [
      { label: "Open", href: "/cyanovert/" },
      { label: "Code", href: "https://github.com/awlobo/cyanovert" },
    ],
  },
];
