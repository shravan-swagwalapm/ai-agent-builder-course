'use client';

import { useState } from 'react';
import { Exercise } from '@/data/course';

interface ExerciseCardProps {
  exercise: Exercise;
  isCompleted?: boolean;
  onComplete?: () => void;
}

export default function ExerciseCard({ exercise, isCompleted = false, onComplete }: ExerciseCardProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(true);

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(exercise.starterPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`rounded-2xl overflow-hidden animate-fade-in-up ${
      isCompleted ? 'glass border border-emerald/30' : 'glass'
    }`}>
      {/* Header */}
      <div 
        className="p-6 flex items-start justify-between cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start gap-4">
          <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
            isCompleted 
              ? 'bg-emerald/20' 
              : 'bg-gradient-to-br from-violet to-cyan'
          }`}>
            {isCompleted ? (
              <svg className="w-6 h-6 text-emerald" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-void" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            )}
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-xl font-display font-bold text-text-primary">
                {exercise.title}
              </h3>
              {isCompleted && (
                <span className="px-2 py-0.5 rounded-full bg-emerald/10 text-emerald text-xs font-medium">
                  Completed
                </span>
              )}
            </div>
            <p className="text-text-secondary">
              {exercise.description}
            </p>
          </div>
        </div>
        <button className="p-2 text-text-muted hover:text-text-primary transition-colors">
          <svg 
            className={`w-5 h-5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Content */}
      {expanded && (
        <div className="px-6 pb-6 space-y-6 animate-fade-in">
          {/* Objective */}
          <div className="p-4 rounded-xl bg-cyan/5 border border-cyan/20">
            <h4 className="text-sm font-semibold text-cyan mb-1">🎯 Objective</h4>
            <p className="text-text-secondary">{exercise.objective}</p>
          </div>

          {/* Steps */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-3">Steps to Complete</h4>
            <ol className="space-y-2">
              {exercise.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-subtle flex items-center justify-center text-xs font-bold text-text-muted">
                    {index + 1}
                  </span>
                  <span className="text-text-secondary pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Starter Prompt */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-text-primary">Starter Prompt for Claude Code</h4>
              <button
                onClick={copyPrompt}
                className={`
                  flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium
                  transition-all duration-300
                  ${copied 
                    ? 'bg-emerald/10 text-emerald border border-emerald/30' 
                    : 'bg-subtle text-text-secondary hover:text-cyan border border-border hover:border-cyan/30'}
                `}
              >
                {copied ? (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    Copy Prompt
                  </>
                )}
              </button>
            </div>
            <div className="p-4 rounded-xl bg-void border border-border font-mono text-sm text-text-secondary whitespace-pre-wrap leading-relaxed">
              {exercise.starterPrompt}
            </div>
          </div>

          {/* Success Criteria */}
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-3">✓ Success Criteria</h4>
            <ul className="space-y-2">
              {exercise.successCriteria.map((criteria, index) => (
                <li key={index} className="flex items-start gap-2 text-text-secondary">
                  <svg className="flex-shrink-0 w-4 h-4 mt-0.5 text-emerald" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {criteria}
                </li>
              ))}
            </ul>
          </div>

          {/* Tips */}
          <div className="p-4 rounded-xl bg-amber/5 border border-amber/20">
            <h4 className="text-sm font-semibold text-amber mb-2">💡 Pro Tips</h4>
            <ul className="space-y-1">
              {exercise.tips.map((tip, index) => (
                <li key={index} className="text-sm text-text-secondary flex items-start gap-2">
                  <span className="text-amber">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Mark Complete Button */}
          {!isCompleted && onComplete && (
            <div className="pt-4 border-t border-border">
              <button
                onClick={onComplete}
                className="w-full btn-primary"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Mark Exercise Complete
              </button>
            </div>
          )}

          {/* Completed State */}
          {isCompleted && (
            <div className="pt-4 border-t border-emerald/20">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald/5">
                <svg className="w-6 h-6 text-emerald" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="font-medium text-emerald">Exercise Complete!</p>
                  <p className="text-sm text-text-secondary">Great work! Move on to the quiz to test your understanding.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
