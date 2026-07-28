'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { TEN_DAY_PLAN } from '@/data/planData';
import { ECONOMIC_STATS } from '@/data/writingData';
import {
  CalendarDays,
  ChevronRight,
  Sparkles,
  BookOpen,
  Calculator,
  Layers,
  Timer,
  TrendingUp,
  FileText,
  Target,
  Award
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function Dashboard() {
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>([]);
  const { theme } = useTheme();

  useEffect(() => {
    const saved = localStorage.getItem('bb_ad_completed_tasks');
    if (saved) {
      try {
        setCompletedTaskIds(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const totalTasksCount = TEN_DAY_PLAN.reduce((acc, d) => acc + d.tasks.length, 0);
  const progressPercent = Math.round((completedTaskIds.length / totalTasksCount) * 100);

  const isLight = theme === 'warm-light';

  return (
    <div className="space-y-8">

      {/* Hero Sprint Banner */}
      <div className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 transition-colors ${
        isLight
          ? 'bg-[#f4f0e6] border-[#e2decb] text-stone-900'
          : 'bg-[#202327] border-[#31363c] text-zinc-100'
      }`}>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className={`inline-flex items-center space-x-2 text-xs font-semibold px-3 py-1 rounded-full border ${
              isLight
                ? 'bg-emerald-100/80 text-emerald-800 border-emerald-300'
                : 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60'
            }`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Job ID-302 · 108 Posts · 10-Day Written Sprint</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Bangladesh Bank AD <br className="hidden sm:inline" />
              <span className={isLight ? 'text-emerald-800' : 'text-emerald-400'}>
                Written Exam Study Portal
              </span>
            </h1>
            <p className={`text-sm leading-relaxed ${isLight ? 'text-stone-700' : 'text-zinc-300'}`}>
              Soft reading interface designed for long study sessions without eye strain. Covers all 9 written subjects (200 marks, 2 hours) with daily schedules, step-by-step math, and model essays.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/plan"
                className={`inline-flex items-center space-x-2 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-sm transition-transform hover:scale-105 ${
                  isLight
                    ? 'bg-emerald-800 hover:bg-emerald-700 text-white'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950'
                }`}
              >
                <CalendarDays className="w-4 h-4" />
                <span>Start 10-Day Plan</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/subjects"
                className={`inline-flex items-center space-x-2 font-semibold px-4 py-2.5 rounded-xl text-xs sm:text-sm border transition-colors ${
                  isLight
                    ? 'bg-[#e9e5d9] hover:bg-[#ded9cb] border-[#d8d3c3] text-stone-800'
                    : 'bg-[#282c32] hover:bg-[#31363e] border-[#383e47] text-zinc-200'
                }`}
              >
                <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Explore All Materials</span>
              </Link>
            </div>
          </div>

          {/* Target Score Card */}
          <div className={`border rounded-2xl p-5 md:w-80 flex flex-col space-y-4 shadow-sm ${
            isLight
              ? 'bg-[#ffffff] border-[#e2decb]'
              : 'bg-[#181a1d] border-[#2d3137]'
          }`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>Exam Date</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded border ${
                isLight
                  ? 'bg-amber-100 text-amber-800 border-amber-300'
                  : 'bg-amber-950/60 text-amber-300 border-amber-800/60'
              }`}>
                Friday, 7 Aug 2026
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className={isLight ? 'text-stone-700' : 'text-zinc-300'}>Overall Progress</span>
                <span className={isLight ? 'text-emerald-800 font-bold' : 'text-emerald-400 font-bold'}>
                  {completedTaskIds.length}/{totalTasksCount} tasks ({progressPercent}%)
                </span>
              </div>
              <div className={`w-full h-2 rounded-full overflow-hidden ${isLight ? 'bg-stone-200' : 'bg-zinc-800'}`}>
                <div
                  className={`h-full transition-all duration-500 ${isLight ? 'bg-emerald-700' : 'bg-emerald-400'}`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className={`grid grid-cols-2 gap-3 pt-1 border-t ${isLight ? 'border-stone-200' : 'border-zinc-800'}`}>
              <div className={`p-2.5 rounded-xl border ${isLight ? 'bg-[#f4f0e6] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'}`}>
                <p className={`text-[10px] ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>Target Score</p>
                <p className={`text-lg font-black ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>130+ / 200</p>
              </div>
              <div className={`p-2.5 rounded-xl border ${isLight ? 'bg-[#f4f0e6] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'}`}>
                <p className={`text-[10px] ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>Duration</p>
                <p className={`text-lg font-black ${isLight ? 'text-emerald-800' : 'text-emerald-400'}`}>120 Mins</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <div>
        <h2 className="text-base font-bold mb-3 flex items-center space-x-2">
          <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Core Study Modules</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          
          <Link
            href="/plan"
            className={`group p-4 rounded-2xl border transition-all flex flex-col items-center text-center space-y-2 ${
              isLight
                ? 'bg-[#ffffff] hover:bg-[#f4f0e6] border-[#e2decb] text-stone-800'
                : 'bg-[#202327] hover:bg-[#282c32] border-[#31363c] text-zinc-200'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
              isLight ? 'bg-emerald-100 text-emerald-800' : 'bg-emerald-950/60 text-emerald-400'
            }`}>
              <CalendarDays className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold">10-Day Plan</span>
            <span className={`text-[10px] ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>Daily Schedule</span>
          </Link>

          <Link
            href="/subjects"
            className={`group p-4 rounded-2xl border transition-all flex flex-col items-center text-center space-y-2 ${
              isLight
                ? 'bg-[#ffffff] hover:bg-[#f4f0e6] border-[#e2decb] text-stone-800'
                : 'bg-[#202327] hover:bg-[#282c32] border-[#31363c] text-zinc-200'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
              isLight ? 'bg-teal-100 text-teal-800' : 'bg-teal-950/60 text-teal-400'
            }`}>
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold">Focus Essays</span>
            <span className={`text-[10px] ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>Eng & Bangla</span>
          </Link>

          <Link
            href="/math"
            className={`group p-4 rounded-2xl border transition-all flex flex-col items-center text-center space-y-2 ${
              isLight
                ? 'bg-[#ffffff] hover:bg-[#f4f0e6] border-[#e2decb] text-stone-800'
                : 'bg-[#202327] hover:bg-[#282c32] border-[#31363c] text-zinc-200'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
              isLight ? 'bg-amber-100 text-amber-800' : 'bg-amber-950/60 text-amber-400'
            }`}>
              <Calculator className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold">Math Solver</span>
            <span className={`text-[10px] ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>20+ Solutions</span>
          </Link>

          <Link
            href="/subjects?tab=bangla-grammar"
            className={`group p-4 rounded-2xl border transition-all flex flex-col items-center text-center space-y-2 ${
              isLight
                ? 'bg-[#ffffff] hover:bg-[#f4f0e6] border-[#e2decb] text-stone-800'
                : 'bg-[#202327] hover:bg-[#282c32] border-[#31363c] text-zinc-200'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
              isLight ? 'bg-rose-100 text-rose-800' : 'bg-rose-950/60 text-rose-400'
            }`}>
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold">Bangla Grammar</span>
            <span className={`text-[10px] ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>কারক, সমাস, সন্ধি</span>
          </Link>

          <Link
            href="/flashcards"
            className={`group p-4 rounded-2xl border transition-all flex flex-col items-center text-center space-y-2 ${
              isLight
                ? 'bg-[#ffffff] hover:bg-[#f4f0e6] border-[#e2decb] text-stone-800'
                : 'bg-[#202327] hover:bg-[#282c32] border-[#31363c] text-zinc-200'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
              isLight ? 'bg-indigo-100 text-indigo-800' : 'bg-indigo-950/60 text-indigo-400'
            }`}>
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold">Flashcards</span>
            <span className={`text-[10px] ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>Spaced Drill</span>
          </Link>

          <Link
            href="/practice"
            className={`group p-4 rounded-2xl border transition-all flex flex-col items-center text-center space-y-2 ${
              isLight
                ? 'bg-[#ffffff] hover:bg-[#f4f0e6] border-[#e2decb] text-stone-800'
                : 'bg-[#202327] hover:bg-[#282c32] border-[#31363c] text-zinc-200'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
              isLight ? 'bg-cyan-100 text-cyan-800' : 'bg-cyan-950/60 text-cyan-400'
            }`}>
              <Timer className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold">Practice Suite</span>
            <span className={`text-[10px] ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>Timed Essay</span>
          </Link>

        </div>
      </div>

      {/* Economic Statistics Ticker */}
      <div className={`border rounded-2xl p-5 space-y-3 ${
        isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-sm font-bold">Must-Quote Economic & Banking Data (2026)</h3>
          </div>
          <span className={`text-[10px] px-2 py-0.5 rounded ${isLight ? 'bg-stone-100 text-stone-600' : 'bg-zinc-800 text-zinc-400'}`}>
            Updated for Written Paper
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {ECONOMIC_STATS.slice(0, 4).map((stat, idx) => (
            <div key={idx} className={`p-3 rounded-xl border space-y-1 ${
              isLight ? 'bg-[#f8f6f0] border-[#e5e2d9]' : 'bg-[#181a1d] border-[#2b2f35]'
            }`}>
              <p className={`text-[11px] font-medium truncate ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>{stat.indicator}</p>
              <p className={`text-base font-extrabold ${isLight ? 'text-emerald-800' : 'text-emerald-400'}`}>{stat.value}</p>
              <p className={`text-[10px] truncate ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>{stat.source}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Syllabus Breakdown Table */}
      <div className={`border rounded-2xl p-5 sm:p-6 space-y-4 ${
        isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold flex items-center space-x-2">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Official Written Syllabus & 130+ Target Strategy</span>
            </h3>
            <p className={`text-xs mt-0.5 ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>
              200 Marks Total · 120 Minutes (36 sec/mark) · Subjective Scoring
            </p>
          </div>
          <span className={`self-start sm:self-auto text-xs font-semibold px-3 py-1 rounded-full border ${
            isLight
              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
              : 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60'
          }`}>
            Sprint Priority: High-Weight Essays (100 Marks)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className={`border-b uppercase text-[10px] tracking-wider ${
                isLight ? 'border-stone-200 text-stone-500' : 'border-zinc-800 text-zinc-400'
              }`}>
                <th className="py-2.5 px-3">#</th>
                <th className="py-2.5 px-3">Subject Section</th>
                <th className="py-2.5 px-3 text-center">Marks</th>
                <th className="py-2.5 px-3 text-center">Time Budget</th>
                <th className="py-2.5 px-3 text-center">Target</th>
                <th className="py-2.5 px-3">Sprint Action Strategy</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isLight ? 'divide-stone-200 text-stone-800' : 'divide-zinc-800 text-zinc-200'}`}>
              <tr>
                <td className="py-3 px-3 font-bold opacity-60">1</td>
                <td className="py-3 px-3 font-semibold">Focus Writing in English</td>
                <td className="py-3 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">30</td>
                <td className="py-3 px-3 text-center opacity-70">18 min</td>
                <td className="py-3 px-3 text-center font-bold text-amber-600 dark:text-amber-400">21 - 23</td>
                <td className="py-3 px-3 opacity-90">Outline 1 min, quote 2 stats, 350 words fast.</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold opacity-60">2</td>
                <td className="py-3 px-3 font-semibold">Focus Writing in Bangla</td>
                <td className="py-3 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">30</td>
                <td className="py-3 px-3 text-center opacity-70">18 min</td>
                <td className="py-3 px-3 text-center font-bold text-amber-600 dark:text-amber-400">16 - 19</td>
                <td className="py-3 px-3 opacity-90">Highest risk area — prioritize 4 model essays.</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold opacity-60">3</td>
                <td className="py-3 px-3 font-semibold">Analytical & Argumentative Writing</td>
                <td className="py-3 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">40</td>
                <td className="py-3 px-3 text-center opacity-70">24 min</td>
                <td className="py-3 px-3 text-center font-bold text-amber-600 dark:text-amber-400">27 - 30</td>
                <td className="py-3 px-3 opacity-90">Biggest section — practice Thesis-Rebuttal structure.</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold opacity-60">4</td>
                <td className="py-3 px-3 font-semibold">Mathematics (SSC Level)</td>
                <td className="py-3 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">30</td>
                <td className="py-3 px-3 text-center opacity-70">18 min</td>
                <td className="py-3 px-3 text-center font-bold text-amber-600 dark:text-amber-400">26 - 28</td>
                <td className="py-3 px-3 opacity-90">Format refresh only — solve 20 written past problems.</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold opacity-60">5</td>
                <td className="py-3 px-3 font-semibold">Bangla → English Translation</td>
                <td className="py-3 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">20</td>
                <td className="py-3 px-3 text-center opacity-70">12 min</td>
                <td className="py-3 px-3 text-center font-bold text-amber-600 dark:text-amber-400">13 - 15</td>
                <td className="py-3 px-3 opacity-90">Practice economic news passages & key terms.</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold opacity-60">6</td>
                <td className="py-3 px-3 font-semibold">English Language Proficiency</td>
                <td className="py-3 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">20</td>
                <td className="py-3 px-3 text-center opacity-70">12 min</td>
                <td className="py-3 px-3 text-center font-bold text-amber-600 dark:text-amber-400">15 - 17</td>
                <td className="py-3 px-3 opacity-90">Rule review: Right forms of verbs, Transformation.</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold opacity-60">7</td>
                <td className="py-3 px-3 font-semibold">Bangla Grammar (কারক, সমাস, বানান)</td>
                <td className="py-3 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">10</td>
                <td className="py-3 px-3 text-center opacity-70">6 min</td>
                <td className="py-3 px-3 text-center font-bold text-amber-600 dark:text-amber-400">7 - 8</td>
                <td className="py-3 px-3 opacity-90">Fixed list — crammable rules & spellings.</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold opacity-60">8</td>
                <td className="py-3 px-3 font-semibold">Financial & Banking Knowledge</td>
                <td className="py-3 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">10</td>
                <td className="py-3 px-3 text-center opacity-70">6 min</td>
                <td className="py-3 px-3 text-center font-bold text-amber-600 dark:text-amber-400">7 - 8</td>
                <td className="py-3 px-3 opacity-90">Monetary policy tools, Repo rate 10%, NPLs, Basel III.</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold opacity-60">9</td>
                <td className="py-3 px-3 font-semibold">General Knowledge</td>
                <td className="py-3 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">10</td>
                <td className="py-3 px-3 text-center opacity-70">6 min</td>
                <td className="py-3 px-3 text-center font-bold text-amber-600 dark:text-amber-400">7 - 8</td>
                <td className="py-3 px-3 opacity-90">Feb 2026 election, Tarique Rahman cabinet, Governor.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
