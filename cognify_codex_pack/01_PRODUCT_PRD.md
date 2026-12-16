# Cognify Product PRD

## 1. Problem

Traditional academic assessment often treats an artifact as a proxy for student capability:

- essay → writing/reasoning ability
- code → programming ability
- worked solution → mathematical understanding
- presentation → conceptual understanding

Generative AI weakens this proxy because students can use AI to generate polished artifacts. The problem is not simply “cheating”; it is **measurement validity**: the artifact may no longer provide enough evidence of the student's underlying learning.

UNESCO has explicitly described generative AI as disrupting traditional assessment and argued for greater emphasis on higher-order thinking, creativity, ethical reasoning, and authentic demonstrations of human learning. It also notes that AI-detection approaches face fundamental limitations and that assessment needs redesign rather than a simple detector arms race.

## 2. Product insight

Cognify does not ask:
> “Did AI write this?”

It asks:
> “Can the student explain, retrieve, critique, reconstruct, and transfer what they submitted?”

The assignment artifact remains useful, but Cognify adds strategically designed cognitive probes around it.

## 3. Target customer

Initial customer:
- higher-education professor/instructor
- teaching & learning center
- course/program team

Initial student user:
- university student completing AI-permitted coursework

## 4. Value proposition

### For instructors
“Get evidence of learning when AI can produce the artifact.”

Cognify helps instructors see:
- what students understand
- where misconceptions exist
- where transfer is weak
- whether students can explain their reasoning
- which concepts need reteaching

### For students
“Use AI without outsourcing your learning.”

Cognify helps students:
- discover learning gaps
- practice retrieval
- explain their own reasoning
- challenge AI outputs
- build durable mastery

## 5. Core user flow

### Instructor
1. Create assignment.
2. Enter prompt/rubric/learning objectives.
3. Choose allowed AI policy: allowed, allowed-with-disclosure, or restricted.
4. Publish.
5. Review student submissions and Cognitive Fingerprints.
6. See class-level learning gaps.

### Student
1. Read assignment.
2. Optional baseline/cold-start response before AI use.
3. Complete normal assignment with permitted tools.
4. Submit final artifact.
5. Complete 3–5 minute Socratic Defense.
6. Complete retrieval prompts without seeing the artifact.
7. Complete transfer prompt(s) in a novel context.
8. Complete short metacognitive reflection.
9. Receive learning profile + targeted next-step practice.

## 6. Cognify Loop™

### Stage A — Create
Student produces the normal course artifact.

### Stage B — Defend
AI generates personalized questions grounded in the student's artifact and learning objectives.

Question types:
- explain a claim
- justify a choice
- identify evidence
- reconcile contradiction
- challenge an assumption
- compare alternatives
- identify uncertainty

### Stage C — Retrieve
Student closes/loses access to the artifact and reconstructs key concepts from memory.

### Stage D — Transfer
AI changes the context, assumptions, examples, or constraints. Student applies the underlying concept to a novel case.

### Stage E — Reflect
Student reports:
- prior belief
- changed belief
- confidence
- uncertainty
- where AI helped
- where AI was wrong or incomplete
- what they would learn next

### Stage F — Remember
Optional delayed retrieval later in the week/course to measure retention.

## 7. Cognitive Fingerprint™ dimensions

Recommended MVP dimensions:

1. **Conceptual Understanding** — Can the student explain the underlying concept accurately?
2. **Reasoning** — Can the student justify choices and connect claims to evidence?
3. **Retrieval** — Can the student reconstruct key knowledge without the artifact?
4. **Transfer** — Can the student apply the knowledge in a novel context?
5. **Metacognition** — Can the student accurately identify confidence, uncertainty, mistakes, and learning needs?
6. **AI Evaluation** — Can the student critique, verify, accept/reject, or improve AI-assisted outputs?

Avoid claiming that these are measures of intelligence, personality, mental health, or “subconscious ability.” They are task-specific educational signals.

## 8. Aggregate score

MVP can use a transparent weighted score:

`demonstrated_mastery = 0.20*understanding + 0.20*reasoning + 0.20*retrieval + 0.20*transfer + 0.10*metacognition + 0.10*ai_evaluation`

All component scores are 0–100.

Important: keep the formula visible/configurable and describe it as a prototype scoring heuristic, not a validated psychometric instrument.

## 9. Example: essay

Assignment:
“Analyze the impact of social media recommendation algorithms on political polarization.”

Defense:
- “What is the strongest causal claim in your argument?”
- “What evidence led you to that claim?”
- “Which assumption is most vulnerable?”
- “Your conclusion says X, while paragraph 3 seems to imply Y. Reconcile them.”
- “What would change your mind?”

Retrieval:
- “Without viewing your essay, reconstruct your three strongest arguments.”

Transfer:
- “Now assume the recommendation system is used in a country with radically different media consumption patterns. Which part of your argument still holds and which part needs revision?”

Reflection:
- “Which part of your original thinking changed during this assignment?”
- “Where did you trust AI too much?”

## 10. Example: coding

Artifact:
Student submits a Python/JavaScript project.

Defense:
- explain architecture
- justify data structure
- explain a function
- identify trade-off

Challenge:
- introduce a new edge case
- ask student to predict failure
- ask student to patch a bug

Retrieval:
- “Without looking at the repository, describe the control flow of the core function.”

Transfer:
- “Now the input can be 100x larger. What changes would you make and why?”

This is especially strong for hackathon demonstration because code can be AI-generated, but debugging, explanation, complexity reasoning, and novel modification expose genuine understanding.

## 11. Instructor dashboard

Top panel:
- students
- artifact average
- demonstrated mastery average
- completion rate

Learning profile:
- Understanding
- Reasoning
- Retrieval
- Transfer
- Metacognition
- AI Evaluation

Insights:
> “Students performed well on the submitted artifact but struggled to transfer the concept to unfamiliar cases.”

> “31% of students could not independently reconstruct the central argument.”

> “Most common misconception: students treat correlation as evidence of causation.”

Do not expose a “cheated / did not cheat” label.

## 12. Student dashboard

Headline:
**Your work was strong. Your biggest learning opportunity is transfer.**

Show:
- Cognitive Fingerprint radar/bar chart
- strengths
- learning gaps
- confidence vs demonstrated performance
- next practice recommendation

Example:
> You explained the topic confidently but your performance dropped when the context changed. Practice applying the concept to two unfamiliar scenarios.

## 13. UX principles

- Assessment should feel like a conversation, not an interrogation.
- Keep the MVP defense under ~5 minutes.
- Questions should be specific to the student's work.
- Avoid “gotcha” questions.
- Never infer cheating from hesitation, accent, grammar, typing speed, webcam behavior, or personality.
- Accommodations must be possible: text response, speech-to-text, extra time, accessibility controls.
- Students should know what dimensions are being assessed.
- AI use should be configurable by instructor.
