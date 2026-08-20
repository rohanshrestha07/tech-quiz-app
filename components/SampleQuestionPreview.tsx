"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Sparkles, RefreshCw, HelpCircle, ArrowRight } from "lucide-react";

interface SampleQuestion {
  id: string;
  category: string;
  categoryAccent: string;
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const SAMPLE_QUESTIONS: SampleQuestion[] = [
  {
    id: "js-sample",
    category: "JavaScript",
    categoryAccent: "#F0B429",
    prompt: "What will this snippet output?",
    code: "console.log(typeof typeof 1);",
    options: ["'number'", "'string'", "'undefined'", "NaN"],
    correctIndex: 1,
    explanation:
      "typeof 1 evaluates to the string 'number'. Then typeof 'number' evaluates to 'string'.",
  },
  {
    id: "react-sample",
    category: "React & Next.js",
    categoryAccent: "#06B6D4",
    prompt: "What happens when you pass an empty dependency array [] to useEffect?",
    code: "useEffect(() => {\n  console.log('Component Mounted');\n}, []);",
    options: [
      "The effect runs on every render",
      "The effect runs only once when the component mounts",
      "The effect never executes",
      "Throws a runtime error",
    ],
    correctIndex: 1,
    explanation:
      "An empty array [] tells React the effect does not depend on any state or props, so it executes once on mount.",
  },
  {
    id: "devops-sample",
    category: "DevOps & CI/CD",
    categoryAccent: "#0284C7",
    prompt: "Which command builds a Docker image from a Dockerfile in the current directory?",
    code: "docker build -t my-app .",
    options: [
      "docker run .",
      "docker build -t my-app .",
      "docker create my-app",
      "docker make .",
    ],
    correctIndex: 1,
    explanation:
      "docker build -t <name> . reads the Dockerfile in the current working directory and tags the output image.",
  },
  {
    id: "py-sample",
    category: "Python",
    categoryAccent: "#2E7D32",
    prompt: "What is the output of this Python comprehension?",
    code: "[x**2 for x in range(4) if x % 2 == 0]",
    options: ["[0, 4]", "[0, 1, 4, 9]", "[1, 9]", "[0, 2, 4]"],
    correctIndex: 0,
    explanation:
      "range(4) produces 0, 1, 2, 3. The condition selects even numbers (0, 2) and squares them: 0^2 = 0, 2^2 = 4.",
  },
];

export function SampleQuestionPreview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQ = SAMPLE_QUESTIONS[currentIndex];

  const handleSelectOption = (index: number) => {
    if (selectedIndex !== null) return; // prevent changing answer
    setSelectedIndex(index);
    setShowExplanation(true);
  };

  const handleNextSample = () => {
    setSelectedIndex(null);
    setShowExplanation(false);
    setCurrentIndex((prev) => (prev + 1) % SAMPLE_QUESTIONS.length);
  };

  const isCorrect = selectedIndex === currentQ.correctIndex;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-paper p-6 shadow-xl sm:p-8">
      {/* Decorative top accent glow */}
      <div
        className="absolute -top-16 -right-16 h-40 w-40 rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{ backgroundColor: currentQ.categoryAccent }}
      />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet/10 text-violet">
            <Sparkles size={14} />
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-slate">
            Try a Live Demo Question
          </span>
        </div>

        <button
          onClick={handleNextSample}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-fog px-3 py-1 text-xs font-semibold text-slate transition-all hover:bg-mist hover:text-ink"
        >
          <RefreshCw size={12} />
          <span>Next Sample ({currentIndex + 1}/{SAMPLE_QUESTIONS.length})</span>
        </button>
      </div>

      {/* Category Pill */}
      <div className="mt-5 flex items-center gap-2">
        <span
          className="inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white"
          style={{ backgroundColor: currentQ.categoryAccent }}
        >
          {currentQ.category}
        </span>
        <span className="font-mono text-[11px] text-slate/70">Intermediate Level</span>
      </div>

      {/* Prompt */}
      <h3 className="mt-3 font-display text-lg font-bold text-ink sm:text-xl">
        {currentQ.prompt}
      </h3>

      {/* Code Block if any */}
      {currentQ.code && (
        <div className="mt-4 overflow-x-auto rounded-2xl bg-[#1e1b2e] p-4 text-xs sm:text-sm font-mono text-emerald-400 shadow-inner">
          <pre>{currentQ.code}</pre>
        </div>
      )}

      {/* Options Grid */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {currentQ.options.map((option, idx) => {
          let optionStyle =
            "border-line bg-paper text-ink hover:border-violet/40 hover:bg-mist/30";

          if (selectedIndex !== null) {
            if (idx === currentQ.correctIndex) {
              optionStyle =
                "border-emerald-500 bg-emerald-500/10 text-emerald-900 font-semibold shadow-sm";
            } else if (idx === selectedIndex) {
              optionStyle = "border-danger bg-danger-bg text-danger font-semibold";
            } else {
              optionStyle = "border-line/40 bg-fog/50 text-slate/60 opacity-60";
            }
          }

          return (
            <button
              key={idx}
              disabled={selectedIndex !== null}
              onClick={() => handleSelectOption(idx)}
              className={`flex items-center justify-between rounded-2xl border p-3.5 text-left text-xs sm:text-sm font-medium transition-all ${optionStyle}`}
            >
              <span>{option}</span>
              {selectedIndex !== null && idx === currentQ.correctIndex && (
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 ml-2" />
              )}
              {selectedIndex !== null && idx === selectedIndex && idx !== currentQ.correctIndex && (
                <XCircle size={16} className="text-danger shrink-0 ml-2" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Box */}
      {showExplanation && (
        <div
          className={`mt-5 rounded-2xl border p-4 text-xs sm:text-sm transition-all ${
            isCorrect
              ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-900"
              : "border-amber-500/30 bg-amber-500/5 text-amber-900"
          }`}
        >
          <div className="flex items-start gap-2.5">
            <HelpCircle size={18} className="shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">
                {isCorrect ? "Spot on! Correct answer." : "Not quite! Here is why:"}
              </p>
              <p className="mt-1 leading-relaxed opacity-90">{currentQ.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* CTA Footer */}
      <div className="mt-6 flex items-center justify-between border-t border-line/60 pt-4 text-xs">
        <span className="text-slate">Like this format? We have 360+ questions waiting.</span>
        <a
          href="/quizzes"
          className="inline-flex items-center gap-1 font-semibold text-violet hover:underline"
        >
          Browse All Quizzes <ArrowRight size={14} />
        </a>
      </div>
    </div>
  );
}
