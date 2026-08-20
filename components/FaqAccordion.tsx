"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "Are all quizzes completely free?",
    answer:
      "Yes! Every quiz across all 12 subjects and 3 difficulty levels is 100% free with no paywalls, hidden tiers, or registration requirements.",
  },
  {
    question: "Do I need to create an account or sign in?",
    answer:
      "No account needed. You can start playing immediately. Your completion history, scores, and accuracy streaks are saved privately in your browser's local storage.",
  },
  {
    question: "How are the questions structured?",
    answer:
      "Every round contains 10 carefully designed questions with real code snippets, practical job scenarios, edge cases, and detailed explanations for every correct answer.",
  },
  {
    question: "Can TechQuizzes help me prepare for technical interviews?",
    answer:
      "Absolutely. Questions cover core concepts frequently asked in junior to senior developer and DevOps interviews, including async JavaScript, SQL transactions, Docker internals, React hooks, and TypeScript generics.",
  },
  {
    question: "What subjects are available?",
    answer:
      "We cover 12 major domains: JavaScript, Python, Networking, Linux, Cloud, AI/ML, DevOps & CI/CD, SQL & Databases, Cybersecurity, React & Next.js, TypeScript, and Golang.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="space-y-4">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;

        return (
          <div
            key={idx}
            className={`overflow-hidden rounded-2xl border transition-all ${
              isOpen
                ? "border-violet/40 bg-paper shadow-md"
                : "border-line bg-fog/50 hover:bg-paper"
            }`}
          >
            <button
              onClick={() => toggleFaq(idx)}
              className="flex w-full items-center justify-between p-5 text-left font-display font-bold text-ink sm:text-lg"
            >
              <div className="flex items-center gap-3">
                <HelpCircle size={18} className="text-violet shrink-0" />
                <span>{faq.question}</span>
              </div>
              <ChevronDown
                size={18}
                className={`text-slate transition-transform duration-200 shrink-0 ${
                  isOpen ? "rotate-180 text-violet" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-line/60 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
