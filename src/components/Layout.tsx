import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, PenTool, Dumbbell, Trophy, Zap, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';
import { TimeDisplay } from './TimeDisplay';

const NAV_ITEMS = [
  { path: '/academy', label: 'Academy', icon: BookOpen },
  { path: '/sandbox', label: 'Sandbox', icon: PenTool },
  { path: '/training', label: 'Allenamento', icon: Dumbbell },
  { path: '/profile', label: 'Profilo', icon: Trophy },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { points, streak, updateStreak } = useStore();

  useEffect(() => {
    updateStreak();
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <Zap size={18} />
            </div>
            <span>IREB Master</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg transition-colors",
                  location.pathname.startsWith(item.path)
                    ? "bg-emerald-50 text-emerald-700 font-medium"
                    : "text-stone-600 hover:bg-stone-100"
                )}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Stats */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden lg:block">
              <TimeDisplay />
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full border border-amber-100">
              <Trophy size={14} />
              <span className="text-xs sm:text-sm font-bold">{points}</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-orange-50 text-orange-700 rounded-full border border-orange-100">
              <Zap size={14} />
              <span className="text-xs sm:text-sm font-bold">{streak}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav removed in favor of Bottom Tab Bar */}

      <main className="max-w-7xl mx-auto px-4 py-8 pb-32 md:pb-8">
        {children}
      </main>

      {/* Persistent Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-t border-stone-200 px-6 py-3 pb-8">
        <ul className="flex items-center justify-between">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    "flex flex-col items-center gap-1 transition-all duration-300",
                    isActive ? "text-emerald-600 scale-110" : "text-stone-400"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-xl transition-all",
                    isActive ? "bg-emerald-50" : "bg-transparent"
                  )}>
                    <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-wider",
                    isActive ? "opacity-100" : "opacity-0"
                  )}>
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
