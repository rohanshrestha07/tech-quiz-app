"use client";

import { useEffect, useState } from "react";
import { X, ArrowLeft, Check, Sparkles } from "lucide-react";
import { Question } from "@/lib/types";
import { PathProgress } from "@/components/PathProgress";
import { ResultsView } from "@/components/ResultsView";

interface TopicQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  moduleTitle: string;
  courseTitle: string;
  questions: Question[];
}

export function TopicQuizModal({
  isOpen,
  onClose,
  moduleTitle,
  courseTitle,
  questions,
}: TopicQuizModalProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [finished, setFinished] = useState(false);
  const [seconds, setSeconds] = useState(0);

  // Reset quiz state when modal opens
  useEffect(() => {
    if (isOpen) {
      setIndex(0);
      setSelected(null);
      setAnswers(Array(questions.length).fill(null));
      setFinished(false);
      setSeconds(0);
    }
  }, [isOpen, questions.length]);

  // Timer
  useEffect(() => {
    if (!isOpen || finished) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [isOpen, finished]);

  if (!isOpen) return null;

  const currentQ = questions[index];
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

  const mm = Math.floor(seconds / 60);
  const ss = (seconds % 60).toString().padStart(2, "0");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/70 backdrop-blur-md p-4 sm:p-6">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-line bg-paper shadow-2xl">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-line/60 bg-fog/50 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sunset/10 text-sunset">
              <Sparkles size={14} />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate">
                {courseTitle} Module Quiz
              </p>
              <h3 className="font-display text-sm sm:text-base font-bold text-ink">
                {moduleTitle}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-slate">
              {mm}:{ss}
            </span>
            <button
              onClick={onClose}
              className="rounded-full border border-line bg-paper p-1.5 text-slate hover:bg-mist hover:text-ink"
              aria-label="Close Quiz"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 sm:p-8">
          {finished ? (
            <ResultsView
              questions={questions}
              answers={answers}
              seconds={seconds}
              categorySlug="python"
              categoryName={moduleTitle}
              difficultyLabel="Topic Quiz"
              onRetake={retake}
            />
          ) : (
            <div>
              {/* Question counter & progress */}
              <div className="flex items-center justify-between font-mono text-xs text-slate">
                <span>
                  Question {index + 1} of {questions.length}
                </span>
                <span>15 Topic Questions</span>
              </div>

              <div className="mt-3">
                <PathProgress
                  total={questions.length}
                  current={index}
                  answered={answers.map((a) => a !== null)}
                />
              </div>

              {/* Prompt */}
              <h2 className="mt-6 font-display text-lg sm:text-xl font-bold leading-relaxed text-ink">
                {currentQ.prompt}
              </h2>

              {/* Code snippet if present */}
              {currentQ.code && (
                <pre className="mt-4 overflow-x-auto rounded-2xl border border-line bg-[#1e1b2e] p-4 font-mono text-xs text-emerald-300">
                  <code>{currentQ.code}</code>
                </pre>
              )}

              {/* Options */}
              <div className="mt-6 flex flex-col gap-2.5">
                {currentQ.options.map((option, i) => {
                  const isSelected = selected === i;
                  const isCorrectOption = i === currentQ.correctIndex;
                  const revealed = selected !== null;

                  let stateClasses =
                    "border-line hover:border-violet/40 hover:bg-mist/30";
                  if (revealed && isCorrectOption) {
                    stateClasses = "border-emerald-500 bg-emerald-500/10 font-semibold";
                  } else if (revealed && isSelected && !isCorrectOption) {
                    stateClasses = "border-danger bg-danger-bg font-semibold";
                  } else if (revealed) {
                    stateClasses = "border-line/40 opacity-60";
                  }

                  return (
                    <button
                      key={i}
                      onClick={() => selectOption(i)}
                      disabled={revealed}
                      className={`flex items-center justify-between rounded-2xl border p-3.5 text-left text-xs sm:text-sm text-ink transition-all ${stateClasses}`}
                    >
                      <span>{option}</span>
                      {revealed && isCorrectOption && (
                        <Check size={16} className="text-emerald-600 shrink-0 ml-2" />
                      )}
                      {revealed && isSelected && !isCorrectOption && (
                        <X size={16} className="text-danger shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {selected !== null && (
                <div className="mt-5 rounded-2xl border-l-4 border-line bg-fog/60 p-4 text-xs sm:text-sm leading-relaxed text-slate">
                  <p className="font-bold text-ink">Explanation:</p>
                  <p className="mt-1">{currentQ.explanation}</p>
                </div>
              )}

              {/* Action Button */}
              <div className="mt-8 flex justify-end">
                <button
                  onClick={goNext}
                  disabled={selected === null}
                  className="rounded-full bg-sunset px-6 py-2.5 text-xs font-semibold text-white shadow-md transition-transform enabled:hover:-translate-y-0.5 enabled:hover:bg-sunset-deep disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isLast ? "See Quiz Score" : "Next Question →"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
