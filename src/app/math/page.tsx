'use client';

import React, { useState } from 'react';
import { MATH_PROBLEMS } from '@/data/mathData';
import {
  Calculator,
  CheckCircle2,
  Lightbulb,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function MathPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(MATH_PROBLEMS[0].id);
  const { theme } = useTheme();
  const isLight = theme === 'warm-light';

  const categories = ['All', 'Profit & Loss', 'Interest Rate', 'Time & Work', 'Speed & Distance', 'Algebra', 'Geometry & Mensuration'];

  const filteredProblems = selectedCategory === 'All'
    ? MATH_PROBLEMS
    : MATH_PROBLEMS.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className={`p-6 rounded-2xl border transition-colors ${
        isLight ? 'bg-[#ffffff] border-[#e2decb] text-stone-800' : 'bg-[#202327] border-[#31363c] text-zinc-100'
      }`}>
        <div className={`inline-flex items-center space-x-2 text-xs font-semibold px-3 py-1 rounded-full border mb-2 ${
          isLight ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-amber-950/60 text-amber-300 border-amber-800/60'
        }`}>
          <Calculator className="w-3.5 h-3.5" />
          <span>SSC Level Mathematics (30 Marks)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">
          Written Math Step-by-Step Solver Bank
        </h1>
        <p className={`text-xs sm:text-sm mt-1 ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
          In written bank exams, step accuracy is crucial. Master line-by-line equation setups in standard format.
        </p>
      </div>

      {/* Categories */}
      <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0 border ${
              selectedCategory === cat
                ? isLight
                  ? 'bg-amber-800 text-white border-amber-800'
                  : 'bg-amber-950/80 text-amber-300 border-amber-700'
                : isLight
                  ? 'bg-[#ffffff] border-[#e2decb] text-stone-700 hover:bg-[#f4f0e6]'
                  : 'bg-[#202327] border-[#31363c] text-zinc-300 hover:bg-[#282c32]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Problems List */}
      <div className="space-y-4">
        {filteredProblems.map((prob) => {
          const isExpanded = expandedId === prob.id;

          return (
            <div
              key={prob.id}
              className={`rounded-2xl border overflow-hidden transition-all ${
                isLight ? 'bg-[#ffffff] border-[#e2decb] text-stone-800' : 'bg-[#202327] border-[#31363c] text-zinc-100'
              }`}
            >
              {/* Question Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : prob.id)}
                className={`p-5 flex items-start justify-between cursor-pointer transition-colors ${
                  isLight ? 'hover:bg-[#f4f0e6]' : 'hover:bg-[#282c32]'
                }`}
              >
                <div className="space-y-1.5 max-w-3xl">
                  <div className="flex items-center space-x-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                      isLight ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-amber-950/60 text-amber-300 border-amber-800/60'
                    }`}>
                      {prob.category}
                    </span>
                    <span className={`text-xs ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>
                      {prob.source}
                    </span>
                  </div>
                  <h3 className="text-base font-bold leading-snug">
                    {prob.title}
                  </h3>
                  <p className={`text-xs line-clamp-2 ${isLight ? 'text-stone-600' : 'text-zinc-300'}`}>
                    {prob.question}
                  </p>
                </div>

                <div className="p-2 opacity-60">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </div>

              {/* Expanded Solution Steps */}
              {isExpanded && (
                <div className={`p-5 border-t space-y-5 ${
                  isLight ? 'bg-[#fcfbfa] border-stone-200' : 'bg-[#181a1d] border-zinc-800'
                }`}>
                  
                  {/* Full Question Text */}
                  <div className={`p-4 rounded-xl border space-y-1 ${
                    isLight ? 'bg-[#f4f0e6] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
                  }`}>
                    <span className="text-[10px] uppercase font-bold opacity-60">Full Written Question</span>
                    <p className="text-xs font-medium leading-relaxed">{prob.question}</p>
                  </div>

                  {/* Given Data */}
                  <div className="space-y-1.5">
                    <span className={`text-xs font-bold ${isLight ? 'text-amber-800' : 'text-amber-400'}`}>Given Data Breakdown:</span>
                    <div className="flex flex-wrap gap-2">
                      {prob.givenData.map((d, i) => (
                        <span key={i} className={`text-xs border px-2.5 py-1 rounded-lg ${
                          isLight ? 'bg-[#ffffff] border-[#e2decb] text-stone-800' : 'bg-[#202327] border-[#31363c] text-zinc-200'
                        }`}>
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Step by Step Solution */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[11px]">
                      Line-by-Line Written Solution Steps
                    </span>

                    {prob.solutionSteps.map((step, sIdx) => (
                      <div key={sIdx} className={`p-4 rounded-xl border space-y-1.5 ${
                        isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
                      }`}>
                        <h4 className={`text-xs font-bold ${isLight ? 'text-emerald-800' : 'text-emerald-400'}`}>{step.stepTitle}</h4>
                        <p className={`text-xs ${isLight ? 'text-stone-700' : 'text-zinc-300'}`}>{step.explanation}</p>
                        {step.equation && (
                          <div className={`p-2.5 rounded-lg border text-xs font-mono font-bold tracking-wide ${
                            isLight ? 'bg-[#f4f0e6] border-[#e2decb] text-amber-900' : 'bg-[#181a1d] border-[#2b2f35] text-amber-300'
                          }`}>
                            {step.equation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Final Answer */}
                  <div className={`p-4 rounded-xl border flex items-center justify-between ${
                    isLight ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-emerald-950/40 border-emerald-800/40 text-emerald-300'
                  }`}>
                    <div>
                      <span className="text-[10px] uppercase font-bold">Final Answer</span>
                      <p className="text-sm font-extrabold">{prob.finalAnswer}</p>
                    </div>
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </div>

                  {/* Shortcut Tip */}
                  <div className={`p-3.5 rounded-xl border flex items-start space-x-2.5 ${
                    isLight ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-amber-950/30 border-amber-900/40 text-amber-200'
                  }`}>
                    <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase font-bold">Verification Shortcut / Exam Tip</span>
                      <p className="text-xs leading-relaxed opacity-90">{prob.shortcutOrTip}</p>
                    </div>
                  </div>

                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}
