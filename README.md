# Cognify

**Assessment for the age of AI.** Cognify is a hackathon prototype exploring how educators can assess what students understand when AI can help produce polished work. It adds a short Socratic Defense™, retrieval, transfer, and reflection around an assignment.

This repository contains a scripted interactive demo and pitch deck. It is intended for ideation and demonstrations, not real student assessment.

**Live demo:** [cognify-xi-five.vercel.app](https://cognify-xi-five.vercel.app/)

## Product thesis

> Don’t detect AI. Assess the human.

The prototype demonstrates two students with the same high-quality, AI-assisted artifact and sharply different demonstrated mastery. It does not label students as cheaters or infer intelligence, personality, honesty, mental health, or AI authorship.

## Run locally

Requires Node.js 16.0+.

```bash
npm install
npm run dev
```

Then open the URL shown by Vite. For a production bundle:

```bash
npm run build
```

### Opening the app correctly

Do **not** double-click `index.html`, open `dist/index.html` directly, or run `python3 -m http.server` from the project root. Those approaches serve the source TypeScript entry point rather than the compiled application and can result in a blank page.

Use either of these commands from this folder instead:

```bash
# Recommended while developing
npm run dev
# Visit http://127.0.0.1:5173
```

```bash
# Production-style local preview
npm run build
npm run serve:static
# Visit http://127.0.0.1:8000
```

## Demo flow

1. Select **Run the demo** on the landing page.
2. Compare Alex Rivera and Morgan Chen: both have an artifact score of 95, but their evidence profiles differ.
3. Open either Cognitive Fingerprint™ to inspect the score rationale, evidence gap, task-specific dimensions, strengths, and learning opportunities.
4. Choose a student and walk through their prewritten responses. Reveal the illustrative evidence at each step, then compare profiles.
5. Visit the instructor workspace for class-level signals and a recommended transfer intervention.

The guided assessment is scripted: responses, evidence, and profiles are illustrative rather than generated or scored live. Assignment creation is a preview and does not save or publish. The demo works without API credentials.

## Pitch deck

Open [`pitch_deck/index.html`](pitch_deck/index.html) in a browser. Use the arrow keys or space to advance, `F` for fullscreen, and `P` to print or save as PDF.

## Deploying on Vercel

Import this repository into Vercel using its Vite defaults. The build command is `npm run build`, and the output directory is `dist`. No environment variables are required for the scripted demo. `vercel.json` routes application URLs to the single-page app so direct links and refreshes work.

The connected Vercel project deploys pushes to `main` to production and creates preview deployments for other branches.

## Architecture

- `src/data.ts` — typed assignment, question plan, and stable demo data.
- `src/assessment.ts` — an experimental deterministic evaluator, not used by the scripted walkthrough.
- `src/llm.ts` — the provider contract a server-side LLM route would implement; no credentials are shipped to the browser.
- `src/App.tsx` — accessible single-page route views for the landing page, instructor dashboard, assignment flow, assessment phases, profile, and analytics.
- `src/types.ts` — shared data contracts for questions, profiles, students, and evaluations.

There is no backend or live LLM integration. The provider interface illustrates a possible future server-side integration. Any real assessment system would require validated scoring, evidence handling, and appropriate privacy controls.

## Scoring model

`demonstrated mastery = 0.20 understanding + 0.20 reasoning + 0.20 retrieval + 0.20 transfer + 0.10 metacognition + 0.10 AI evaluation`

Each component is a 0–100 task-specific educational signal. The interface labels this as a transparent **prototype rubric**, not a validated psychometric instrument. Artifact performance remains separate. Their difference is called the **Evidence Gap**, never a cheating or AI-use score.

## Learning-science rationale

The flow draws on retrieval practice, active recall, transfer to novel contexts, targeted self-explanation, and metacognitive reflection. Those mechanisms offer richer evidence than recognition of a polished final artifact alone. The build pack includes the cited research notes in `cognify_codex_pack/03_LEARNING_SCIENCE.md`.

## Limitations and validation path

This is a learning-science-informed prototype, not a validated assessment instrument. Before educational deployment, Cognify would need discipline-specific item banks and rubrics, human-rater calibration, reliability and validity studies, accessibility/fairness audits, and evidence that the workflow improves retention and transfer over time.
