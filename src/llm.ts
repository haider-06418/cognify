/**
 * Server-side provider boundary for a production Cognify deployment.
 *
 * The browser prototype deliberately uses the deterministic evaluator in
 * `assessment.ts`. An API route can implement this contract with any LLM
 * vendor, keep credentials on the server, validate structured JSON, and fall
 * back to the local plan when a provider is unavailable.
 */
import type { Evaluation, Question } from "./types";

export type AssessmentContext = {
  assignment: string;
  objectives: string[];
  artifact: string;
};

export interface AssessmentProvider {
  generateQuestionPlan(context: AssessmentContext): Promise<Question[]>;
  evaluateResponse(input: {
    context: AssessmentContext;
    question: Question;
    response: string;
  }): Promise<Evaluation>;
}

export const assessmentApiContract = "/api/assessment";
