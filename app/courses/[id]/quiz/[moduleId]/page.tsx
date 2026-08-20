import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getCourse } from "@/data/courses";
import { QuizRunner } from "@/components/QuizRunner";

export function generateStaticParams() {
  return [
    { id: "python", moduleId: "fundamentals" },
    { id: "python", moduleId: "control-flow" },
    { id: "python", moduleId: "data-structures" },
    { id: "python", moduleId: "functions" },
    { id: "python", moduleId: "oop" },
    { id: "python", moduleId: "exceptions" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string; moduleId: string }>;
}): Promise<Metadata> {
  const { id, moduleId } = await params;
  const course = getCourse(id);
  const mod = course?.modules.find((m) => m.id === moduleId);

  if (!course || !mod) {
    return { title: "Topic Quiz | TechQuizzes" };
  }

  return {
    title: `${mod.title} Quiz — ${course.title} | TechQuizzes`,
    description: `Test your knowledge on ${mod.title} with 15 handcrafted topic questions.`,
  };
}

export default async function TopicQuizPage({
  params,
}: {
  params: Promise<{ id: string; moduleId: string }>;
}) {
  const { id, moduleId } = await params;
  const course = getCourse(id);
  if (!course) notFound();

  const mod = course.modules.find((m) => m.id === moduleId);
  if (!mod) notFound();

  return (
    <main className="flex-1 bg-paper">
      <QuizRunner
        questions={mod.questions}
        categorySlug={`courses/${course.slug}`}
        categoryName={course.title}
        difficultyLabel={mod.title}
      />
    </main>
  );
}
