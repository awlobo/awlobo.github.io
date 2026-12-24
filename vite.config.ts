import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
  // GitHub Pages serves dist/404.html for unknown URLs.
  build: { rolldownOptions: { input: ["index.html", "404.html"] } },
});
