export type Dimension = "understanding" | "reasoning" | "retrieval" | "transfer" | "metacognition" | "aiEvaluation";

export type Profile = Record<Dimension, number> & {
  demonstratedMastery: number;
  artifactScore: number;
  confidenceCalibration: number;
  strengths: string[];
  gaps: string[];
};

export type Student = {
  id: "alex" | "morgan";
  name: string;
  initials: string;
  descriptor: string;
  profile: Profile;
  artifact: string;
  evidence: string[];
};

export type Question = {
  phase: "defense" | "retrieval" | "transfer" | "reflection";
  type: string;
  prompt: string;
  concepts: string[];
  difficulty: number;
};

export type Evaluation = {
  score: number;
  dimension: Dimension;
  evidence: string[];
  strengths: string[];
  gaps: string[];
  nextQuestion: string;
};
