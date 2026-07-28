'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { TEN_DAY_PLAN, DayPlan } from '@/data/planData';
import {
  CheckCircle2,
  Clock,
  ChevronRight,
  BookOpen,
  Calculator,
  Layers,
  Timer,
  Sparkles,
  Check
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function PlanPage() {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>([]);
  const { theme } = useTheme();
  const isLight = theme === 'warm-light';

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

  const toggleTask = (taskId: string) => {
    let updated: string[];
    if (completedTaskIds.includes(taskId)) {
      updated = completedTaskIds.filter((id) => id !== taskId);
    } else {
      updated = [...completedTaskIds, taskId];
    }
    setCompletedTaskIds(updated);
    localStorage.setItem('bb_ad_completed_tasks', JSON.stringify(updated));
  };

  const currentDayPlan: DayPlan = TEN_DAY_PLAN[selectedDayIndex];

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl border transition-colors ${
        isLight ? 'bg-[#ffffff] border-[#e2decb] text-stone-800' : 'bg-[#202327] border-[#31363c] text-zinc-100'
      }`}>
        <div>
          <div className={`inline-flex items-center space-x-2 text-xs font-semibold px-3 py-1 rounded-full border mb-2 ${
            isLight
              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
              : 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60'
          }`}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>Structured 10-Day Sprint</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Day-by-Day Written Exam Schedule
          </h1>
          <p className={`text-xs sm:text-sm mt-1 ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
            28 July – 6 August 2026 · Weekend block (31 July – 1 Aug) for full 2-hour mocks.
          </p>
        </div>

        <div className={`flex items-center space-x-3 px-4 py-3 rounded-xl border ${
          isLight ? 'bg-[#f4f0e6] border-[#e2decb]' : 'bg-[#181a1d] border-[#2b2f35]'
        }`}>
          <div className="text-right">
            <p className={`text-[10px] uppercase tracking-wider ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>Completed Tasks</p>
            <p className={`text-lg font-black ${isLight ? 'text-emerald-800' : 'text-emerald-400'}`}>
              {completedTaskIds.length} / {TEN_DAY_PLAN.reduce((acc, d) => acc + d.tasks.length, 0)}
            </p>
          </div>
          <div className={`w-9 h-9 rounded-full border flex items-center justify-center ${
            isLight ? 'bg-emerald-100 border-emerald-300 text-emerald-800' : 'bg-emerald-950/60 border-emerald-800 text-emerald-400'
          }`}>
            <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
          </div>
        </div>
      </div>

      {/* Day selector tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {TEN_DAY_PLAN.map((dayPlan, idx) => {
          const isSelected = selectedDayIndex === idx;
          const dayTaskIds = dayPlan.tasks.map((t) => t.id);
          const dayCompletedCount = dayTaskIds.filter((id) => completedTaskIds.includes(id)).length;
          const isFullyDone = dayCompletedCount === dayTaskIds.length && dayTaskIds.length > 0;

          return (
            <button
              key={dayPlan.day}
              onClick={() => setSelectedDayIndex(idx)}
              className={`flex-shrink-0 px-4 py-3 rounded-xl border text-left transition-all ${
                isSelected
                  ? isLight
                    ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                    : 'bg-emerald-950/80 border-emerald-600 text-emerald-300 shadow-sm'
                  : isLight
                    ? 'bg-[#ffffff] border-[#e2decb] text-stone-700 hover:bg-[#f4f0e6]'
                    : 'bg-[#202327] border-[#31363c] text-zinc-300 hover:bg-[#282c32]'
              }`}
            >
              <div className="flex items-center justify-between space-x-3">
                <span className="text-xs font-black">
                  DAY {dayPlan.day}
                </span>
                {dayPlan.isWeekend && (
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                    isLight ? 'bg-amber-100 text-amber-800' : 'bg-amber-950/60 text-amber-300'
                  }`}>
                    MOCK
                  </span>
                )}
              </div>
              <p className="text-xs font-bold mt-1 truncate max-w-[120px]">
                {dayPlan.dayOfWeek}
              </p>
              <div className="flex items-center justify-between text-[10px] opacity-75 mt-1 space-x-2">
                <span>{dayPlan.timeBudget}</span>
                {isFullyDone && <Check className="w-3.5 h-3.5 text-emerald-500" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Day View Card */}
      <div className={`border rounded-2xl p-6 space-y-6 ${
        isLight ? 'bg-[#ffffff] border-[#e2decb]' : 'bg-[#202327] border-[#31363c]'
      }`}>

        {/* Day Header Info */}
        <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b ${
          isLight ? 'border-stone-200' : 'border-zinc-800'
        }`}>
          <div>
            <div className="flex items-center space-x-3">
              <span className={`text-sm font-extrabold px-3 py-1 rounded-lg border ${
                isLight ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60'
              }`}>
                Day {currentDayPlan.day} of 10
              </span>
              <span className={`text-xs font-medium ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
                {currentDayPlan.dayOfWeek}, {currentDayPlan.date}
              </span>
              {currentDayPlan.isWeekend && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded border ${
                  isLight ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-amber-950/60 text-amber-300 border-amber-800/60'
                }`}>
                  Weekend Block (Heavy Practice)
                </span>
              )}
            </div>
            <h2 className="text-2xl font-bold mt-2">
              {currentDayPlan.title}
            </h2>
            <p className={`text-xs mt-1 ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
              Focus Area: <span className={isLight ? 'text-emerald-800 font-semibold' : 'text-emerald-400 font-semibold'}>{currentDayPlan.focusArea}</span>
            </p>
          </div>

          <div className={`flex items-center space-x-2 px-3 py-2 rounded-xl border self-start md:self-auto ${
            isLight ? 'bg-[#f4f0e6] border-[#e2decb]' : 'bg-[#181a1d] border-[#2b2f35]'
          }`}>
            <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-semibold">Time Budget:</span>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{currentDayPlan.timeBudget}</span>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          <h3 className={`text-xs font-bold uppercase tracking-wider ${isLight ? 'text-stone-500' : 'text-zinc-400'}`}>
            Actionable Sprint Tasks ({currentDayPlan.tasks.length})
          </h3>

          <div className="grid gap-4">
            {currentDayPlan.tasks.map((task) => {
              const isDone = completedTaskIds.includes(task.id);

              return (
                <div
                  key={task.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    isDone
                      ? isLight ? 'bg-[#f8f6f0] border-[#e2decb] opacity-80' : 'bg-[#181a1d] border-[#2b2f35] opacity-80'
                      : isLight ? 'bg-[#fbf9f5] border-[#e2decb] hover:border-[#d0cbb8]' : 'bg-[#1a1c20] border-[#2d3137] hover:border-[#383e46]'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    
                    {/* Checkbox */}
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`mt-1 flex-shrink-0 w-6 h-6 rounded-lg border flex items-center justify-center transition-colors ${
                        isDone
                          ? 'bg-emerald-700 border-emerald-600 text-white'
                          : isLight ? 'border-stone-400 text-transparent hover:border-emerald-700' : 'border-zinc-600 text-transparent hover:border-emerald-500'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </button>

                    {/* Task Content */}
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center space-x-2">
                          <span className={`text-sm font-bold ${isDone ? 'line-through opacity-60' : ''}`}>
                            {task.title}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                            isLight ? 'bg-[#e9e5d9] text-stone-700' : 'bg-[#25282d] text-zinc-300'
                          }`}>
                            {task.subject}
                          </span>
                        </div>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${
                          isLight ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-emerald-950/40 text-emerald-300 border-emerald-800/40'
                        }`}>
                          {task.duration}
                        </span>
                      </div>

                      <p className={`text-xs leading-relaxed ${isLight ? 'text-stone-700' : 'text-zinc-300'}`}>
                        {task.description}
                      </p>

                      {/* Checklist items */}
                      <ul className="space-y-1 pt-1">
                        {task.tasks.map((sub, i) => (
                          <li key={i} className={`text-xs flex items-start space-x-2 ${isLight ? 'text-stone-600' : 'text-zinc-400'}`}>
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">•</span>
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Direct Navigation Button based on actionType */}
                      <div className="pt-2">
                        {task.actionType === 'math' && (
                          <Link
                            href="/math"
                            className={`inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                              isLight ? 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100' : 'bg-amber-950/40 text-amber-300 border-amber-800/40 hover:bg-amber-900/40'
                            }`}
                          >
                            <Calculator className="w-3.5 h-3.5" />
                            <span>Open Written Math Solver Bank</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        )}
                        {task.actionType === 'writing' && (
                          <Link
                            href="/subjects?tab=focus-writing"
                            className={`inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                              isLight ? 'bg-teal-50 text-teal-900 border-teal-200 hover:bg-teal-100' : 'bg-teal-950/40 text-teal-300 border-teal-800/40 hover:bg-teal-900/40'
                            }`}
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Read Model Focus Essays & Statistics</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        )}
                        {task.actionType === 'grammar' && (
                          <Link
                            href="/subjects?tab=bangla-grammar"
                            className={`inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                              isLight ? 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100' : 'bg-rose-950/40 text-rose-300 border-rose-800/40 hover:bg-rose-900/40'
                            }`}
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Study Grammar Rules & Tables</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        )}
                        {task.actionType === 'banking' && (
                          <Link
                            href="/subjects?tab=banking-gk"
                            className={`inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                              isLight ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100' : 'bg-emerald-950/40 text-emerald-300 border-emerald-800/40 hover:bg-emerald-900/40'
                            }`}
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Study Banking Terms & Current GK</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        )}
                        {task.actionType === 'flashcards' && (
                          <Link
                            href="/flashcards"
                            className={`inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                              isLight ? 'bg-indigo-50 text-indigo-900 border-indigo-200 hover:bg-indigo-100' : 'bg-indigo-950/40 text-indigo-300 border-indigo-800/40 hover:bg-indigo-900/40'
                            }`}
                          >
                            <Layers className="w-3.5 h-3.5" />
                            <span>Launch Flashcards Deck</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        )}
                        {task.actionType === 'mock' && (
                          <Link
                            href="/practice"
                            className={`inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                              isLight ? 'bg-cyan-50 text-cyan-900 border-cyan-200 hover:bg-cyan-100' : 'bg-cyan-950/40 text-cyan-300 border-cyan-800/40 hover:bg-cyan-900/40'
                            }`}
                          >
                            <Timer className="w-3.5 h-3.5" />
                            <span>Open Timed Practice Suite</span>
                            <ChevronRight className="w-3 h-3" />
                          </Link>
                        )}
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
