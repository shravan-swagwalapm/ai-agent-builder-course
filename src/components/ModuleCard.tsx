'use client';

import Link from 'next/link';
import { Module } from '@/data/course';

interface ModuleCardProps {
  module: Module;
  status: 'not-started' | 'in-progress' | 'completed';
  index: number;
}

export default function ModuleCard({ module, status, index }: ModuleCardProps) {
  const isFinalChallenge = module.id === 7;

  const accentColors = {
    cyan: 'from-cyan/20 to-cyan/5 border-cyan/30 hover:border-cyan/60',
    violet: 'from-violet/20 to-violet/5 border-violet/30 hover:border-violet/60',
    emerald: 'from-emerald/20 to-emerald/5 border-emerald/30 hover:border-emerald/60',
    amber: 'from-amber/20 to-amber/5 border-amber/30 hover:border-amber/60',
  };

  const statusBadge = {
    'not-started': {
      label: 'Not Started',
      icon: '○',
      class: 'bg-subtle text-text-muted border-border'
    },
    'in-progress': {
      label: 'In Progress',
      icon: '◐',
      class: 'bg-cyan/10 text-cyan border-cyan/30'
    },
    'completed': {
      label: 'Completed',
      icon: '●',
      class: 'bg-emerald/10 text-emerald border-emerald/30'
    }
  };

  const accentClass = accentColors[module.accentColor as keyof typeof accentColors] || accentColors.cyan;

  // Special styling for final challenge (Module 7)
  if (isFinalChallenge) {
    return (
      <Link href={`/module/${module.slug}`}>
        <div 
          className={`
            group relative p-6 rounded-2xl border-2 transition-all duration-500
            bg-gradient-to-br from-violet/30 via-cyan/10 to-violet/20 
            border-violet/50 hover:border-violet
            hover:translate-y-[-4px] hover:shadow-xl hover:shadow-violet/20
            cursor-pointer opacity-0 animate-fade-in-up
            md:col-span-2 lg:col-span-3
          `}
          style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 rounded-2xl bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvc3ZnPg==')] opacity-50" />
          
          {/* Final Challenge Badge */}
          <div className="absolute -top-3 left-6 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet to-cyan text-void text-xs font-bold uppercase tracking-wider">
            🏆 Final Challenge
          </div>

          {/* Status Badge */}
          <div className={`absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-medium border ${statusBadge[status].class}`}>
            <span className="mr-1">{statusBadge[status].icon}</span>
            {statusBadge[status].label}
          </div>

          <div className="relative flex flex-col md:flex-row md:items-center gap-6 pt-4">
            {/* Icon */}
            <div className="text-6xl md:text-7xl flex-shrink-0">{module.icon}</div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-display font-bold text-text-primary mb-2 group-hover:text-violet transition-colors">
                {module.title}
              </h3>
              <p className="text-lg text-violet font-medium mb-3">
                {module.subtitle}
              </p>
              <p className="text-text-secondary mb-4 max-w-2xl">
                {module.description}
              </p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {module.duration}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  {module.resources.length} Resources
                </span>
                <span className="px-2 py-0.5 rounded bg-violet/20 text-violet text-xs font-medium">
                  Capstone Project
                </span>
              </div>
            </div>

            {/* CTA Arrow */}
            <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-violet/20 text-violet group-hover:bg-violet group-hover:text-void transition-all">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Hover Glow */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet/20 to-cyan/10 blur-xl opacity-50" />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/module/${module.slug}`}>
      <div 
        className={`
          group relative p-6 rounded-2xl border transition-all duration-500
          bg-gradient-to-br ${accentClass}
          hover:translate-y-[-4px] hover:shadow-xl hover:shadow-black/20
          cursor-pointer opacity-0 animate-fade-in-up
        `}
        style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
      >
        {/* Module Number */}
        <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-elevated border border-border-bright flex items-center justify-center">
          <span className="text-sm font-bold text-text-secondary">{module.id}</span>
        </div>

        {/* Status Badge */}
        <div className={`absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-medium border ${statusBadge[status].class}`}>
          <span className="mr-1">{statusBadge[status].icon}</span>
          {statusBadge[status].label}
        </div>

        {/* Icon */}
        <div className="text-4xl mb-4">{module.icon}</div>

        {/* Content */}
        <h3 className="text-xl font-display font-semibold text-text-primary mb-1 group-hover:text-cyan transition-colors">
          {module.title}
        </h3>
        <p className="text-sm text-cyan/80 font-medium mb-3">
          {module.subtitle}
        </p>
        <p className="text-sm text-text-secondary line-clamp-2 mb-4">
          {module.description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-text-muted">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {module.duration}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            {module.resources.length} Resources
          </span>
        </div>

        {/* Hover Glow */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${accentClass} blur-xl opacity-30`} />
        </div>
      </div>
    </Link>
  );
}
