import Link from "next/link";
import { Code2, Terminal, Trophy } from "lucide-react";

export function SiteNav() {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet text-white shadow-sm shadow-violet/30 transition-transform group-hover:-rotate-6">
            <Trophy size={16} strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            TechQuizzes
          </span>
        </Link>
        <nav className="flex items-center gap-6 font-mono text-[13px] uppercase tracking-wide text-slate">
          <Link href="/" className="transition-colors hover:text-violet">
            Home
          </Link>
          <Link href="/#categories" className="transition-colors hover:text-violet">
            Categories
          </Link>
          <Link href="/quizzes" className="transition-colors hover:text-violet">
            Quizzes
          </Link>
          <Link href="/courses" className="transition-colors hover:text-violet">
            Courses
          </Link>
        </nav>
      </div>
    </header>
  );
}
