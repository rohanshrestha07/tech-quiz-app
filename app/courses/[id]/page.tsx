import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getCourse } from "@/data/courses";
import { CourseDetailClient } from "@/components/CourseDetailClient";

export function generateStaticParams() {
  return [{ id: "python" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const course = getCourse(id);
  if (!course) return { title: "Course Not Found | TechQuizzes" };
  return {
    title: `${course.title} — Course Curriculum & Quizzes | TechQuizzes`,
    description: course.description,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = getCourse(id);
  if (!course) notFound();

  return (
    <main className="flex-1 bg-paper">
      <CourseDetailClient course={course} />
    </main>
  );
}
