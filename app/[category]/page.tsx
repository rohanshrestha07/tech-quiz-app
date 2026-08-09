import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { categories, getCategory } from "@/data/categories";
import { getQuestionBank } from "@/data/questions";
import { categoryIcons } from "@/lib/icons";
import { DIFFICULTIES } from "@/lib/types";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  const bank = getQuestionBank(slug);
  if (!category || !bank) notFound();

  const Icon = categoryIcons[category.slug];

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-3xl px-6 py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-slate transition-colors hover:text-violet"
        >
          <ArrowLeft size={14} /> all subjects
        </Link>

        <div className="mt-6 flex items-center gap-4">
          <span
            className="flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{ backgroundColor: `${category.accent}1a`, color: category.accent }}
          >
            {Icon ? <Icon size={26} strokeWidth={2} /> : null}
          </span>
          <div>
            <h1 className="font-display text-3xl font-bold text-ink">{category.name}</h1>
            <p className="mt-1 text-sm text-slate">{category.description}</p>
          </div>
        </div>

        <p className="mt-10 font-mono text-xs uppercase tracking-wide text-slate">
          choose a level
        </p>
        <div className="mt-4 flex flex-col gap-3">
          {DIFFICULTIES.map((d, i) => {
            const count = bank[d.id]?.length ?? 0;
            return (
              <Link
                key={d.id}
                href={`/${category.slug}/${d.id}`}
                className="group flex items-center justify-between rounded-2xl border border-line px-5 py-4 transition-all hover:border-violet/40 hover:bg-mist/40"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-slate/60">0{i + 1}</span>
                  <div>
                    <p className="font-display text-base font-bold text-ink">{d.label}</p>
                    <p className="text-sm text-slate">{d.blurb}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden font-mono text-xs text-slate/70 sm:inline">
                    {count} questions
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-slate/40 transition-all group-hover:translate-x-1 group-hover:text-violet"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
