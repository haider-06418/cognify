import type { Evaluation, Dimension } from "./types";

const keywordMap: Record<Dimension, string[]> = {
  understanding: ["feedback", "ranking", "engagement", "exposure", "mechanism"],
  reasoning: ["because", "evidence", "causal", "assumption", "confound"],
  retrieval: ["first", "second", "third", "limitation", "remember"],
  transfer: ["context", "still", "revision", "private", "groups"],
  metacognition: ["changed", "uncertain", "realized", "mistake", "learn"],
  aiEvaluation: ["verified", "checked", "AI", "source", "incorrect"],
};

export function evaluateResponse(text: string, dimension: Dimension): Evaluation {
  const normalized = text.toLowerCase();
  const matched = keywordMap[dimension].filter((keyword) => normalized.includes(keyword));
  const depth = Math.min(20, Math.floor(text.trim().length / 18));
  const score = Math.min(96, Math.max(32, 35 + matched.length * 10 + depth));
  const good = matched.length >= 2;
  return {
    score,
    dimension,
    evidence: good
      ? [`Uses observable concepts: ${matched.slice(0, 3).join(", ")}.`, "Provides a connected explanation rather than a single assertion."]
      : ["Names a relevant idea but the reasoning is still thin.", "More concrete evidence or an explicit causal link would strengthen this response."],
    strengths: good ? ["Grounds the response in the assignment's core concepts."] : ["Engages directly with the prompt."],
    gaps: good ? ["Test the explanation against an alternative cause."] : ["Add a concrete example and explain why it supports the claim."],
    nextQuestion: good
      ? "Good start. Let's pressure-test one assumption in your reasoning."
      : "Let's make the mechanism concrete with a specific example.",
  };
}

export function mastery(profile: Record<Dimension, number>) {
  return Math.round(profile.understanding * .2 + profile.reasoning * .2 + profile.retrieval * .2 + profile.transfer * .2 + profile.metacognition * .1 + profile.aiEvaluation * .1);
}
