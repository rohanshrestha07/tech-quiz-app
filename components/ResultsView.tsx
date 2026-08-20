import Link from "next/link";
import { Check, X, RotateCcw, ArrowLeft, Trophy } from "lucide-react";
import { Question } from "@/lib/types";
import { ConfettiBurst } from "./Confetti";

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function tierFor(pct: number) {
  if (pct === 100) return "Clean sweep!";
  if (pct >= 80) return "Crushed it!";
  if (pct >= 60) return "Solid round!";
  if (pct >= 40) return "Getting there!";
  return "Worth another pass";
}

export function ResultsView({
  questions,
  answers,
  seconds,
  categorySlug,
  categoryName,
  difficultyLabel,
  onRetake,
}: {
  questions: Question[];
  answers: (number | null)[];
  seconds: number;
  categorySlug: string;
  categoryName: string;
  difficultyLabel: string;
  onRetake: () => void;
}) {
  const correctCount = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0),
    0
  );
  const pct = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="mx-auto max-w-2xl px-6 py-14">
      {/* celebration header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#8B6BFF] via-[#7C5CFC] to-[#6947E0] px-6 py-10 text-center">
        <ConfettiBurst />
        <div className="trophy-pop relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg shadow-black/10">
          <Trophy size={36} className="text-sunset" strokeWidth={2.2} />
        </div>
        <p className="relative mt-4 font-mono text-xs uppercase tracking-[0.15em] text-white/80">
          {categoryName} · {difficultyLabel} · finished
        </p>
        <h1 className="relative mt-2 font-display text-2xl font-bold text-white">
          {tierFor(pct)}
        </h1>
        <p className="relative mt-3 font-display text-6xl font-bold text-white">{pct}%</p>
      </div>

      <div className="mt-6 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line">
        <div className="px-4 py-4 text-center">
          <p className="font-display text-xl font-bold text-ink">
            {correctCount}/{questions.length}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-slate">correct</p>
        </div>
        <div className="px-4 py-4 text-center">
          <p className="font-display text-xl font-bold text-ink">{formatTime(seconds)}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-slate">time taken</p>
        </div>
        <div className="px-4 py-4 text-center">
          <p className="font-display text-xl font-bold text-ink">
            {Math.round(seconds / questions.length)}s
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-slate">avg / question</p>
        </div>
      </div>

      {/* Dynamic Action Buttons */}
      {(() => {
        const isCourse = categorySlug.startsWith("courses");
        return (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={onRetake}
              className="inline-flex items-center gap-2 rounded-full bg-sunset px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-sunset/30 transition-colors hover:bg-sunset-deep"
            >
              <RotateCcw size={15} /> {isCourse ? "Retake this quiz" : "Retake this level"}
            </button>
            <Link
              href={`/${categorySlug}`}
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-violet/40"
            >
              {isCourse ? "Try another topic" : "Try another level"}
            </Link>
            {!isCourse && (
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-2 py-2.5 text-sm font-semibold text-slate transition-colors hover:text-violet"
              >
                <ArrowLeft size={15} /> All subjects
              </Link>
            )}
          </div>
        );
      })()}

      <div className="mt-12">
        <p className="font-mono text-xs uppercase tracking-wide text-slate">answer review</p>
        <div className="mt-4 flex flex-col gap-2">
          {questions.map((q, i) => {
            const wasCorrect = answers[i] === q.correctIndex;
            return (
              <details
                key={q.id}
                className="group rounded-2xl border border-line px-4 py-3 open:bg-fog/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={[
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                        wasCorrect ? "bg-success-bg text-success" : "bg-danger-bg text-danger",
                      ].join(" ")}
                    >
                      {wasCorrect ? <Check size={12} /> : <X size={12} />}
                    </span>
                    <span className="text-sm text-ink">{q.prompt}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate/50 transition-transform group-open:rotate-180">
                    ▾
                  </span>
                </summary>
                <div className="mt-3 space-y-1.5 pl-8 text-sm">
                  <p className="text-slate">
                    Your answer:{" "}
                    <span className={wasCorrect ? "text-success" : "text-danger"}>
                      {answers[i] !== null ? q.options[answers[i]!] : "skipped"}
                    </span>
                  </p>
                  {!wasCorrect && (
                    <p className="text-slate">
                      Correct answer:{" "}
                      <span className="text-success">{q.options[q.correctIndex]}</span>
                    </p>
                  )}
                  <p className="pt-1 text-slate/80">{q.explanation}</p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </div>
  );
}
