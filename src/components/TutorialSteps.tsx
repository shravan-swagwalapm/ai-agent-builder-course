'use client';

import { useState, useEffect } from 'react';
import { TutorialStep } from '@/data/tutorials';

interface TutorialStepsProps {
  steps: TutorialStep[];
  moduleId: number;
  onStepComplete: (stepId: string) => void;
}

export default function TutorialSteps({ steps, moduleId, onStepComplete }: TutorialStepsProps) {
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [expandedStep, setExpandedStep] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Load completed steps from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`tutorial_${moduleId}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        setCompletedSteps(parsed);
        // Set current step to first incomplete step
        const firstIncomplete = steps.findIndex(s => !parsed.includes(s.id));
        setCurrentStepIndex(firstIncomplete === -1 ? steps.length - 1 : firstIncomplete);
        setExpandedStep(steps[firstIncomplete === -1 ? steps.length - 1 : firstIncomplete]?.id || null);
      } else {
        setExpandedStep(steps[0]?.id || null);
      }
    }
  }, [moduleId, steps]);

  const isStepUnlocked = (index: number): boolean => {
    if (index === 0) return true;
    // Previous step must be completed
    return completedSteps.includes(steps[index - 1]?.id);
  };

  const isStepCompleted = (stepId: string): boolean => {
    return completedSteps.includes(stepId);
  };

  const handleCompleteStep = (stepId: string, index: number) => {
    if (!completedSteps.includes(stepId)) {
      const newCompleted = [...completedSteps, stepId];
      setCompletedSteps(newCompleted);
      localStorage.setItem(`tutorial_${moduleId}`, JSON.stringify(newCompleted));
      onStepComplete(stepId);
      
      // Auto-expand next step if available
      if (index < steps.length - 1) {
        setCurrentStepIndex(index + 1);
        setExpandedStep(steps[index + 1].id);
      }
    }
  };

  const copyPrompt = async (prompt: string) => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStepStatus = (step: TutorialStep, index: number) => {
    if (isStepCompleted(step.id)) return 'completed';
    if (!isStepUnlocked(index)) return 'locked';
    return 'available';
  };

  return (
    <div className="space-y-4">
      {/* Progress Overview */}
      <div className="glass rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-text-secondary">Tutorial Progress</h3>
          <span className="text-sm text-cyan font-medium">
            {completedSteps.length}/{steps.length} steps completed
          </span>
        </div>
        <div className="flex gap-1">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                isStepCompleted(step.id)
                  ? 'bg-emerald'
                  : isStepUnlocked(index)
                  ? 'bg-cyan/30'
                  : 'bg-subtle'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Steps */}
      {steps.map((step, index) => {
        const status = getStepStatus(step, index);
        const isExpanded = expandedStep === step.id;

        return (
          <div
            key={step.id}
            className={`rounded-2xl overflow-hidden transition-all duration-300 ${
              status === 'completed'
                ? 'border border-emerald/30 bg-emerald/5'
                : status === 'locked'
                ? 'border border-border bg-elevated/50 opacity-60'
                : 'border border-cyan/30 bg-gradient-to-br from-cyan/5 to-transparent'
            }`}
          >
            {/* Step Header */}
            <div
              className={`p-5 flex items-center gap-4 ${
                status !== 'locked' ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
              onClick={() => {
                if (status !== 'locked') {
                  setExpandedStep(isExpanded ? null : step.id);
                }
              }}
            >
              {/* Step Number */}
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                  status === 'completed'
                    ? 'bg-emerald/20 text-emerald'
                    : status === 'locked'
                    ? 'bg-subtle text-text-muted'
                    : 'bg-cyan/20 text-cyan'
                }`}
              >
                {status === 'completed' ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : status === 'locked' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>

              {/* Step Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className={`font-semibold ${
                    status === 'completed' ? 'text-emerald' : 
                    status === 'locked' ? 'text-text-muted' : 'text-text-primary'
                  }`}>
                    {step.title}
                  </h4>
                  {status === 'completed' && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald/20 text-emerald">
                      Completed
                    </span>
                  )}
                  {status === 'locked' && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-subtle text-text-muted">
                      Complete previous step to unlock
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-text-muted">
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {step.duration}
                  </span>
                  <span>Step {index + 1} of {steps.length}</span>
                </div>
              </div>

              {/* Expand Arrow */}
              {status !== 'locked' && (
                <svg
                  className={`w-5 h-5 text-text-muted transition-transform duration-300 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </div>

            {/* Step Content (Expanded) */}
            {isExpanded && status !== 'locked' && (
              <div className="px-5 pb-6 space-y-6 animate-fade-in">
                {/* Main Content */}
                <div className="prose prose-invert max-w-none">
                  <div 
                    className="text-text-secondary leading-relaxed"
                    dangerouslySetInnerHTML={{ 
                      __html: step.content
                        .replace(/\n\n/g, '</p><p class="mt-4">')
                        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-text-primary">$1</strong>')
                        .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-void text-cyan text-sm">$1</code>')
                        .replace(/^## (.*?)$/gm, '<h3 class="text-lg font-semibold text-text-primary mt-6 mb-3">$1</h3>')
                        .replace(/^### (.*?)$/gm, '<h4 class="text-base font-semibold text-text-primary mt-4 mb-2">$1</h4>')
                        .replace(/^- (.*?)$/gm, '<li class="ml-4">$1</li>')
                        .replace(/(<li.*?<\/li>\n?)+/g, '<ul class="space-y-1 my-3">$&</ul>')
                    }}
                  />
                </div>

                {/* Key Insight */}
                <div className="p-4 rounded-xl bg-violet/10 border border-violet/30">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">💡</span>
                    <div>
                      <h5 className="font-semibold text-violet mb-1">Key Insight</h5>
                      <p className="text-text-secondary text-sm">{step.keyInsight}</p>
                    </div>
                  </div>
                </div>

                {/* Example */}
                {step.example && (
                  <div className="p-4 rounded-xl bg-subtle border border-border">
                    <h5 className="font-semibold text-text-primary mb-3 flex items-center gap-2">
                      <span>📌</span> Example
                    </h5>
                    <div 
                      className="text-sm text-text-secondary"
                      dangerouslySetInnerHTML={{ 
                        __html: step.example
                          .replace(/\*\*(.*?)\*\*/g, '<strong class="text-text-primary">$1</strong>')
                          .replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-void text-cyan text-xs">$1</code>')
                          .replace(/\n/g, '<br/>')
                      }}
                    />
                  </div>
                )}

                {/* Try This */}
                {step.tryThis && (
                  <div className="p-4 rounded-xl bg-cyan/5 border border-cyan/30">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-semibold text-cyan flex items-center gap-2">
                        <span>🎯</span> Try This Now
                      </h5>
                      <button
                        onClick={() => copyPrompt(step.tryThis!.prompt)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          copied
                            ? 'bg-emerald/20 text-emerald'
                            : 'bg-cyan/20 text-cyan hover:bg-cyan/30'
                        }`}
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
                    <p className="text-sm text-text-secondary mb-3">{step.tryThis.instruction}</p>
                    <div className="p-3 rounded-lg bg-void border border-border font-mono text-sm text-text-secondary whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                      {step.tryThis.prompt}
                    </div>
                  </div>
                )}

                {/* Complete Step Button */}
                {!isStepCompleted(step.id) && (
                  <div className="pt-4 border-t border-border flex justify-between items-center">
                    <p className="text-sm text-text-muted">
                      Complete this step to unlock the next one
                    </p>
                    <button
                      onClick={() => handleCompleteStep(step.id, index)}
                      className="btn-primary"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Mark Complete
                    </button>
                  </div>
                )}

                {/* Already Completed */}
                {isStepCompleted(step.id) && index < steps.length - 1 && (
                  <div className="pt-4 border-t border-emerald/20 flex justify-end">
                    <button
                      onClick={() => {
                        setExpandedStep(steps[index + 1].id);
                      }}
                      className="btn-secondary text-emerald border-emerald/30 hover:bg-emerald/10"
                    >
                      Next Step
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* All Steps Completed */}
      {completedSteps.length === steps.length && (
        <div className="glass-strong rounded-2xl p-8 text-center border border-emerald/30">
          <div className="text-5xl mb-4">🎉</div>
          <h3 className="text-2xl font-display font-bold text-emerald mb-2">
            Tutorial Complete!
          </h3>
          <p className="text-text-secondary mb-4">
            You&apos;ve completed all {steps.length} steps. Head to the Exercise tab to practice what you learned.
          </p>
        </div>
      )}
    </div>
  );
}
