import { categories } from "@/data/categories";
import { CategoryCard } from "@/components/CategoryCard";
import { HeroIllustration } from "@/components/HeroIllustration";

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="overflow-hidden bg-gradient-to-br from-[#8B6BFF] via-[#7C5CFC] to-[#6947E0]">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-6 py-16 sm:py-44 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-mono text-xs uppercase tracking-[0.15em] text-white/90">
              🎉 no sign-up · just play
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Quiz yourself, level up, brag a little.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
              Six IT subjects, three difficulty levels, ten questions a round.
              Answer, get instant feedback, and finish with a scoreboard that
              actually feels good to look at.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#categories"
                className="rounded-full bg-sunset px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sunset/30 transition-transform hover:-translate-y-0.5 hover:bg-sunset-deep"
              >
                Play now
              </a>
              <a
                href="#categories"
                className="text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                Browse subjects
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Subjects</h2>
            <p className="mt-1 text-sm text-slate">Pick one to see the difficulty levels.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-line bg-fog">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-display text-2xl font-bold text-ink">How a round works</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet/10 font-display text-sm font-bold text-violet">
                1
              </span>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                Choose from JavaScript, Python, Networking, Linux, Cloud, or AI/ML.
              </p>
            </div>
            <div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sunset/10 font-display text-sm font-bold text-sunset">
                2
              </span>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                Beginner, Intermediate, or Advanced — each one gets noticeably harder.
              </p>
            </div>
            <div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-success-bg font-display text-sm font-bold text-success">
                3
              </span>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                Finish the ten questions and unlock your scoreboard, confetti included.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
