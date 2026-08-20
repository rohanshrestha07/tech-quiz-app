import { categories } from "@/data/categories";
import { HeroIllustration } from "@/components/HeroIllustration";
import { SampleQuestionPreview } from "@/components/SampleQuestionPreview";
import { HomeCategoriesSection } from "@/components/HomeCategoriesSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  Code2,
  Zap,
  ShieldCheck,
  Trophy,
  Sparkles,
  ArrowRight,
  Layers,
  HelpCircle,
  CheckCircle,
  Terminal,
} from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 bg-paper">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#8B6BFF] via-[#7C5CFC] to-[#6947E0] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 sm:py-32 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-white/90 backdrop-blur-md">
              <Sparkles size={14} className="text-amber-300" />
              <span>No sign-up · Instant play · 100% free</span>
            </div>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Quiz yourself, level up, brag a little.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
              12 specialized tech categories, 3 difficulty levels, and 360+ handcrafted questions with code snippets & instant explanations.
            </p>

            {/* Quick launch tags */}
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-mono text-white/90">
              <span className="text-white/60">Quick jump:</span>
              <a
                href="/javascript"
                className="rounded-lg bg-white/10 px-2.5 py-1 transition-all hover:bg-white/25"
              >
                #javascript
              </a>
              <a
                href="/python"
                className="rounded-lg bg-white/10 px-2.5 py-1 transition-all hover:bg-white/25"
              >
                #python
              </a>
              <a
                href="/devops"
                className="rounded-lg bg-white/10 px-2.5 py-1 transition-all hover:bg-white/25"
              >
                #devops
              </a>
              <a
                href="/react"
                className="rounded-lg bg-white/10 px-2.5 py-1 transition-all hover:bg-white/25"
              >
                #react
              </a>
              <a
                href="/database"
                className="rounded-lg bg-white/10 px-2.5 py-1 transition-all hover:bg-white/25"
              >
                #sql
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-full bg-sunset px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sunset/30 transition-transform hover:-translate-y-0.5 hover:bg-sunset-deep"
              >
                <span>Play Now</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="/quizzes"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                <span>Browse Grid View</span>
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* 2. Platform Metrics & Ticker */}
      <section className="border-b border-line bg-fog/80 py-8">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <span className="font-display text-3xl font-black tracking-tight text-violet sm:text-4xl">
                12
              </span>
              <span className="mt-1 font-mono text-xs uppercase tracking-wider text-slate">
                Tech Categories
              </span>
            </div>

            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <span className="font-display text-3xl font-black tracking-tight text-sunset sm:text-4xl">
                36
              </span>
              <span className="mt-1 font-mono text-xs uppercase tracking-wider text-slate">
                Difficulty Rounds
              </span>
            </div>

            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <span className="font-display text-3xl font-black tracking-tight text-emerald-600 sm:text-4xl">
                360+
              </span>
              <span className="mt-1 font-mono text-xs uppercase tracking-wider text-slate">
                Handcrafted Questions
              </span>
            </div>

            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <span className="font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">
                100%
              </span>
              <span className="mt-1 font-mono text-xs uppercase tracking-wider text-slate">
                Free & Local Storage
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Try a Live Demo Section */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="mb-8 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet">
            Experience the Engine
          </span>
          <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
            Test Your Knowledge Right Now
          </h2>
          <p className="mt-2 text-sm text-slate">
            Take a sample question directly on this page to see how instant feedback and explanations work.
          </p>
        </div>

        <SampleQuestionPreview />
      </section>

      {/* 4. Featured Categories Section (Filtered) */}
      <div className="bg-fog/40 border-y border-line">
        <HomeCategoriesSection categories={categories} />
      </div>

      {/* 5. Platform Features Grid */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet">
            Built For Software Engineers
          </span>
          <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
            Why Developers Love TechQuizzes
          </h2>
          <p className="mt-2 text-sm text-slate">
            Designed specifically for technical practice, interview prep, and learning without distractions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="group rounded-3xl border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:border-violet/30 hover:shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10 text-violet transition-transform group-hover:-rotate-6">
              <Code2 size={24} />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">Code-First Questions</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate">
              Real syntax, edge cases, async patterns, and code snippets crafted to reflect actual software challenges.
            </p>
          </div>

          <div className="group rounded-3xl border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:border-sunset/30 hover:shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sunset/10 text-sunset transition-transform group-hover:-rotate-6">
              <Zap size={24} />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">Instant Explanations</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate">
              Don't just guess — learn *why* an answer is correct with detailed technical breakdowns on every question.
            </p>
          </div>

          <div className="group rounded-3xl border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 transition-transform group-hover:-rotate-6">
              <ShieldCheck size={24} />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">Zero Sign-Up Friction</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate">
              No passwords, emails, or accounts required. Your high scores and progress stay safe in local storage.
            </p>
          </div>

          <div className="group rounded-3xl border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:border-purple-500/30 hover:shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-600 transition-transform group-hover:-rotate-6">
              <Trophy size={24} />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">Confetti Scoreboards</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate">
              Complete ten questions to unlock a detailed scorecard complete with accuracy stats and confetti animations.
            </p>
          </div>
        </div>
      </section>

      {/* 6. How it works */}
      <section className="border-t border-line bg-fog py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet">
              Simple 3-Step Process
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
              How a Round Works
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="relative rounded-3xl border border-line bg-paper p-6 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet/10 font-display text-base font-bold text-violet">
                1
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-ink">Choose a Topic</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate">
                Select from 12 technical categories spanning frontend, backend, cloud, systems, databases, and AI.
              </p>
            </div>

            <div className="relative rounded-3xl border border-line bg-paper p-6 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sunset/10 font-display text-base font-bold text-sunset">
                2
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-ink">Pick Your Difficulty</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate">
                Beginner, Intermediate, or Advanced — tailored for foundational knowledge or interview preparation.
              </p>
            </div>

            <div className="relative rounded-3xl border border-line bg-paper p-6 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 font-display text-base font-bold text-emerald-600">
                3
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-ink">Score & Review</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate">
                Finish 10 questions, review your answers with full explanations, and unlock your confetti scoreboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Developer FAQ Section */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="mb-10 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet">
            Got Questions?
          </span>
          <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-slate">
            Everything you need to know about TechQuizzes and how our question bank works.
          </p>
        </div>

        <FaqAccordion />
      </section>

      {/* 8. Call to Action Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet via-violet-deep to-violet-ink p-10 text-center text-white shadow-2xl sm:p-16">
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to test your tech skills?
            </h2>
            <p className="mt-4 text-base text-white/85 sm:text-lg">
              Pick a category, select your difficulty level, and start your first 10-question round in seconds.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/quizzes"
                className="inline-flex items-center gap-2 rounded-full bg-sunset px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sunset/30 transition-transform hover:-translate-y-0.5 hover:bg-sunset-deep"
              >
                <span>Browse All Quizzes</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Background subtle glowing circles */}
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-sunset/20 blur-3xl pointer-events-none" />
        </div>
      </section>
    </main>
  );
}
