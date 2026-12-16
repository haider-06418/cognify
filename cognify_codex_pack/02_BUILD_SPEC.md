# Cognify Technical Build Spec — Hackathon MVP

## Goal
Build a polished end-to-end prototype demonstrating the central loop:

**Assignment → Artifact → Personalized Defense → Retrieval → Transfer → Cognitive Fingerprint → Instructor Insight**

Prioritize a believable demo over production completeness.

## Recommended stack

Use the stack Codex is strongest with. A practical default:
- Next.js + TypeScript
- Tailwind CSS
- shadcn/ui or equivalent component library
- PostgreSQL (or SQLite for fastest local prototype)
- Prisma/Drizzle ORM
- Server actions/API routes
- LLM provider abstraction so prompts are not hard-coded to one vendor

Optional:
- browser SpeechRecognition / speech-to-text
- chart library for profile visualization

## Prototype routes

`/` — landing page
`/demo` — guided demo entry
`/instructor` — instructor dashboard
`/instructor/assignments/new` — create assignment
`/assignment/:id` — student assignment
`/assignment/:id/submit` — artifact submission
`/assessment/:id/defense` — Socratic Defense
`/assessment/:id/retrieval` — retrieval
`/assessment/:id/transfer` — transfer
`/assessment/:id/reflection` — metacognition
`/student/:id/profile` — Cognitive Fingerprint
`/instructor/assignment/:id/analytics` — class analytics

## Demo mode
Provide seeded/demo data so the judging flow works instantly.

Recommended demo:
- one instructor
- one assignment
- two students
- same/similar artifact quality
- different cognitive evidence

Include a prominent “Run demo” CTA.

## Data model

### User
- id
- name
- email
- role: instructor | student

### Course
- id
- instructorId
- name

### Assignment
- id
- courseId
- title
- prompt
- discipline
- learningObjectives[]
- rubric JSON
- aiPolicy
- assessmentConfig JSON
- createdAt

### Submission
- id
- assignmentId
- studentId
- artifactText
- artifactType
- artifactScore
- createdAt

### AssessmentSession
- id
- submissionId
- status
- startedAt
- completedAt

### Question
- id
- sessionId
- phase: defense | retrieval | transfer | reflection
- type
- prompt
- expectedConcepts[]
- difficulty
- order

### Response
- id
- questionId
- text
- audioUrl optional
- score
- evidence JSON
- feedback

### CognitiveProfile
- id
- submissionId
- understanding
- reasoning
- retrieval
- transfer
- metacognition
- aiEvaluation
- demonstratedMastery
- confidenceCalibration optional
- strengths JSON
- gaps JSON
- createdAt

## Assessment generation pipeline

### Input
- assignment prompt
- learning objectives
- rubric
- artifact

### Generate a question plan
The model must produce structured JSON:

```json
{
  "questions": [
    {
      "phase": "defense",
      "type": "justify_claim",
      "prompt": "...",
      "concepts": ["..."],
      "difficulty": 2,
      "rationale": "..."
    }
  ]
}
```

MVP plan:
- 3 defense questions
- 2 retrieval prompts
- 1 transfer prompt
- 2 reflection prompts

Don't generate 20 questions.

## Adaptive defense algorithm

Start with a moderate question.

After each answer, classify:
- correct / partially correct / incorrect
- evidence quality
- explanation depth
- misconception signal
- confidence signal

Then select the next question from a small bank based on weak/uncertain concepts.

Example:

```text
Q1: Explain your central claim.
   ↓
If strong → challenge assumption.
If weak → request concrete example.
   ↓
Q2 adaptive follow-up
   ↓
Q3 transfer/edge case
```

The product should look adaptive, but keep the algorithm deterministic enough for demo stability.

## Scoring architecture

Do NOT ask the LLM for an arbitrary “student intelligence score.”

Instead evaluate each response against explicit dimensions and expected evidence.

Example evaluator output:

```json
{
  "understanding": 85,
  "reasoning": 78,
  "retrieval": 60,
  "transfer": 45,
  "metacognition": 82,
  "aiEvaluation": 90,
  "evidence": [
    "Correctly explains X",
    "Misses assumption Y",
    "Transfers concept incorrectly when context changes"
  ]
}
```

Scores should be accompanied by evidence.

## Artifact score

For hackathon demo only, artifact score can be:
- rubric-based LLM evaluation
- or instructor-entered score

