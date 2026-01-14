'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Calculate progress from localStorage
    if (typeof window !== 'undefined') {
      const completed = JSON.parse(localStorage.getItem('modulesCompleted') || '{}');
      const completedCount = Object.values(completed).filter(Boolean).length;
      setProgress((completedCount / 6) * 100);
    }
  }, [pathname]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'py-3 bg-deep/95 backdrop-blur-xl border-b border-white/5' 
          : 'py-5 bg-deep/80 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-3 group"
          >
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan to-violet flex items-center justify-center font-bold text-void text-lg">
                AI
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan to-violet opacity-50 blur-lg group-hover:opacity-80 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-semibold text-white text-sm leading-tight whitespace-nowrap">
                AI Agent Builder<span className="text-cyan">Course</span>
              </span>
              <span className="text-xs text-text-muted whitespace-nowrap">
                by Swag Wala PM
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/#modules" 
              className="text-sm text-text-secondary hover:text-cyan transition-colors"
            >
              Modules
            </Link>
            <Link 
              href="/#about" 
              className="text-sm text-text-secondary hover:text-cyan transition-colors"
            >
              About
            </Link>
            <a 
              href="https://www.youtube.com/@TheSwagWalaPM"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-secondary hover:text-cyan transition-colors"
            >
              YouTube
            </a>
          </nav>

          {/* Progress & CTA */}
          <div className="flex items-center gap-4">
            {progress > 0 && (
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-24 h-1.5 bg-subtle rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan to-violet rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-xs text-text-muted">
                  {Math.round(progress)}%
                </span>
              </div>
            )}
            <Link 
              href="/module/ai-agents-for-operators"
              className="btn-primary text-sm py-2 px-4"
            >
              {progress > 0 ? 'Continue' : 'Start Course'}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
