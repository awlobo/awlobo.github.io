# awlobo.com

One page: a name sticker, a short intro and one sticker per project. Vite + TypeScript.

## Add a project

Add an entry to `src/projects.ts`. Use the `plain` look, or add a `.sticker.<name>` style in
`src/style.css` and its name to the `look` type. Shape ideas: oval, arch, pill, blob, stamp.

## Run locally

    npm install
    npm run dev

## CV

The CV is not published. Its data is in `cv/data.json`, which git ignores, so back it up yourself.

    npm run cv

writes `cv/out/cv.pdf` using Google Chrome (set `CHROME_PATH` if it is somewhere else).

## Deploy

Every push to `master` builds the site and publishes it to GitHub Pages.
