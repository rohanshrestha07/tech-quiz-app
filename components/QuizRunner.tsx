"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, X } from "lucide-react";
import { Question } from "@/lib/types";
import { PathProgress } from "./PathProgress";
import { ResultsView } from "./ResultsView";

export function QuizRunner({
  questions,
  categorySlug,
  categoryName,
  difficultyLabel,
}: {
  questions: Question[];
  categorySlug: string;
  categoryName: string;
  difficultyLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null)
  );
  const [finished, setFinished] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (finished) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [finished]);

  const question = questions[index];
  const isLast = index === questions.length - 1;

  function selectOption(i: number) {
    if (selected !== null) return;
    setSelected(i);
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = i;
      return next;
    });
  }

  function goNext() {
    if (isLast) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  function retake() {
    setIndex(0);
    setSelected(null);
    setAnswers(Array(questions.length).fill(null));
    setFinished(false);
    setSeconds(0);
  }

  if (finished) {
    return (
      <ResultsView
        questions={questions}
        answers={answers}
        seconds={seconds}
        categorySlug={categorySlug}
        categoryName={categoryName}
        difficultyLabel={difficultyLabel}
        onRetake={retake}
      />
    );
  }

  const mm = Math.floor(seconds / 60);
  const ss = (seconds % 60).toString().padStart(2, "0");

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div className="flex items-center justify-between">
        <Link
          href={`/${categorySlug}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-slate transition-colors hover:text-violet"
        >
          <ArrowLeft size={14} /> exit
        </Link>
        <span className="font-mono text-xs text-slate">
          {mm}:{ss}
        </span>
      </div>

      <p className="mt-6 font-mono text-xs uppercase tracking-wide text-slate">
        {categoryName} · {difficultyLabel} · question {index + 1} of {questions.length}
      </p>

      <div className="mt-4">
        <PathProgress
          total={questions.length}
          current={index}
          answered={answers.map((a) => a !== null)}
        />
      </div>

      <h2 className="mt-8 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
        {question.prompt}
      </h2>

      {question.code && (
        <pre className="mt-4 overflow-x-auto rounded-lg border border-line bg-fog px-4 py-3 font-mono text-[13px] leading-relaxed text-ink">
          {question.code}
        </pre>
      )}

      <div className="mt-6 flex flex-col gap-2.5">
        {question.options.map((option, i) => {
          const isSelected = selected === i;
          const isCorrectOption = i === question.correctIndex;
          const revealed = selected !== null;

          let stateClasses = "border-line hover:border-violet/40 hover:bg-mist/30";
          if (revealed && isCorrectOption) {
            stateClasses = "border-success bg-success-bg";
          } else if (revealed && isSelected && !isCorrectOption) {
            stateClasses = "border-danger bg-danger-bg";
          } else if (revealed) {
            stateClasses = "border-line opacity-60";
          }

          return (
            <button
              key={i}
              onClick={() => selectOption(i)}
              disabled={revealed}
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm text-ink transition-colors ${stateClasses}`}
            >
              <span>{option}</span>
              {revealed && isCorrectOption && <Check size={16} className="text-success" />}
              {revealed && isSelected && !isCorrectOption && (
                <X size={16} className="text-danger" />
              )}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mt-5 rounded-xl border-l-4 border-violet bg-violet/10 px-4 py-3 text-sm leading-relaxed text-slate">
          {question.explanation}
        </div>
      )}

      <div className="mt-8 flex justify-end">
        <button
          onClick={goNext}
          disabled={selected === null}
          className="rounded-lg bg-sunset px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-sunset/30 transition-colors enabled:hover:bg-sunset-deep disabled:cursor-not-allowed disabled:opacity-30"
        >
          {isLast ? "See results" : "Next question"}
        </button>
      </div>
    </div>
  );
}
