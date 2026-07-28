'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'warm-dark' | 'warm-light';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'warm-dark',
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('warm-dark');

  useEffect(() => {
    const saved = localStorage.getItem('bb_ad_theme') as Theme;
    if (saved === 'warm-light' || saved === 'warm-dark') {
      setTheme(saved);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'warm-dark' ? 'warm-light' : 'warm-dark';
    setTheme(nextTheme);
    localStorage.setItem('bb_ad_theme', nextTheme);
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'warm-light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme === 'warm-light' ? 'bg-[#fbf9f5] text-stone-800' : 'bg-[#181a1d] text-zinc-200'}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
