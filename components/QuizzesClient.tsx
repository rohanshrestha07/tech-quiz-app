"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X, Sparkles, ArrowRight, Layers, HelpCircle, CheckCircle2, SlidersHorizontal } from "lucide-react";
import { Category, DIFFICULTIES, Difficulty } from "@/lib/types";
import { categoryIcons } from "@/lib/icons";

interface QuizzesClientProps {
  categories: Category[];
  questionBankCounts: Record<string, Record<Difficulty, number>>;
}

export function QuizzesClient({ categories, questionBankCounts }: QuizzesClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | "all">("all");
  const [selectedCategory, setSelectedCategory] = useState<string | "all">("all");

  // Generate list of all individual quizzes (Category x Difficulty)
  const allQuizzes = useMemo(() => {
    const list: Array<{
      id: string;
      category: Category;
      difficulty: typeof DIFFICULTIES[number];
      questionCount: number;
    }> = [];

    categories.forEach((cat) => {
      DIFFICULTIES.forEach((diff) => {
        const count = questionBankCounts[cat.slug]?.[diff.id] ?? 10;
        list.push({
          id: `${cat.slug}-${diff.id}`,
          category: cat,
          difficulty: diff,
          questionCount: count,
        });
      });
    });

    return list;
  }, [categories, questionBankCounts]);

  // Total statistics
  const totalQuizzes = allQuizzes.length;
  const totalQuestions = useMemo(() => {
    return allQuizzes.reduce((sum, q) => sum + q.questionCount, 0);
  }, [allQuizzes]);

  // Filtered quizzes
  const filteredQuizzes = useMemo(() => {
    return allQuizzes.filter((quiz) => {
      // Category filter
      if (selectedCategory !== "all" && quiz.category.slug !== selectedCategory) {
        return false;
      }
      // Difficulty filter
      if (selectedDifficulty !== "all" && quiz.difficulty.id !== selectedDifficulty) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const catName = quiz.category.name.toLowerCase();
        const catTagline = quiz.category.tagline.toLowerCase();
        const catDesc = quiz.category.description.toLowerCase();
        const diffLabel = quiz.difficulty.label.toLowerCase();

        return (
          catName.includes(query) ||
          catTagline.includes(query) ||
          catDesc.includes(query) ||
          diffLabel.includes(query)
        );
      }
      return true;
    });
  }, [allQuizzes, selectedCategory, selectedDifficulty, searchQuery]);

  const difficultyColors: Record<Difficulty, { bg: string; text: string; border: string }> = {
    beginner: { bg: "bg-emerald-500/10", text: "text-emerald-700 dark:text-emerald-400", border: "border-emerald-500/20" },
    intermediate: { bg: "bg-amber-500/10", text: "text-amber-700 dark:text-amber-400", border: "border-amber-500/20" },
    advanced: { bg: "bg-purple-500/10", text: "text-purple-700 dark:text-purple-400", border: "border-purple-500/20" },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header section */}
      <div className="mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 rounded-full bg-violet/10 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-violet">
          <Sparkles size={14} />
          <span>Interactive Quiz Library</span>
        </div>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Explore All Tech Quizzes
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate">
          Search across {categories.length} technology subjects and {totalQuizzes} structured rounds. Choose your topic, select your difficulty level, and start testing your skills.
        </p>

        {/* Quick stats pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
          <div className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3.5 py-2 text-xs font-medium text-ink shadow-sm">
            <Layers size={15} className="text-violet" />
            <span><strong className="font-bold">{categories.length}</strong> Categories</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3.5 py-2 text-xs font-medium text-ink shadow-sm">
            <CheckCircle2 size={15} className="text-sunset" />
            <span><strong className="font-bold">{totalQuizzes}</strong> Available Quizzes</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3.5 py-2 text-xs font-medium text-ink shadow-sm">
            <HelpCircle size={15} className="text-emerald-600" />
            <span><strong className="font-bold">{totalQuestions}</strong> Handcrafted Questions</span>
          </div>
        </div>
      </div>

      {/* Control panel: Search & Filters */}
      <div className="mb-8 space-y-5 rounded-3xl border border-line bg-fog/60 p-5 backdrop-blur-sm sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate">
              <Search size={18} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, keyword, or difficulty (e.g. Docker, React, Beginner)..."
              className="w-full rounded-2xl border border-line bg-paper py-3 pl-11 pr-10 text-sm font-medium text-ink placeholder-slate/60 shadow-sm transition-all focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/20"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate hover:text-ink"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Difficulty Filter Tabs */}
          <div className="flex items-center gap-1.5 rounded-2xl border border-line bg-paper p-1.5 shadow-sm">
            <button
              onClick={() => setSelectedDifficulty("all")}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                selectedDifficulty === "all"
                  ? "bg-violet text-white shadow-sm"
                  : "text-slate hover:text-ink"
              }`}
            >
              All Levels
            </button>
            {DIFFICULTIES.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedDifficulty(d.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold capitalize transition-all ${
                  selectedDifficulty === d.id
                    ? "bg-violet text-white shadow-sm"
                    : "text-slate hover:text-ink"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills horizontal selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none">
          <div className="flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-slate/70 pr-2">
            <SlidersHorizontal size={13} />
            <span>Subject:</span>
          </div>
          <button
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
              selectedCategory === "all"
                ? "bg-ink text-white shadow-sm"
                : "border border-line bg-paper text-slate hover:border-slate/40 hover:text-ink"
            }`}
          >
            All Subjects ({categories.length})
          </button>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-ink text-white shadow-sm"
                    : "border border-line bg-paper text-slate hover:border-slate/40 hover:text-ink"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: cat.accent }}
                />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header / Counter */}
      <div className="mb-6 flex items-center justify-between px-1">
        <p className="font-mono text-xs uppercase tracking-wider text-slate">
          Showing <span className="font-bold text-ink">{filteredQuizzes.length}</span> of {totalQuizzes} Quizzes
        </p>
        {(searchQuery || selectedDifficulty !== "all" || selectedCategory !== "all") && (
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedDifficulty("all");
              setSelectedCategory("all");
            }}
            className="text-xs font-semibold text-violet underline decoration-violet/40 underline-offset-4 hover:decoration-violet"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Quizzes Grid */}
      {filteredQuizzes.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredQuizzes.map((quiz) => {
            const Icon = categoryIcons[quiz.category.slug];
            const diffStyle = difficultyColors[quiz.difficulty.id];

            return (
              <Link
                key={quiz.id}
                href={`/${quiz.category.slug}/${quiz.difficulty.id}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:border-violet/40 hover:shadow-[0_16px_36px_-14px_rgba(124,92,252,0.25)]"
              >
                {/* Top bar with Icon & Difficulty Badge */}
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform group-hover:-rotate-6"
                      style={{
                        backgroundColor: `${quiz.category.accent}1f`,
                        color: quiz.category.accent,
                      }}
                    >
                      {Icon ? <Icon size={24} strokeWidth={2.25} /> : <Sparkles size={24} />}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${diffStyle.bg} ${diffStyle.text} ${diffStyle.border}`}
                    >
                      {quiz.difficulty.label}
                    </span>
                  </div>

                  {/* Title and Category info */}
                  <div className="mt-5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate/70">
                      {quiz.category.name}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-ink transition-colors group-hover:text-violet">
                      {quiz.category.name} {quiz.difficulty.label}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate line-clamp-2">
                      {quiz.difficulty.blurb} — {quiz.category.tagline}
                    </p>
                  </div>
                </div>

                {/* Footer bar with question count and CTA */}
                <div className="mt-6 border-t border-line/60 pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-slate/70 font-medium">
                      {quiz.questionCount} Questions
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-violet transition-transform group-hover:translate-x-1">
                      Start Round <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="my-12 rounded-3xl border border-dashed border-line bg-fog/40 p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mist text-violet">
            <Search size={28} />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-ink">No quizzes match your criteria</h3>
          <p className="mt-2 text-sm text-slate">
            Try adjusting your search terms or clearing difficulty and subject filters.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedDifficulty("all");
              setSelectedCategory("all");
            }}
            className="mt-6 rounded-full bg-violet px-6 py-2.5 text-xs font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
