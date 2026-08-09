# Pathfind — IT Quiz App

A quiz app for IT enthusiasts: JavaScript, Python, Networking, Linux, Cloud,
and AI/ML, each with Beginner / Intermediate / Advanced levels (10 questions
per level, 180 questions total). No login, no backend — everything runs
client-side and results are shown at the end of each round.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · pnpm

## Getting started

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  page.tsx                       home page — category grid
  [category]/page.tsx            difficulty selection for a category
  [category]/[difficulty]/page.tsx   the quiz itself
components/
  QuizRunner.tsx        client-side quiz state machine (selection, timer, scoring)
  ResultsView.tsx        post-quiz stats + answer review
  PathProgress.tsx       the node/line progress indicator during a quiz
  CategoryCard.tsx, SiteNav.tsx, SiteFooter.tsx
data/
  categories.ts           the 6 categories
  questions/               one file per category, 30 questions each (3 x 10)
lib/
  types.ts, icons.tsx
```

## Adding or editing questions

Each category has its own file in `data/questions/`, structured as:

```ts
{
  beginner: [ /* 10 questions */ ],
  intermediate: [ /* 10 questions */ ],
  advanced: [ /* 10 questions */ ],
}
```

A question looks like:

```ts
{
  id: "js-b1",
  prompt: "Which keyword declares a variable that cannot be reassigned?",
  code: "// optional code snippet shown above the options",
  options: ["var", "let", "const", "static"],
  correctIndex: 2,
  explanation: "Shown after the user answers.",
}
```

## What's not built yet

This is the frontend only, on purpose — no auth, no database. Natural next
steps: a backend to persist user accounts and progress, a "create your own
quiz" flow (manual + AI-assisted), and public quiz sharing.

## Deploying

Works out of the box on Vercel, or anywhere that can run `pnpm build && pnpm start`.
