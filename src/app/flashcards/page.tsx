'use client';

import React, { useState } from 'react';
import { FLASHCARD_DECKS, Flashcard } from '@/data/flashcardData';
import {
  Layers,
  RotateCw,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Award
} from 'lucide-react';

export default function FlashcardsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  const categories = ['All', 'Bangla Grammar', 'Banking & Finance', 'English Grammar & Idioms', 'Economic Statistics'];

  const filteredDeck = selectedCategory === 'All'
    ? FLASHCARD_DECKS
    : FLASHCARD_DECKS.filter((card) => card.category === selectedCategory);

  const currentCard: Flashcard | undefined = filteredDeck[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredDeck.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredDeck.length) % filteredDeck.length);
  };

  const toggleMastered = (id: string) => {
    if (masteredIds.includes(id)) {
      setMasteredIds(masteredIds.filter((m) => m !== id));
    } else {
      setMasteredIds([...masteredIds, id]);
      handleNext();
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-2">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          <Layers className="w-3.5 h-3.5" />
          <span>Spaced Repetition Drill Decks</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Interactive Flashcard Decks
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Rapid drill for Bangla grammar rules, banking monetary terminology, English idioms, and 2026 economic figures.
        </p>
      </div>

      {/* Categories */}
      <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
              selectedCategory === cat
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                : 'bg-slate-900/70 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Deck Stats Bar */}
      <div className="flex items-center justify-between bg-slate-900/90 px-4 py-3 rounded-xl border border-slate-800 text-xs">
        <span className="text-slate-400">
          Card <strong className="text-white">{currentIndex + 1}</strong> of <strong className="text-white">{filteredDeck.length}</strong>
        </span>
        <span className="text-emerald-400 font-bold">
          Mastered: {masteredIds.length} cards
        </span>
      </div>

      {/* Flashcard Area */}
      {currentCard && (
        <div className="space-y-6">
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full min-h-[300px] sm:min-h-[340px] cursor-pointer perspective-1000 select-none"
          >
            <div
              className={`relative w-full h-full min-h-[300px] sm:min-h-[340px] rounded-3xl border border-slate-800 p-8 flex flex-col justify-between transition-all duration-500 transform-style-3d shadow-2xl ${
                isFlipped
                  ? 'bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-900 border-indigo-500/50'
                  : 'bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 hover:border-slate-700'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20">
                  {currentCard.category}
                </span>
                <span className="text-xs text-slate-500 font-semibold flex items-center space-x-1">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Click to flip ({isFlipped ? 'Answer View' : 'Question View'})</span>
                </span>
              </div>

              {/* Card Body */}
              <div className="my-auto py-6 text-center space-y-4">
                {!isFlipped ? (
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">Question / Prompt</p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
                      {currentCard.frontPrompt}
                    </h3>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Correct Answer</p>
                    <h3 className="text-xl sm:text-2xl font-black text-emerald-300 leading-relaxed">
                      {currentCard.backAnswer}
                    </h3>
                    {currentCard.explanation && (
                      <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed pt-2 border-t border-slate-800">
                        {currentCard.explanation}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Card Footer tags */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <div className="flex space-x-1.5">
                  {currentCard.tags.map((tag, i) => (
                    <span key={i} className="bg-slate-950 px-2 py-0.5 rounded text-[10px]">
                      #{tag}
                    </span>
                  ))}
                </div>
                {masteredIds.includes(currentCard.id) && (
                  <span className="text-emerald-400 font-bold text-xs flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mastered</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={handlePrev}
              className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-bold text-slate-300 flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={() => toggleMastered(currentCard.id)}
              className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                masteredIds.includes(currentCard.id)
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold shadow-lg shadow-emerald-500/20'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
              <span>{masteredIds.includes(currentCard.id) ? 'Unmark Mastered' : 'Mark as Mastered'}</span>
            </button>

            <button
              onClick={handleNext}
              className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-bold text-slate-300 flex items-center justify-center space-x-2"
            >
              <span>Next Card</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
