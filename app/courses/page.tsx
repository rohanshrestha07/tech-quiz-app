import { Metadata } from "next";
import { COURSE_CATALOG } from "@/data/courses";
import { CourseCard } from "@/components/CourseCard";
import { BookOpen, Sparkles, Layers, CheckCircle2, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Structured Tech Courses & Curriculums | TechQuizzes",
  description:
    "Explore topic-by-topic developer courses complete with subtopic explanations, code examples, and 15-question module quizzes.",
};

export default function CoursesPage() {
  return (
    <main className="flex-1 bg-paper">
      {/* Hero Header */}
      <section className="border-b border-line bg-gradient-to-b from-fog to-paper py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-violet/10 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-violet">
            <Sparkles size={14} />
            <span>Structured Learning Curriculums</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Developer Knowledge Courses
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
            Structured curriculums broken down into topic modules, detailed subtopic lessons, working code examples, and 15-question topic quizzes.
          </p>

          {/* Quick Metrics */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <div className="flex items-center gap-2 rounded-2xl border border-line bg-paper px-4 py-2.5 text-xs font-medium text-ink shadow-sm">
              <BookOpen size={16} className="text-violet" />
              <span><strong className="font-bold">1 Active</strong> Masterclass</span>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-line bg-paper px-4 py-2.5 text-xs font-medium text-ink shadow-sm">
              <Layers size={16} className="text-sunset" />
              <span><strong className="font-bold">6 Modules</strong> & 57 Subtopics</span>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-line bg-paper px-4 py-2.5 text-xs font-medium text-ink shadow-sm">
              <CheckCircle2 size={16} className="text-emerald-600" />
              <span><strong className="font-bold">90</strong> Topic Quiz Questions</span>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Catalog Grid */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-ink">
            Available Courses
          </h2>
          <p className="mt-1 text-sm text-slate">
            Select a course to view its complete Table of Contents, subtopic explanations, and module quizzes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {COURSE_CATALOG.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </main>
  );
}
