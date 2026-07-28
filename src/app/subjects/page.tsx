'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { MODEL_ESSAYS, ECONOMIC_STATS } from '@/data/writingData';
import { BANGLA_GRAMMAR_MODULES, ENGLISH_GRAMMAR_RULES } from '@/data/grammarData';
import { BANKING_TERMS, GK_POINTS } from '@/data/bankingData';
import { TRANSLATION_PASSAGES } from '@/data/translationData';
import {
  BookOpen,
  FileText,
  TrendingUp,
  Copy,
  Check,
  Languages,
  Landmark,
  Globe
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

function SubjectsContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') || 'focus-writing';
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { theme } = useTheme();
  const isLight = theme === 'warm-light';

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam) setActiveTab(tabParam);
  }, [searchParams]);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className={`p-6 rounded-2xl border transition-colors ${
        isLight ? 'bg-[#ffffff] border-[#e2decb] text-stone-800' : 'bg-[#202327] border-[#31363c] text-zinc-100'
      }`}>
        <div className={`inline-flex items-center space-x-2 text-xs font-semibold px-3 py-1 rounded-full border mb-2 ${
          isLight
            ? 'bg-teal-100 text-teal-800 border-teal-300'
            : 'bg-teal-950/60 text-teal-300 border-teal-800/60'
        }`}>
          <BookOpen className="w-3.5 h-3.5" />
          <span>Curated Exam Study Material</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">
          Subject Study Material Explorer
        </h1>
        <p className={`text-xs sm:text-sm mt-1 ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
          Deep-dive materials, high-yield rules, model essays, banking glossary, and translation passages customized for long reading sessions.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className={`flex space-x-2 border-b overflow-x-auto pb-2 scrollbar-none ${
        isLight ? 'border-stone-200' : 'border-zinc-800'
      }`}>
        <button
          onClick={() => setActiveTab('focus-writing')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
            activeTab === 'focus-writing'
              ? isLight ? 'bg-teal-800 text-white' : 'bg-teal-950/80 text-teal-300 border border-teal-700'
              : isLight ? 'text-stone-600 hover:bg-[#e9e5d9]' : 'text-zinc-400 hover:bg-[#25282d]'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Focus & Argumentative Essays</span>
        </button>

        <button
          onClick={() => setActiveTab('bangla-grammar')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
            activeTab === 'bangla-grammar'
              ? isLight ? 'bg-rose-800 text-white' : 'bg-rose-950/80 text-rose-300 border border-rose-700'
              : isLight ? 'text-stone-600 hover:bg-[#e9e5d9]' : 'text-zinc-400 hover:bg-[#25282d]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Bangla Grammar (১০ নম্বর)</span>
        </button>

        <button
          onClick={() => setActiveTab('english-proficiency')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
            activeTab === 'english-proficiency'
              ? isLight ? 'bg-cyan-800 text-white' : 'bg-cyan-950/80 text-cyan-300 border border-cyan-700'
              : isLight ? 'text-stone-600 hover:bg-[#e9e5d9]' : 'text-zinc-400 hover:bg-[#25282d]'
          }`}
        >
          <Languages className="w-4 h-4" />
          <span>English Language Proficiency</span>
        </button>

        <button
          onClick={() => setActiveTab('banking-gk')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
            activeTab === 'banking-gk'
              ? isLight ? 'bg-emerald-800 text-white' : 'bg-emerald-950/80 text-emerald-300 border border-emerald-700'
              : isLight ? 'text-stone-600 hover:bg-[#e9e5d9]' : 'text-zinc-400 hover:bg-[#25282d]'
          }`}
        >
          <Landmark className="w-4 h-4" />
          <span>Banking Terms & GK</span>
        </button>

        <button
          onClick={() => setActiveTab('translation')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
            activeTab === 'translation'
              ? isLight ? 'bg-indigo-800 text-white' : 'bg-indigo-950/80 text-indigo-300 border border-indigo-700'
              : isLight ? 'text-stone-600 hover:bg-[#e9e5d9]' : 'text-zinc-400 hover:bg-[#25282d]'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>Bangla ↔ English Translation</span>
        </button>
      </div>

      {/* TAB 1: FOCUS WRITING & ARGUMENTATIVE ESSAYS */}
      {activeTab === 'focus-writing' && (
        <div className="space-y-6">

          {/* Must Quote Statistics Banner */}
          <div className={`p-5 rounded-2xl border space-y-3 ${
            isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
          }`}>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <h2 className="text-sm font-bold">Must-Quote Economic Data Bank (2026)</h2>
            </div>
            <p className={`text-xs ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
              Quoting exact figures elevates essay scores in subjective marking. Click to copy statistics.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              {ECONOMIC_STATS.map((stat, idx) => (
                <div key={idx} className={`p-3.5 rounded-xl border space-y-1.5 ${
                  isLight ? 'bg-[#f8f6f0] border-[#e2decb]' : 'bg-[#181a1d] border-[#2b2f35]'
                }`}>
                  <div className="flex justify-between items-start">
                    <span className="text-[11px] font-semibold line-clamp-1 opacity-90">{stat.indicator}</span>
                    <button
                      onClick={() => copyText(`${stat.indicator}: ${stat.value} (${stat.asOfDate})`, `stat-${idx}`)}
                      className="opacity-60 hover:opacity-100 transition-opacity p-1"
                      title="Copy statistic"
                    >
                      {copiedId === `stat-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <p className={`text-base font-extrabold ${isLight ? 'text-amber-800' : 'text-amber-400'}`}>{stat.value}</p>
                  <p className="text-[10px] opacity-70">{stat.asOfDate}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Model Essays List */}
          <div className="space-y-6">
            {MODEL_ESSAYS.map((essay) => (
              <div key={essay.id} className={`p-6 sm:p-7 rounded-2xl border space-y-5 ${
                isLight ? 'bg-[#ffffff] border-[#e2decb] text-stone-800' : 'bg-[#202327] border-[#31363c] text-zinc-100'
              }`}>
                
                <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b ${
                  isLight ? 'border-stone-200' : 'border-zinc-800'
                }`}>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded border ${
                        isLight ? 'bg-teal-50 text-teal-900 border-teal-200' : 'bg-teal-950/60 text-teal-300 border-teal-800/60'
                      }`}>
                        {essay.language} · {essay.category}
                      </span>
                      <span className={`text-xs font-medium ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>
                        Target: {essay.targetMarks} Marks · ~{essay.wordCount} Words ({essay.timeLimitMinutes} Mins)
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mt-1">
                      {essay.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => copyText(essay.essayContent, essay.id)}
                    className={`inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border self-start sm:self-auto transition-colors ${
                      isLight ? 'bg-[#f4f0e6] hover:bg-[#e9e5d9] border-[#e2decb] text-stone-800' : 'bg-[#282c32] hover:bg-[#31363e] border-[#383e47] text-zinc-200'
                    }`}
                  >
                    {copiedId === essay.id ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === essay.id ? 'Copied Essay' : 'Copy Essay Text'}</span>
                  </button>
                </div>

                {/* Key statistics to include */}
                <div className={`p-3.5 rounded-xl border space-y-1 ${
                  isLight ? 'bg-[#f8f6f0] border-[#e2decb]' : 'bg-[#181a1d] border-[#2b2f35]'
                }`}>
                  <span className={`text-[10px] uppercase font-bold tracking-wider ${isLight ? 'text-amber-800' : 'text-amber-400'}`}>
                    Key Statistics Quoted in Essay
                  </span>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {essay.keyStatistics.map((stat, i) => (
                      <span key={i} className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${
                        isLight ? 'bg-amber-50 text-amber-900 border-amber-200' : 'bg-amber-950/40 text-amber-300 border-amber-800/40'
                      }`}>
                        {stat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Paragraph Outline */}
                <div className={`p-4 rounded-xl border space-y-2 ${
                  isLight ? 'bg-[#f4f0e6]/60 border-[#e2decb]' : 'bg-[#181a1d]/60 border-[#2b2f35]'
                }`}>
                  <span className="text-xs font-bold">Paragraph Structure & Logical Flow:</span>
                  <ol className={`list-decimal list-inside space-y-1 text-xs ${isLight ? 'text-stone-700' : 'text-zinc-300'}`}>
                    {essay.outline.map((item, i) => (
                      <li key={i} className="leading-relaxed"><span>{item}</span></li>
                    ))}
                  </ol>
                </div>

                {/* Full Essay Content - Muted Reading Typography */}
                <div className={`p-5 rounded-xl border text-sm leading-relaxed font-serif whitespace-pre-line ${
                  isLight ? 'bg-[#fcfbfa] border-[#e2decb] text-stone-800' : 'bg-[#16181a] border-[#282c32] text-zinc-200'
                }`}>
                  {essay.essayContent}
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB 2: BANGLA GRAMMAR */}
      {activeTab === 'bangla-grammar' && (
        <div className="space-y-6">
          <div className={`p-5 rounded-2xl border ${isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'}`}>
            <h2 className="text-lg font-bold mb-1">বাংলা ব্যাকরণ (১০ নম্বর) — নির্দিষ্ট সিলেবাস গাইড</h2>
            <p className={`text-xs ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
              কারক ও বিভক্তি, সমাস, সন্ধি বিচ্ছেদ, বাগধারা, বানান শুদ্ধি, বাক্য শুদ্ধি, এক কথায় প্রকাশ।
            </p>
          </div>

          <div className="grid gap-6">
            {BANGLA_GRAMMAR_MODULES.map((module) => (
              <div key={module.id} className={`p-6 rounded-2xl border space-y-4 ${
                isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
              }`}>
                <div className={`flex items-center justify-between pb-3 border-b ${
                  isLight ? 'border-stone-200' : 'border-zinc-800'
                }`}>
                  <div>
                    <h3 className="text-lg font-bold">{module.name}</h3>
                    <p className={`text-xs ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>{module.description}</p>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                    isLight ? 'bg-rose-50 text-rose-900 border-rose-200' : 'bg-rose-950/60 text-rose-300 border-rose-800/60'
                  }`}>
                    {module.weight}
                  </span>
                </div>

                <div className="space-y-4">
                  {module.rules.map((rule, idx) => (
                    <div key={idx} className={`p-4 rounded-xl border space-y-2 ${
                      isLight ? 'bg-[#f8f6f0] border-[#e2decb]' : 'bg-[#181a1d] border-[#2b2f35]'
                    }`}>
                      <h4 className={`text-sm font-bold ${isLight ? 'text-amber-800' : 'text-amber-400'}`}>{rule.ruleTitle}</h4>
                      <p className={`text-xs ${isLight ? 'text-stone-700' : 'text-zinc-300'}`}>{rule.explanation}</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                        {rule.examples.map((ex, i) => (
                          <div key={i} className={`p-2.5 rounded-lg border text-xs ${
                            isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
                          }`}>
                            <p className={`font-bold ${isLight ? 'text-emerald-800' : 'text-emerald-300'}`}>{ex.target}</p>
                            <p className={`text-[11px] mt-0.5 ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>{ex.breakdown}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ENGLISH LANGUAGE PROFICIENCY */}
      {activeTab === 'english-proficiency' && (
        <div className="space-y-6">
          <div className={`p-5 rounded-2xl border ${isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'}`}>
            <h2 className="text-lg font-bold mb-1">English Language Proficiency (20 Marks) Rules</h2>
            <p className={`text-xs ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
              Prescriptive grammar rules: Subject-verb agreement, Right forms of verbs, Transformation, Phrasal verbs.
            </p>
          </div>

          <div className="grid gap-4">
            {ENGLISH_GRAMMAR_RULES.map((rule) => (
              <div key={rule.id} className={`p-6 rounded-2xl border space-y-3 ${
                isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
              }`}>
                <div className={`flex items-center justify-between pb-2 border-b ${
                  isLight ? 'border-stone-200' : 'border-zinc-800'
                }`}>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded border ${
                    isLight ? 'bg-cyan-50 text-cyan-900 border-cyan-200' : 'bg-cyan-950/60 text-cyan-300 border-cyan-800/60'
                  }`}>
                    {rule.topic}
                  </span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                    isLight ? 'bg-amber-100 text-amber-800' : 'bg-amber-950/60 text-amber-300'
                  }`}>
                    Exam Tip: {rule.examTip}
                  </span>
                </div>

                <h3 className="text-base font-bold">{rule.ruleTitle}</h3>
                <p className={`text-xs ${isLight ? 'text-stone-700' : 'text-zinc-300'}`}>{rule.explanation}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className={`p-3 rounded-xl border space-y-1 ${
                    isLight ? 'bg-rose-50 border-rose-200' : 'bg-rose-950/30 border-rose-900/40'
                  }`}>
                    <p className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">Incorrect</p>
                    <p className="text-xs line-through opacity-80">{rule.incorrectExample}</p>
                  </div>

                  <div className={`p-3 rounded-xl border space-y-1 ${
                    isLight ? 'bg-emerald-50 border-emerald-200' : 'bg-emerald-950/30 border-emerald-900/40'
                  }`}>
                    <p className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400">Correct</p>
                    <p className="text-xs font-semibold">{rule.correctExample}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: BANKING TERMS & GK */}
      {activeTab === 'banking-gk' && (
        <div className="space-y-6">
          <div className={`p-5 rounded-2xl border ${isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'}`}>
            <h2 className="text-lg font-bold mb-1">Financial & Banking Knowledge (10M) & GK (10M)</h2>
            <p className={`text-xs ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
              Core monetary policy terminology, central bank regulations, and Feb 2026 political/economic transition brief.
            </p>
          </div>

          {/* Banking Terms */}
          <div className="space-y-4">
            <h3 className={`text-xs font-bold uppercase tracking-wider ${isLight ? 'text-emerald-800' : 'text-emerald-400'}`}>
              Key Banking Terms & Central Bank Definitions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BANKING_TERMS.map((term) => (
                <div key={term.id} className={`p-5 rounded-2xl border space-y-2 ${
                  isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
                }`}>
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold">{term.term}</h4>
                    {term.acronym && (
                      <span className={`text-xs font-extrabold px-2 py-0.5 rounded border ${
                        isLight ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-amber-950/60 text-amber-300 border-amber-800/60'
                      }`}>
                        {term.acronym}
                      </span>
                    )}
                  </div>
                  <p className={`text-xs font-semibold ${isLight ? 'text-emerald-800' : 'text-emerald-300'}`}>{term.shortDefinition}</p>
                  <p className={`text-xs leading-relaxed ${isLight ? 'text-stone-700' : 'text-zinc-300'}`}>{term.detailedExplanation}</p>
                  <div className={`pt-2 border-t ${isLight ? 'border-stone-200' : 'border-zinc-800'}`}>
                    <p className={`text-[11px] font-medium ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>
                      <span className="font-bold">Key Fact: </span>
                      {term.keyExamFact}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* GK Brief */}
          <div className="space-y-4 pt-4">
            <h3 className={`text-xs font-bold uppercase tracking-wider ${isLight ? 'text-amber-800' : 'text-amber-400'}`}>
              General Knowledge Bangladesh & Economic Brief (2026)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {GK_POINTS.map((gk) => (
                <div key={gk.id} className={`p-5 rounded-2xl border space-y-3 ${
                  isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
                }`}>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    isLight ? 'bg-[#e9e5d9] text-stone-700' : 'bg-[#25282d] text-zinc-300'
                  }`}>
                    {gk.category}
                  </span>
                  <h4 className="text-sm font-bold">{gk.title}</h4>
                  <ul className={`space-y-1.5 text-xs ${isLight ? 'text-stone-700' : 'text-zinc-300'}`}>
                    {gk.keyDetails.map((detail, i) => (
                      <li key={i} className="flex items-start space-x-1.5">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: TRANSLATION */}
      {activeTab === 'translation' && (
        <div className="space-y-6">
          <div className={`p-5 rounded-2xl border ${isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'}`}>
            <h2 className="text-lg font-bold mb-1">Bangla → English Translation Reps (20 Marks)</h2>
            <p className={`text-xs ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
              High-frequency bank written translation passages with sentence breakdowns and key vocabulary.
            </p>
          </div>

          <div className="space-y-6">
            {TRANSLATION_PASSAGES.map((passage) => (
              <div key={passage.id} className={`p-6 rounded-2xl border space-y-4 ${
                isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
              }`}>
                <h3 className={`text-lg font-bold pb-2 border-b ${isLight ? 'border-stone-200' : 'border-zinc-800'}`}>
                  {passage.title}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl border space-y-1 ${
                    isLight ? 'bg-[#f8f6f0] border-[#e2decb]' : 'bg-[#181a1d] border-[#2b2f35]'
                  }`}>
                    <p className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">Bangla Source Passage</p>
                    <p className="text-xs leading-relaxed font-serif">{passage.sourceText}</p>
                  </div>

                  <div className={`p-4 rounded-xl border space-y-1 ${
                    isLight ? 'bg-[#f8f6f0] border-[#e2decb]' : 'bg-[#181a1d] border-[#2b2f35]'
                  }`}>
                    <p className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400">English Translation</p>
                    <p className="text-xs leading-relaxed font-serif">{passage.targetTranslation}</p>
                  </div>
                </div>

                {/* Vocabulary Table */}
                <div className={`p-4 rounded-xl border space-y-2 ${
                  isLight ? 'bg-[#f4f0e6]/60 border-[#e2decb]' : 'bg-[#181a1d]/60 border-[#2b2f35]'
                }`}>
                  <span className={`text-xs font-bold ${isLight ? 'text-amber-800' : 'text-amber-400'}`}>Key Vocabulary:</span>
                  <div className="flex flex-wrap gap-2">
                    {passage.vocabularyList.map((vocab, i) => (
                      <span key={i} className={`text-xs border px-2.5 py-1 rounded-lg ${
                        isLight ? 'bg-[#ffffff] border-[#e2decb] text-stone-800' : 'bg-[#202327] border-[#31363c] text-zinc-200'
                      }`}>
                        <span className="font-bold text-emerald-700 dark:text-emerald-400">{vocab.word}</span> = {vocab.meaning}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

export default function SubjectsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400">Loading Subject Materials...</div>}>
      <SubjectsContent />
    </Suspense>
  );
}
