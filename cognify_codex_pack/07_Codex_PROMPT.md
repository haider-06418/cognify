# Master Prompt for Codex

You are building the Cognify hackathon prototype from the attached/adjacent product docs.

## Mission
Build a polished, functional web prototype that demonstrates one thing exceptionally well:

> **A student's high-quality AI-assisted artifact is not treated as sufficient evidence of learning. Cognify creates additional evidence through adaptive defense, retrieval, transfer, and metacognitive reflection.**

## Product
Name: Cognify
Category: AI-native assessment
Tagline: Assessment for the age of AI.
Core line: Don't detect AI. Assess the human.

## Non-negotiable product principles
1. Do not build AI detection.
2. Do not label students as cheaters.
3. Do not infer intelligence, personality, mental health, honesty, or subconscious traits.
4. Measure only task-specific educational constructs.
5. Keep evidence for every score.
6. The student may be allowed to use AI.
7. Make the cognitive assessment short and engaging.
8. Use retrieval, transfer, explanation, and metacognition as core mechanisms.

## Demo scenario
Use one assignment:
“Analyze the impact of social media recommendation algorithms on political polarization.”

Use two seeded students with equally strong final artifacts but very different demonstrated mastery.

Student A:
understanding 48, reasoning 43, retrieval 38, transfer 31, metacognition 55, AI evaluation 42, mastery 41.

Student B:
understanding 91, reasoning 89, retrieval 84, transfer 90, metacognition 87, AI evaluation 91, mastery 88.

The UI should make the contrast immediately understandable.

## Required pages
- Landing
- Instructor assignment creation
- Student assignment/submission
- Socratic Defense
- Retrieval
- Transfer
- Reflection
- Student Cognitive Fingerprint
- Instructor analytics

## Required visual story
Landing:
“Your AI can write the answer. Can you explain it?”

Demo:
“Same submission. Different learning.”

Dashboard:
Artifact Performance vs Demonstrated Mastery

## Implementation requirements
- TypeScript
- strong types
- responsive layout
- accessible components
- clean modern UI
- deterministic demo data
- LLM provider abstracted behind a server-side service
- structured JSON outputs for generation/evaluation
- robust fallbacks when no API key is present
- no secrets exposed client-side
- README with setup instructions

## LLM behavior
If an API key exists:
- generate/score dynamically.
If not:
- use seeded deterministic content so demo is still fully runnable.

## Assessment question design
Generate:
- 3 defense questions
- 2 retrieval questions
- 1 transfer question
- 2 reflection questions

Defense questions should be grounded in the artifact and learning objectives.

The evaluator should return structured scores plus evidence, e.g.:

```json
{
  "score": 78,
  "dimension": "reasoning",
  "evidence": ["..."],
  "strengths": ["..."],
  "gaps": ["..."],
  "next_question": "..."
}
```

## MVP scoring
Use the transparent prototype formula:
`0.20 understanding + 0.20 reasoning + 0.20 retrieval + 0.20 transfer + 0.10 metacognition + 0.10 aiEvaluation`

Display it as a prototype educational rubric, not as psychometrically validated measurement.

## Required README content
Document:
- product thesis
- user flow
- architecture
- setup
- environment variables
- demo flow
- scoring model
- learning-science rationale
- limitations
- future validation plan

## Build priority
First make the happy-path demo work end-to-end.
Then improve visual polish.
Then add optional LLM integration.
Then add analytics.
Do not spend hackathon time on production integrations.
