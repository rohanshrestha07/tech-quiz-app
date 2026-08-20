import { Metadata } from "next";
import { categories } from "@/data/categories";
import { getQuestionBank } from "@/data/questions";
import { QuizzesClient } from "@/components/QuizzesClient";
import { DIFFICULTIES, Difficulty } from "@/lib/types";

export const metadata: Metadata = {
  title: "All Tech Quizzes — Practice & Test Your Skills | TechQuizzes",
  description:
    "Explore our complete directory of IT and software development quizzes across 12 subjects including DevOps, Databases, React, TypeScript, Python, and Cybersecurity.",
};

export default function QuizzesPage() {
  // Pre-calculate question bank counts for each category and difficulty
  const questionBankCounts: Record<string, Record<Difficulty, number>> = {};

  categories.forEach((cat) => {
    const bank = getQuestionBank(cat.slug);
    questionBankCounts[cat.slug] = {
      beginner: bank?.beginner.length ?? 0,
      intermediate: bank?.intermediate.length ?? 0,
      advanced: bank?.advanced.length ?? 0,
    };
  });

  return (
    <main className="flex-1 bg-paper">
      <QuizzesClient categories={categories} questionBankCounts={questionBankCounts} />
    </main>
  );
}
