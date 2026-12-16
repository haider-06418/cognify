import type { Dimension, Question, Student } from "./types";

export const dimensions: { key: Dimension; label: string; weight: string }[] = [
  { key: "understanding", label: "Understanding", weight: "20%" },
  { key: "reasoning", label: "Reasoning", weight: "20%" },
  { key: "retrieval", label: "Retrieval", weight: "20%" },
  { key: "transfer", label: "Transfer", weight: "20%" },
  { key: "metacognition", label: "Metacognition", weight: "10%" },
  { key: "aiEvaluation", label: "AI Evaluation", weight: "10%" },
];

export const assignment = {
  id: "polarization",
  title: "Social Media Algorithms & Political Polarization",
  course: "MEDIA 204 · Digital Public Life",
  prompt: "Analyze how social-media recommendation algorithms can influence political polarization. Build a causal argument, evaluate its evidence and assumptions, and propose one design or policy response.",
  objectives: [
    "Explain causal mechanisms linking recommendation systems to polarization.",
    "Evaluate evidence, assumptions, and limits of a causal claim.",
    "Apply the concept to a novel media context.",
  ],
};

const sharedArtifact = `Recommendation algorithms can amplify political polarization when engagement-optimizing systems repeatedly surface emotionally resonant, identity-confirming content. This feedback loop narrows exposure to cross-cutting views and can make political disagreement appear more extreme than it is. However, algorithms are not the sole cause: existing social networks, offline political institutions, and user choice also shape the outcome. A responsible response pairs transparent ranking criteria with friction for low-quality viral content and independent auditing.`;

export const students: Student[] = [
  {
    id: "alex",
    name: "Alex Rivera",
    initials: "AR",
    descriptor: "Polished artifact · emerging follow-through",
    artifact: sharedArtifact,
    profile: {
      understanding: 48, reasoning: 43, retrieval: 38, transfer: 31, metacognition: 55, aiEvaluation: 42,
      demonstratedMastery: 42, artifactScore: 95, confidenceCalibration: 46,
      strengths: ["Names engagement optimization as a relevant mechanism.", "Identifies that algorithms are not the only influence."],
      gaps: ["Reconstruct the causal chain without the essay.", "Practice applying the framework when media conditions change."],
    },
    evidence: [
      "Could name engagement, but did not explain how ranking creates a feedback loop.",
      "Recalled one of three central claims without access to the artifact.",
      "Treated correlation between viewing patterns and polarization as causal in the transfer case.",
    ],
  },
  {
    id: "morgan",
    name: "Morgan Chen",
    initials: "MC",
    descriptor: "Polished artifact · strong demonstrated mastery",
    artifact: sharedArtifact,
    profile: {
      understanding: 91, reasoning: 89, retrieval: 84, transfer: 90, metacognition: 87, aiEvaluation: 91,
      demonstratedMastery: 89, artifactScore: 95, confidenceCalibration: 86,
      strengths: ["Explains the causal feedback loop with appropriate caveats.", "Transfers the framework while revising assumptions for local context."],
      gaps: ["Continue testing competing explanations with stronger causal evidence."],
    },
    evidence: [
      "Explained the engagement → exposure → perceived-norm feedback loop precisely.",
      "Reconstructed all central claims and their limitations from memory.",
      "Changed the causal prediction when the transfer scenario altered social-network structure.",
    ],
  },
];

export const demoAnswers: Record<Student["id"], string[]> = {
  alex: [
    "The algorithm shows people things they like, and that makes them more polarized.",
    "I assumed people see a lot of political content. I'm not sure what evidence would change that.",
    "I think the algorithm is probably the main reason people choose that content.",
    "Algorithms increase engagement and polarization. I can't recall the other arguments clearly.",
    "People see more of the same content, so they keep looking at it.",
    "People in private groups share similar views, so the algorithm must be causing polarization there too.",
    "I realized that there might be other causes, but I need to understand them better.",
    "AI helped write the essay. I checked some of its claims, but I should verify more sources.",
  ],
  morgan: [
    "Engagement ranking favors content likely to provoke a response. Repeated exposure can reinforce a user's views and make extreme positions seem more common, creating a feedback loop. That mechanism is plausible, but it does not establish causation on its own.",
    "The vulnerable assumption is that exposure changes attitudes rather than simply reflecting prior beliefs. A randomized change to ranking, compared with a control group, could challenge my claim.",
    "I would compare similar users assigned different ranking systems and measure changes over time. Prior beliefs and social networks are confounders, so observational correlations alone are insufficient.",
    "First, engagement ranking can amplify emotionally resonant content. Second, repeated exposure can change perceived norms. Third, transparent ranking and audits may reduce harm. A limitation is that user choice and offline institutions also affect polarization.",
    "A feedback loop occurs when engagement influences ranking, ranking changes exposure, and that exposure creates more engagement. Over time a user may see increasingly similar content, though their own choices matter too.",
    "The social reinforcement mechanism may still hold in private groups, but the public-feed ranking claim needs revision. Group membership and interpersonal sharing could drive exposure without recommendation ranking. I would compare similar groups with and without algorithmic suggestions before claiming a causal effect.",
    "I initially thought ranking alone explained polarization. Reviewing evidence changed my view: existing beliefs and social ties also shape exposure, and I remain uncertain about the size of the algorithmic effect.",
    "AI helped me organize alternatives, but I checked its citations against original sources and rejected a causal claim supported only by correlation. Next I would compare experimental evidence.",
  ],
};

export const questionPlan: Question[] = [
  { phase: "defense", type: "justify_claim", prompt: "Your essay argues that engagement optimization can amplify polarization. Walk me through the causal chain—what happens between a ranking objective and a change in political attitudes?", concepts: ["causal mechanism", "feedback loop"], difficulty: 2 },
  { phase: "defense", type: "challenge_assumption", prompt: "Which assumption in your argument is most vulnerable, and what evidence would make you revise it?", concepts: ["assumptions", "evidence"], difficulty: 3 },
  { phase: "defense", type: "compare_alternatives", prompt: "How would you distinguish an algorithmic effect from the possibility that users simply choose confirming content?", concepts: ["confounding", "alternative explanations"], difficulty: 3 },
  { phase: "retrieval", type: "reconstruct", prompt: "Without looking at your artifact, reconstruct your three strongest arguments and one important limitation.", concepts: ["retrieval", "argument structure"], difficulty: 2 },
  { phase: "retrieval", type: "define", prompt: "Define a feedback loop in this context and give one consequence it could have for a user over time.", concepts: ["feedback loop", "mechanism"], difficulty: 2 },
  { phase: "transfer", type: "novel_context", prompt: "Imagine a country where most political content is shared in private, close-knit messaging groups rather than public feeds. Which part of your argument still holds, and which part needs revision? Why?", concepts: ["transfer", "contextual assumptions"], difficulty: 3 },
  { phase: "reflection", type: "belief_change", prompt: "What part of your thinking changed while completing this assignment? Describe the evidence or experience that caused the change.", concepts: ["metacognition", "revision"], difficulty: 1 },
  { phase: "reflection", type: "ai_evaluation", prompt: "Where did an AI or external tool help, and where did you need to verify, reject, or improve its output?", concepts: ["AI evaluation", "verification"], difficulty: 1 },
];
