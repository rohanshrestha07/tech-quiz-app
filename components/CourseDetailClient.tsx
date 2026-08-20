import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { CourseDetail } from "@/data/courses/courses";
import { CourseAccordion } from "@/components/CourseAccordion";

export function CourseDetailClient({ course }: { course: CourseDetail }) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      {/* Back Link */}
      <Link
        href="/courses"
        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-slate transition-colors hover:text-violet"
      >
        <ArrowLeft size={14} /> Back to Courses
      </Link>

      {/* Hero Header */}
      <div className="mt-6 rounded-3xl border border-line bg-gradient-to-br from-fog via-paper to-mist/40 p-8 shadow-sm sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-white"
            style={{ backgroundColor: course.accent }}
          >
            <Sparkles size={12} />
            {course.badgeText}
          </span>
          <span className="font-mono text-xs text-slate">
            {course.level} · {course.estimatedHours}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold text-ink sm:text-5xl">
          {course.title}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate sm:text-lg">
          {course.description}
        </p>

        {/* Course Highlights Bar */}
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line/60 pt-6 sm:grid-cols-4">
          <div>
            <span className="font-mono text-xs text-slate/70">Modules</span>
            <p className="font-display text-xl font-bold text-ink">
              {course.modules.length} Modules
            </p>
          </div>
          <div>
            <span className="font-mono text-xs text-slate/70">Subtopics</span>
            <p className="font-display text-xl font-bold text-ink">
              {course.totalSubtopics} Topics
            </p>
          </div>
          <div>
            <span className="font-mono text-xs text-slate/70">Quiz Questions</span>
            <p className="font-display text-xl font-bold text-ink">
              {course.totalQuestions} Questions
            </p>
          </div>
          <div>
            <span className="font-mono text-xs text-slate/70">Format</span>
            <p className="font-display text-xl font-bold text-ink">
              Self-Paced
            </p>
          </div>
        </div>
      </div>

      {/* Curriculum Table of Contents Section */}
      <div className="mt-14">
        <div className="mb-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet">
            Course Curriculum
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
            Table of Contents
          </h2>
          <p className="mt-1 text-sm text-slate">
            Click any module below to expand its subtopic lessons, code examples, and 15-question topic quiz.
          </p>
        </div>

        <CourseAccordion modules={course.modules} courseSlug={course.slug} />
      </div>
    </div>
  );
}
