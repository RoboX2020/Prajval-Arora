# Prajval Arora · Portfolio

Source for [prajvalarora.com](https://www.prajvalarora.com). React 19, Vite 6 and Tailwind CSS 3 (compiled at build time), deployed on Vercel.

## Pages

- `/` home, with the work, practice, collisions and recognition sections
- `/projects` and `/projects/:slug` the project library (`projectData.ts`)
- `/building-stuff`, `/contributions`, `/lab-assistant`, `/axis`, `/get-it-done`
- `/playbook` the Robotics Playbook, built from `sites/playbook`
- `/v1`, `/v1/journey`, `/v1/garage` earlier versions of the site

## Run locally

```bash
npm install
npm run dev
```

No API keys are built into the browser bundle. `GEMINI_API_KEY` is read only by the server route in `api/aurelium.ts`; the archived `/v1` radio uses fixed lines.

## Adding content

- Copy for the home page lives in `content.ts`; project pages live in `projectData.ts`.
- Put images in `public/` as `.webp` (about 1600 px wide at most). Every page except the home page is loaded on demand, so new pages do not slow down the first visit.
- New routes need an entry in `vercel.json` only if they are outside `/projects/*`.
