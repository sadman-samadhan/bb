'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CalendarDays, BookOpen, Layers, Calculator, Timer } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function BottomNav() {
  const pathname = usePathname();
  const { theme } = useTheme();

  const navItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: '10-Day Plan', href: '/plan', icon: CalendarDays },
    { name: 'Subjects', href: '/subjects', icon: BookOpen },
    { name: 'Math Bank', href: '/math', icon: Calculator },
    { name: 'Flashcards', href: '/flashcards', icon: Layers },
    { name: 'Practice', href: '/practice', icon: Timer },
  ];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-50 backdrop-blur-lg border-t py-1 sm:hidden transition-colors ${
      theme === 'warm-light'
        ? 'bg-[#f3f0e8]/95 border-[#e2decb] text-stone-600'
        : 'bg-[#1c1e22]/95 border-[#2d3137] text-zinc-400'
    }`}>
      <div className="flex items-center justify-around px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center py-1 px-2 rounded-lg transition-colors ${
                isActive
                  ? theme === 'warm-light'
                    ? 'text-emerald-800 font-bold scale-105'
                    : 'text-emerald-400 font-bold scale-105'
                  : theme === 'warm-light'
                    ? 'text-stone-500 hover:text-stone-800'
                    : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className="text-[10px] mt-0.5 tracking-tight">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
