'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldAlert, Award, Clock, Sparkles, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
  const [daysLeft, setDaysLeft] = useState<number>(10);
  const [hoursLeft, setHoursLeft] = useState<number>(0);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const examDate = new Date('2026-08-07T10:00:00+06:00').getTime();
    
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = examDate - now;
      if (diff > 0) {
        setDaysLeft(Math.floor(diff / (1000 * 60 * 60 * 24)));
        setHoursLeft(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
      } else {
        setDaysLeft(0);
        setHoursLeft(0);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors ${
      theme === 'warm-light'
        ? 'bg-[#f3f0e8]/90 border-[#e2decb] text-stone-800'
        : 'bg-[#1c1e22]/90 border-[#2d3137] text-zinc-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Title */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
              theme === 'warm-light'
                ? 'bg-emerald-700 text-white'
                : 'bg-emerald-600 text-zinc-950'
            }`}>
              <ShieldAlert className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-base tracking-tight">
                  BB AD Sprint
                </span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                  theme === 'warm-light'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60'
                }`}>
                  Written 2026
                </span>
              </div>
              <p className={`text-[11px] hidden sm:block ${theme === 'warm-light' ? 'text-stone-500' : 'text-zinc-400'}`}>
                Bangladesh Bank Assistant Director Portal
              </p>
            </div>
          </Link>

          {/* Center Stats Badge */}
          <div className="hidden md:flex items-center space-x-4">
            <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs ${
              theme === 'warm-light'
                ? 'bg-[#e9e5d9] border-[#d8d3c3] text-stone-700'
                : 'bg-[#25282d] border-[#343840] text-zinc-300'
            }`}>
              <Award className="w-4 h-4 text-amber-500" />
              <span>Target Score:</span>
              <span className="font-bold text-amber-500">130+ / 200 Marks</span>
            </div>

            <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs ${
              theme === 'warm-light'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-emerald-950/40 border-emerald-800/40 text-emerald-300'
            }`}>
              <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Exam Countdown:</span>
              <span className="font-bold">
                {daysLeft}d {hoursLeft}h left
              </span>
            </div>
          </div>

          {/* Right Actions: Theme Toggle & Practice Timer */}
          <div className="flex items-center space-x-2">
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border text-xs font-semibold flex items-center space-x-1.5 transition-colors ${
                theme === 'warm-light'
                  ? 'bg-[#e9e5d9] hover:bg-[#ded9cb] border-[#d8d3c3] text-stone-700'
                  : 'bg-[#25282d] hover:bg-[#2d3137] border-[#343840] text-zinc-300'
              }`}
              title="Toggle Light / Dark Reading Mode"
            >
              {theme === 'warm-light' ? (
                <>
                  <Moon className="w-4 h-4 text-amber-600" />
                  <span className="hidden sm:inline">Dark Reading</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">Paper Reading</span>
                </>
              )}
            </button>

            <Link
              href="/practice"
              className={`flex items-center space-x-1.5 font-bold px-3 py-2 rounded-xl text-xs transition-transform hover:scale-105 active:scale-95 ${
                theme === 'warm-light'
                  ? 'bg-emerald-800 hover:bg-emerald-700 text-white shadow-sm'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-zinc-950 shadow-sm'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Practice Timer</span>
            </Link>

          </div>

        </div>
      </div>
    </header>
  );
}
