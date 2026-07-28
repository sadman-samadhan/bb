'use client';

import React, { useState, useEffect } from 'react';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Award,
  CheckCircle2,
  FileText,
  Save,
  Check
} from 'lucide-react';

interface PromptPreset {
  id: string;
  name: string;
  subject: string;
  targetMarks: number;
  recommendedMinutes: number;
  targetWordCount: number;
  promptText: string;
}

const PRESETS: PromptPreset[] = [
  {
    id: 'p1',
    name: 'Focus Writing English (18 Mins)',
    subject: 'Focus Writing English',
    targetMarks: 30,
    recommendedMinutes: 18,
    targetWordCount: 350,
    promptText: 'Write a comprehensive focus essay on: "Controlling inflation through tight monetary policy: Challenges and trade-offs for Bangladesh Bank."'
  },
  {
    id: 'p2',
    name: 'Focus Writing Bangla (18 Mins)',
    subject: 'Focus Writing Bangla',
    targetMarks: 30,
    recommendedMinutes: 18,
    targetWordCount: 380,
    promptText: 'ফোকাস রাইটিং লিখুন: "বাংলাদেশের ব্যাংক খাতে খেলাপি ঋণ নিয়ন্ত্রণে আইনি ও প্রাতিষ্ঠানিক সংস্কারের গুরুত্ব।"'
  },
  {
    id: 'p3',
    name: 'Analytical Reasoning Essay (24 Mins)',
    subject: 'Analytical Reasoning',
    targetMarks: 40,
    recommendedMinutes: 24,
    targetWordCount: 420,
    promptText: 'Argumentative essay (40 Marks): "Bank mergers in Bangladesh: A necessity for systemic stability or a risk to healthy balance sheets? Take a clear position and argue with data."'
  },
  {
    id: 'p4',
    name: 'Bangla -> English Translation (12 Mins)',
    subject: 'Translation',
    targetMarks: 20,
    recommendedMinutes: 12,
    targetWordCount: 150,
    promptText: 'Translate the passage into English: "মূল্যস্ফীতি নিয়ন্ত্রণ এবং সামষ্টিক অর্থনৈতিক স্থিতিশীলতা বজায় রাখা বাংলাদেশ ব্যাংকের প্রধান লক্ষ্য। বিশ্ববাজারে জ্বালানি ও খাদ্যপণ্যের মূল্য বৃদ্ধির ফলে আমদানিজনিত মূল্যস্ফীতি বৃদ্ধি পেয়েছিল।"'
  }
];

export default function PracticePage() {
  const [selectedPreset, setSelectedPreset] = useState<PromptPreset>(PRESETS[0]);
  const [timeLeft, setTimeLeft] = useState<number>(PRESETS[0].recommendedMinutes * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [essayText, setEssayText] = useState<string>('');
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  useEffect(() => {
    let timer: any = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const selectPreset = (preset: PromptPreset) => {
    setSelectedPreset(preset);
    setTimeLeft(preset.recommendedMinutes * 60);
    setIsRunning(false);
    setEssayText('');
  };

  const resetTimer = () => {
    setTimeLeft(selectedPreset.recommendedMinutes * 60);
    setIsRunning(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const wordsCount = essayText.trim() ? essayText.trim().split(/\s+/).length : 0;

  const saveDraft = () => {
    localStorage.setItem(`bb_ad_essay_${selectedPreset.id}`, essayText);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-2">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
          <Timer className="w-3.5 h-3.5" />
          <span>Exam Time Discipline Suite</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Timed Writing Practice & Stopwatch
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Speed is the #1 reason candidates fail to reach 130+ marks. Practice writing directly under real exam countdown timers.
        </p>
      </div>

      {/* Preset Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => selectPreset(preset)}
            className={`p-4 rounded-xl border text-left transition-all ${
              selectedPreset.id === preset.id
                ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-lg shadow-cyan-500/10'
                : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <span className="text-[10px] font-bold text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded">
              {preset.subject}
            </span>
            <p className="text-xs font-bold text-white mt-1.5 truncate">{preset.name}</p>
            <p className="text-[10px] text-slate-400 mt-1">
              Target: {preset.targetMarks} Marks · ~{preset.targetWordCount} Words
            </p>
          </button>
        ))}
      </div>

      {/* Timer & Writing Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Timer Control Card */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider text-[10px]">Countdown Timer</span>
            
            <div className="text-center py-6 bg-slate-950 rounded-2xl border border-slate-800/80">
              <span className={`text-5xl sm:text-6xl font-black font-mono tracking-tight ${
                timeLeft < 180 ? 'text-rose-400 animate-pulse' : 'text-cyan-400'
              }`}>
                {formatTime(timeLeft)}
              </span>
              <p className="text-[10px] text-slate-500 mt-2">Recommended limit: {selectedPreset.recommendedMinutes} minutes</p>
            </div>

            {/* Timer Actions */}
            <div className="flex space-x-3">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                  isRunning
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                }`}
              >
                {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isRunning ? 'Pause Timer' : 'Start Timer'}</span>
              </button>

              <button
                onClick={resetTimer}
                className="px-4 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-xl text-xs font-bold"
                title="Reset Timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Stats Metrics */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Current Word Count:</span>
              <span className={`font-bold ${wordsCount >= selectedPreset.targetWordCount ? 'text-emerald-400' : 'text-amber-400'}`}>
                {wordsCount} / {selectedPreset.targetWordCount} words
              </span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-cyan-400 h-full transition-all duration-300"
                style={{ width: `${Math.min(100, (wordsCount / selectedPreset.targetWordCount) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Writing Canvas */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-4">
          
          {/* Prompt Header */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <span className="text-[10px] uppercase font-bold text-cyan-400">Current Essay Prompt</span>
            <p className="text-sm font-bold text-white leading-relaxed">{selectedPreset.promptText}</p>
          </div>

          {/* Text Area */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Type or paste your response below:</span>
              <button
                onClick={saveDraft}
                className="flex items-center space-x-1 text-xs text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                {savedSuccess ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                <span>{savedSuccess ? 'Draft Saved!' : 'Save Draft'}</span>
              </button>
            </div>

            <textarea
              value={essayText}
              onChange={(e) => setEssayText(e.target.value)}
              placeholder="Type your essay response here. Practice writing continuously without backspacing or redrafting..."
              className="w-full h-80 bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500 leading-relaxed font-serif resize-none"
            />
          </div>

        </div>

      </div>

    </div>
  );
}
