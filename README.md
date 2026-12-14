# Mardova Portfolio

Personal portfolio built with Next.js (App Router), Tailwind CSS v4, and Motion.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Where to edit

| What | File |
| --- | --- |
| Name, contacts, hero text, projects, About, and education rows | `lib/content.ts` |
| Profile photo | `public/images/profile-v3.jpg` |
| Project card image | `public/images/projects/<slug>.jpg` (1100x900) |
| Project detail hero image | `public/images/projects/<slug>-hero.jpg` (2880x1500) |

Each project in `lib/content.ts` gets a card on the home page and a detail page at `/<slug>`.
If you rename an image, update the file name or the slug so they still match.
