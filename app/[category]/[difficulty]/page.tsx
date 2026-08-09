import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { getQuestionBank } from "@/data/questions";
import { DIFFICULTIES, Difficulty } from "@/lib/types";
import { QuizRunner } from "@/components/QuizRunner";

export function generateStaticParams() {
  return categories.flatMap((c) =>
    DIFFICULTIES.map((d) => ({ category: c.slug, difficulty: d.id }))
  );
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ category: string; difficulty: string }>;
}) {
  const { category: slug, difficulty } = await params;
  const category = getCategory(slug);
  const bank = getQuestionBank(slug);
  const difficultyMeta = DIFFICULTIES.find((d) => d.id === difficulty);

  if (!category || !bank || !difficultyMeta) notFound();

  const questions = bank[difficulty as Difficulty];
  if (!questions || questions.length === 0) notFound();

  return (
    <main className="flex-1">
      <QuizRunner
        questions={questions}
        categorySlug={category.slug}
        categoryName={category.name}
        difficultyLabel={difficultyMeta.label}
      />
    </main>
  );
}