Keep artifact quality separate from cognitive evidence.

Do not automatically punish a student for AI use.

## Difference score

A useful visualization is:

`artifactQuality - demonstratedMastery`

Call this **Evidence Gap**, not “cheating score.”

Example:
- artifact quality 94
- demonstrated mastery 52
- evidence gap +42

Interpretation:
> “The submitted artifact demonstrates substantially more performance than the student demonstrated in follow-up cognitive tasks.”

Do not state that AI caused the gap.

## AI-assisted work disclosure

Optional, student-facing:
> “Which tools did you use while completing this assignment?”

Choices:
- none
- generative AI
- search/research tools
- code assistants
- other

This is for transparency and reflection, not automated punishment.

## Prompt templates

### Question generator

```text
SYSTEM:
You are an educational assessment designer. Generate questions that reveal whether a student understands the learning objectives behind an assignment.

Rules:
- Do not ask generic questions.
- Ground questions in the student's artifact.
- Prioritize reasoning, explanation, retrieval, transfer, and metacognition.
- Avoid trivia that is unrelated to the learning objectives.
- Do not attempt to detect whether AI wrote the work.
- Do not infer personality, intelligence, honesty, mental health, or other psychological traits.
- Each question must have observable evidence criteria.

INPUT:
Assignment: {{assignment}}
Learning objectives: {{objectives}}
Rubric: {{rubric}}
Student artifact: {{artifact}}

OUTPUT JSON ONLY:
{{schema}}
```

### Socratic evaluator

```text
SYSTEM:
Evaluate the student's response as evidence of task-specific learning.

Do not infer cheating or AI authorship.
Do not reward verbosity alone.
Separate confidence from correctness.
Look for conceptual accuracy, reasoning quality, evidence, ability to revise beliefs, and transfer.

Return:
- score by requested dimension
- evidence quotes/snippets
- misconception
- recommended next question
- concise rationale
```

### Transfer generator

```text
SYSTEM:
Create a novel but fair scenario that requires applying the same underlying concept as the original assignment.

Rules:
- Change surface details while preserving the core concept.
- Do not make it a trick question.
- Require reasoning rather than recognition.
- Provide a reference answer and observable criteria.
```

### Reflection analyzer

```text
SYSTEM:
Analyze the student's metacognitive reflection for evidence of:
- identifying uncertainty
- identifying errors
- explaining how understanding changed
- evaluating the role of external tools/AI
- proposing a sensible next learning step

Do not diagnose personality or mental health.
```

## Demo seed data

### Assignment
Title: Social Media Algorithms & Political Polarization

Objective 1: Explain causal mechanisms linking recommendation systems to polarization.
Objective 2: Evaluate evidence and assumptions.
Objective 3: Apply the concept to a novel scenario.

### Student A
Artifact: polished, high-quality essay.
Defense: vague explanations, cannot reconstruct key arguments, weak transfer.
Profile:
- understanding 48
- reasoning 43
- retrieval 38
- transfer 31
- metacognition 55
- AI evaluation 42
- mastery 41

### Student B
Same/similar polished essay.
Defense: precise reasoning, catches caveat, reconstructs argument, strong novel-case application.
Profile:
- understanding 91
- reasoning 89
- retrieval 84
- transfer 90
- metacognition 87
- AI evaluation 91
- mastery 88

Make the contrast visually obvious.

## Instructor analytics

Minimum analytics:
- artifact average
- mastery average
- evidence gap
- dimension averages
- top learning gaps
- strongest/weakest concepts

Example insight engine output:

```json
{
  "headline": "Students understand the concept but struggle with transfer.",
  "evidence": "61% of students scored below 70 on the transfer task.",
  "recommendation": "Revisit the concept using two unfamiliar examples before the next assignment."
}
```

## Visual design

Tone:
- serious
- academic
- futuristic but not gimmicky
- trustworthy

Avoid:
- surveillance aesthetic
- “anti-cheat” red warning UI
- police/proctoring imagery

Suggested visual language:
- clean academic dashboard
- subtle cognitive/network motifs
- clear charts
- large numeric mastery score
- evidence snippets behind every score

## Accessibility

Support:
- keyboard navigation
- readable typography
- screen-reader labels
- text alternative to voice
- speech-to-text where available
- configurable timing

Do not use voice hesitation, accent, speech rate, gaze, typing speed, or webcam behavior as proxies for learning.
