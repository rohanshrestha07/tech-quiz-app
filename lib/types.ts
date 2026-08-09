export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Question {
  id: string;
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type QuestionBank = Record<Difficulty, Question[]>;

export interface Category {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accent: string;
}

export const DIFFICULTIES: { id: Difficulty; label: string; blurb: string }[] = [
  {
    id: "beginner",
    label: "Beginner",
    blurb: "Core definitions and everyday concepts.",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    blurb: "Practical scenarios you'd hit on the job.",
  },
  {
    id: "advanced",
    label: "Advanced",
    blurb: "Edge cases, internals, and trade-offs.",
  },
];
