# Kaizen Kids

A mobile and iPad friendly maths classroom. The first demo teaches one topic, triangles, and adapts to the child.

## What the demo does

- A child profile with a name, picture, and grade. No password of its own.
- A short placement check that chooses a Sprout, Grower, or Explorer path.
- Reel-style lesson cards with pictures, narration, and tap interactions.
- A teacher, Tri, who can say an idea more simply, give an example, or explain why.
- A questionnaire that marks every answer and explains it.
- Progress: stars, level, skill bars, and recent lessons.
- If the score is low, the lesson path steps down and the cards can be learned again. If the score is high, a challenge round opens.

The lessons borrow from the Russian maths habit of looking closely, comparing, and asking how you know.

## Run locally

```bash
npm install
npm run dev
```

Open the local address Next prints. Progress is stored in a local database folder while `DATABASE_URL` is unset.

## Publish

The app declares a Postgres database in `cursor-app.json`. Choose Private or Team when publishing so each family's learner profiles stay behind sign-in.
