import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Layers, Sparkles } from "lucide-react";
import { CourseCatalogItem } from "@/data/courses/courses";
import { categoryIcons } from "@/lib/icons";

export function CourseCard({ course }: { course: CourseCatalogItem }) {
  const Icon = categoryIcons[course.slug] || BookOpen;

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:border-violet/40 hover:shadow-[0_16px_36px_-14px_rgba(124,92,252,0.25)] sm:p-7">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between">
          <span
            className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform group-hover:-rotate-6"
            style={{
              backgroundColor: `${course.accent}1f`,
              color: course.accent,
            }}
          >
            <Icon size={28} strokeWidth={2.25} />
          </span>

          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
              course.isAvailable
                ? "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20"
                : "bg-slate/10 text-slate border border-slate/20"
            }`}
          >
            {course.isAvailable && <Sparkles size={12} className="text-emerald-600" />}
            {course.badgeText}
          </span>
        </div>

        {/* Info */}
        <div className="mt-6">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate/70">
            {course.level} · {course.estimatedHours}
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-ink transition-colors group-hover:text-violet">
            {course.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate line-clamp-2">
            {course.description}
          </p>
        </div>
      </div>

      {/* Footer & Meta */}
      <div className="mt-8 border-t border-line/60 pt-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs font-medium text-slate">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Layers size={14} className="text-violet" />
              {course.modulesCount} Modules
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Clock size={14} className="text-sunset" />
              {course.estimatedHours}
            </span>
          </div>

          {course.isAvailable ? (
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-violet px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-violet-deep hover:shadow-md"
            >
              <span>Explore Course</span>
              <ArrowRight size={14} />
            </Link>
          ) : (
            <span className="text-xs font-semibold text-slate/60">
              Coming Soon
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
