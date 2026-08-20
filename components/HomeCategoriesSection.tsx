"use client";

import { useState, useMemo } from "react";
import { Category } from "@/lib/types";
import { CategoryCard } from "@/components/CategoryCard";
import { SlidersHorizontal } from "lucide-react";

interface HomeCategoriesSectionProps {
  categories: Category[];
}

type DomainFilter = "all" | "frontend-lang" | "systems-cloud" | "data-security";

const DOMAINS: Record<DomainFilter, { id: DomainFilter; label: string; slugs: string[] }> = {
  all: { id: "all", label: "All Subjects", slugs: [] },
  "frontend-lang": {
    id: "frontend-lang",
    label: "Languages & Web",
    slugs: ["javascript", "python", "react", "typescript"],
  },
  "systems-cloud": {
    id: "systems-cloud",
    label: "DevOps, Cloud & Systems",
    slugs: ["devops", "cloud", "linux", "networking"],
  },
  "data-security": {
    id: "data-security",
    label: "Databases, Security & AI",
    slugs: ["database", "cybersecurity", "ai-ml", "go"],
  },
};

export function HomeCategoriesSection({ categories }: HomeCategoriesSectionProps) {
  const [selectedDomain, setSelectedDomain] = useState<DomainFilter>("all");

  const filteredCategories = useMemo(() => {
    if (selectedDomain === "all") return categories;
    const targetSlugs = DOMAINS[selectedDomain].slugs;
    return categories.filter((cat) => targetSlugs.includes(cat.slug));
  }, [categories, selectedDomain]);

  return (
    <section id="categories" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet">
            Browse Knowledge Domains
          </span>
          <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
            Featured Quiz Categories
          </h2>
          <p className="mt-2 text-sm text-slate">
            Select a topic to test yourself across Beginner, Intermediate, and Advanced difficulty levels.
          </p>
        </div>

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-paper p-1.5 shadow-sm">
          <button
            onClick={() => setSelectedDomain("all")}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              selectedDomain === "all"
                ? "bg-violet text-white shadow-sm"
                : "text-slate hover:text-ink"
            }`}
          >
            All ({categories.length})
          </button>
          <button
            onClick={() => setSelectedDomain("frontend-lang")}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              selectedDomain === "frontend-lang"
                ? "bg-violet text-white shadow-sm"
                : "text-slate hover:text-ink"
            }`}
          >
            Languages & Web
          </button>
          <button
            onClick={() => setSelectedDomain("systems-cloud")}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              selectedDomain === "systems-cloud"
                ? "bg-violet text-white shadow-sm"
                : "text-slate hover:text-ink"
            }`}
          >
            DevOps & Cloud
          </button>
          <button
            onClick={() => setSelectedDomain("data-security")}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              selectedDomain === "data-security"
                ? "bg-violet text-white shadow-sm"
                : "text-slate hover:text-ink"
            }`}
          >
            DB, Security & AI
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCategories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href="/quizzes"
          className="inline-flex items-center gap-2 rounded-full border border-violet/30 bg-mist/50 px-6 py-3 text-sm font-semibold text-violet transition-all hover:bg-violet hover:text-white shadow-sm"
        >
          <span>Explore All {categories.length * 3} Quiz Rounds in Grid View</span>
          <span>→</span>
        </a>
      </div>
    </section>
  );
}
