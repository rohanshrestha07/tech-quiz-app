import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Category } from "@/lib/types";
import { categoryIcons } from "@/lib/icons";

export function CategoryCard({ category }: { category: Category }) {
  const Icon = categoryIcons[category.slug];

  return (
    <Link
      href={`/${category.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:border-violet/30 hover:shadow-[0_14px_34px_-14px_rgba(124,92,252,0.35)]"
    >
      <div className="flex items-start justify-between">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform group-hover:-rotate-6"
          style={{ backgroundColor: `${category.accent}1f`, color: category.accent }}
        >
          {Icon ? <Icon size={24} strokeWidth={2.25} /> : null}
        </span>
        <ArrowUpRight
          size={18}
          className="text-slate/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet"
        />
      </div>

      <div className="mt-6">
        <h3 className="font-display text-lg font-bold text-ink">{category.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate">{category.tagline}</p>
      </div>

      <div className="mt-5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate/70">
        <span>3 levels</span>
        <span className="text-line">·</span>
        <span>10 questions each</span>
      </div>
    </Link>
  );
}
