"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Play, CheckCircle2, Code2, HelpCircle } from "lucide-react";
import { CourseModule } from "@/data/courses/courses";

interface CourseAccordionProps {
  modules: CourseModule[];
  courseSlug: string;
}

export function CourseAccordion({ modules, courseSlug }: CourseAccordionProps) {
  // Track open module index (default to opening module 0)
  const [openModuleId, setOpenModuleId] = useState<string | null>(modules[0]?.id ?? null);
  const [activeSubtopicIndex, setActiveSubtopicIndex] = useState<Record<string, number>>({});

  const toggleModule = (id: string) => {
    setOpenModuleId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6">
      {modules.map((mod, idx) => {
        const isOpen = openModuleId === mod.id;
        const activeSubIdx = activeSubtopicIndex[mod.id] ?? 0;
        const currentSubtopic = mod.subtopics[activeSubIdx] ?? mod.subtopics[0];

        return (
          <div
            key={mod.id}
            className={`overflow-hidden rounded-3xl border transition-all ${
              isOpen
                ? "border-violet/40 bg-paper shadow-xl ring-1 ring-violet/20"
                : "border-line bg-fog/40 hover:border-slate/30 hover:bg-paper"
            }`}
          >
            {/* Accordion Header */}
            <button
              onClick={() => toggleModule(mod.id)}
              className="flex w-full items-center justify-between p-6 text-left transition-colors sm:p-7"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet/10 font-mono text-sm font-bold text-violet">
                  0{idx + 1}
                </span>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                      {mod.title}
                    </h3>
                    <span className="hidden rounded-full border border-line bg-fog px-2.5 py-0.5 font-mono text-[11px] text-slate sm:inline-block">
                      {mod.subtopics.length} Subtopics
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate sm:text-sm">{mod.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-4">
                <ChevronDown
                  size={20}
                  className={`text-slate transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-violet" : ""
                  }`}
                />
              </div>
            </button>

            {/* Accordion Body */}
            {isOpen && (
              <div className="border-t border-line/60 bg-paper p-6 sm:p-8">
                {/* Module Quiz CTA Header */}
                <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-violet/20 bg-gradient-to-r from-mist/60 via-paper to-mist/40 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sunset/10 text-sunset">
                      <HelpCircle size={20} />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-ink">
                        Ready to test your knowledge on {mod.title}?
                      </h4>
                      <p className="text-xs text-slate">
                        15 Topic-specific questions · Instant explanations · Full page result review
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/courses/${courseSlug}/quiz/${mod.id}`}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-sunset px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-sunset/20 transition-transform hover:-translate-y-0.5 hover:bg-sunset-deep"
                  >
                    <Play size={14} fill="currentColor" />
                    <span>Start Topic Quiz (15 Questions)</span>
                  </Link>
                </div>

                {/* Subtopic Navigator & Content Grid */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left Column: Subtopic List */}
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate/70">
                      Module Subtopics ({mod.subtopics.length})
                    </p>
                    <div className="mt-3 flex flex-col gap-1.5 max-h-[440px] overflow-y-auto pr-1">
                      {mod.subtopics.map((sub, sIdx) => {
                        const isSelected = sIdx === activeSubIdx;
                        return (
                          <button
                            key={sIdx}
                            onClick={() =>
                              setActiveSubtopicIndex((prev) => ({
                                ...prev,
                                [mod.id]: sIdx,
                              }))
                            }
                            className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                              isSelected
                                ? "bg-violet text-white font-semibold shadow-sm"
                                : "border border-line/60 bg-fog/40 text-ink hover:border-violet/30 hover:bg-mist/30"
                            }`}
                          >
                            <span className="line-clamp-1">
                              {sIdx + 1}. {sub.title}
                            </span>
                            {isSelected && (
                              <CheckCircle2 size={14} className="shrink-0 text-white" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column: Detailed Explanation & Code View */}
                  <div className="lg:col-span-8 rounded-2xl border border-line bg-fog/30 p-6">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-violet/10 font-mono text-xs font-bold text-violet">
                        {activeSubIdx + 1}
                      </span>
                      <h4 className="font-display text-lg font-bold text-ink">
                        {currentSubtopic.title}
                      </h4>
                    </div>

                    {/* Explanation */}
                    <div className="mt-4 text-xs sm:text-sm leading-relaxed text-slate">
                      <p>{currentSubtopic.explanation}</p>
                    </div>

                    {/* Code Snippet if present */}
                    {currentSubtopic.code && (
                      <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-[#1e1b2e] shadow-inner">
                        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] font-mono text-white/70">
                          <span className="flex items-center gap-1.5">
                            <Code2 size={13} className="text-emerald-400" />
                            python_example.py
                          </span>
                          <span>Code Example</span>
                        </div>
                        <pre className="overflow-x-auto p-4 font-mono text-xs text-emerald-300 leading-relaxed">
                          <code>{currentSubtopic.code}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
