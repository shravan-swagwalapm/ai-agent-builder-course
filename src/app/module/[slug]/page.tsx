'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { modules, getModuleBySlug, Module } from '@/data/course';
import { getTutorialByModuleId } from '@/data/tutorials';
import { useProgress } from '@/hooks/useProgress';
import TutorialSteps from '@/components/TutorialSteps';
import KnowledgeGraph from '@/components/KnowledgeGraph';
import ExerciseCard from '@/components/ExerciseCard';
import Quiz from '@/components/Quiz';
import Challenge from '@/components/Challenge';

type TabType = 'overview' | 'resources' | 'exercise' | 'quiz' | 'challenge';

export default function ModulePage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [module, setModule] = useState<Module | null>(null);
  
  const { 
    progress, 
    isLoaded, 
    startModule, 
    viewResource, 
    completeExercise, 
    completeQuiz,
    completeModule 
  } = useProgress();

  useEffect(() => {
    if (slug) {
      const found = getModuleBySlug(slug);
      if (found) {
        setModule(found);
        // For Module 7, default to challenge tab
        if (found.id === 7) {
          setActiveTab('challenge');
        }
      }
    }
  }, [slug]);

  // Start module tracking when page loads
  useEffect(() => {
    if (module && isLoaded) {
      startModule(module.id);
    }
  }, [module, isLoaded, startModule]);

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-cyan border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-text-secondary">Loading module...</p>
        </div>
      </div>
    );
  }

  // Check if this is Module 7 (Final Challenge)
  const isFinalChallenge = module.id === 7;

  const tutorialSteps = getTutorialByModuleId(module.id);
  const moduleProgress = progress.modules[module.id];
  const resourcesViewed = moduleProgress?.resourcesViewed || [];
  const exerciseCompleted = moduleProgress?.exerciseCompleted || false;
  const quizCompleted = moduleProgress?.quizCompleted || false;

  const prevModule = modules.find(m => m.id === module.id - 1);
  const nextModule = modules.find(m => m.id === module.id + 1);

  // Get completed tutorial steps from localStorage
  const getCompletedTutorialSteps = (): string[] => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`tutorial_${module.id}`);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  };

  const completedTutorialSteps = getCompletedTutorialSteps();
  const tutorialProgress = tutorialSteps.length > 0 
    ? Math.round((completedTutorialSteps.length / tutorialSteps.length) * 100)
    : 0;

  // Different tabs for Module 7 vs regular modules
  const tabs = isFinalChallenge ? [
    { id: 'challenge', label: 'Challenge', icon: '🏆' },
    { id: 'resources', label: 'Resources', icon: '📚', count: module.resources.length },
    { id: 'quiz', label: 'Quiz', icon: '✓', done: quizCompleted },
  ] : [
    { id: 'overview', label: 'Tutorial', icon: '📖', progress: `${tutorialProgress}%` },
    { id: 'resources', label: 'Knowledge Graph', icon: '🗺️', count: module.resources.length },
    { id: 'exercise', label: 'Exercise', icon: '💪', done: exerciseCompleted },
    { id: 'quiz', label: 'Quiz', icon: '✓', done: quizCompleted },
  ];

  const handleResourceView = (resourceId: string) => {
    viewResource(module.id, resourceId);
  };

  const handleExerciseComplete = () => {
    completeExercise(module.id);
  };

  const handleQuizComplete = (score: number) => {
    completeQuiz(module.id, score);
  };

  const handleTutorialStepComplete = (stepId: string) => {
    // Tutorial steps are tracked separately in localStorage
    // This callback is for any additional actions needed
    console.log(`Tutorial step ${stepId} completed`);
  };

  const handleMarkComplete = () => {
    completeModule(module.id);
  };

  const isModuleComplete = moduleProgress?.status === 'completed';

  return (
    <div className="min-h-screen pb-24">
      {/* Back Navigation */}
      <div className="max-w-6xl mx-auto px-6 pt-6">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-text-secondary hover:text-cyan transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Course
        </Link>
      </div>

      {/* Module Header */}
      <header className="max-w-6xl mx-auto px-6 pt-8 pb-12">
        <div className="flex items-start gap-6">
          {/* Module Icon */}
          <div className="hidden md:flex w-20 h-20 rounded-2xl glass items-center justify-center text-4xl shrink-0">
            {module.icon}
          </div>
          
          <div className="flex-1">
            {/* Module Number & Status */}
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 rounded-full bg-cyan/10 text-cyan text-sm font-medium">
                Module {module.id} of 7
              </span>
              {isModuleComplete && (
                <span className="px-3 py-1 rounded-full bg-emerald/10 text-emerald text-sm font-medium flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Completed
                </span>
              )}
            </div>

            {/* Title & Subtitle */}
            <h1 className="text-4xl md:text-5xl font-display font-bold text-text-primary mb-2">
              {module.title}
            </h1>
            <p className="text-xl text-cyan font-medium mb-4">{module.subtitle}</p>
            <p className="text-lg text-text-secondary max-w-3xl">{module.description}</p>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-text-muted">
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {module.duration}
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                {module.resources.length} Resources
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {module.quiz.length} Quiz Questions
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="max-w-6xl mx-auto px-6 mb-8">
        <div className="glass rounded-xl p-4">
          <div className="flex items-center justify-between mb-3 text-sm">
            <span className="text-text-secondary">Module Progress</span>
            <span className="text-cyan font-medium">
              Tutorial: {tutorialProgress}% • Resources: {resourcesViewed.length}/{module.resources.length}
            </span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-bar-fill"
              style={{ 
                width: `${Math.max(tutorialProgress, (resourcesViewed.length / module.resources.length) * 100)}%` 
              }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-6 mb-8">
        <div className="flex flex-wrap gap-2 p-1 glass rounded-xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all
                ${activeTab === tab.id 
                  ? 'bg-cyan/20 text-cyan' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                }
              `}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {tab.count && (
                <span className="px-1.5 py-0.5 rounded bg-white/10 text-xs">{tab.count}</span>
              )}
              {tab.done && (
                <svg className="w-4 h-4 text-emerald" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-6xl mx-auto px-6">
        {/* Challenge Tab - Only for Module 7 */}
        {activeTab === 'challenge' && isFinalChallenge && (
          <div className="animate-fade-in">
            <Challenge moduleId={module.id} />
          </div>
        )}

        {/* Overview Tab - Tutorial (for regular modules) */}
        {activeTab === 'overview' && !isFinalChallenge && (
          <div className="animate-fade-in">
            <TutorialSteps
              steps={tutorialSteps}
              moduleId={module.id}
              onStepComplete={handleTutorialStepComplete}
            />
          </div>
        )}

        {/* Resources Tab - Knowledge Graph for regular, simple list for Module 7 */}
        {activeTab === 'resources' && (
          <div className="animate-fade-in">
            {isFinalChallenge ? (
              // Simple resource list for Module 7
              <div className="space-y-4">
                <div className="mb-6">
                  <h3 className="text-2xl font-display font-semibold text-text-primary mb-2">
                    Reference Materials
                  </h3>
                  <p className="text-text-secondary">
                    Use these resources to help you complete the challenge.
                  </p>
                </div>
                {module.resources.map((resource) => (
                  <a
                    key={resource.id}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleResourceView(resource.id)}
                    className={`block p-4 rounded-xl border transition-all hover:translate-x-1 ${
                      resourcesViewed.includes(resource.id)
                        ? 'bg-emerald/5 border-emerald/30'
                        : 'bg-white/5 border-white/10 hover:border-cyan/30'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                        resource.type === 'video' ? 'bg-rose/20' :
                        resource.type === 'article' ? 'bg-cyan/20' :
                        resource.type === 'documentation' ? 'bg-violet/20' : 'bg-amber/20'
                      }`}>
                        {resource.type === 'video' ? '📺' :
                         resource.type === 'article' ? '📄' :
                         resource.type === 'documentation' ? '📚' : '🎮'}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className={`font-medium ${
                            resourcesViewed.includes(resource.id) ? 'text-emerald' : 'text-text-primary'
                          }`}>
                            {resource.title}
                          </h4>
                          {resourcesViewed.includes(resource.id) && (
                            <svg className="w-4 h-4 text-emerald" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <p className="text-sm text-text-muted">{resource.creator} • {resource.duration}</p>
                      </div>
                      <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <KnowledgeGraph
                resources={module.resources}
                moduleName={module.title}
                viewedResources={resourcesViewed}
                onView={handleResourceView}
              />
            )}
          </div>
        )}

        {/* Exercise Tab (not for Module 7) */}
        {activeTab === 'exercise' && !isFinalChallenge && (
          <div className="animate-fade-in">
            <ExerciseCard
              exercise={module.exercise}
              isCompleted={exerciseCompleted}
              onComplete={handleExerciseComplete}
            />
          </div>
        )}

        {/* Quiz Tab */}
        {activeTab === 'quiz' && (
          <div className="animate-fade-in">
            <Quiz
              questions={module.quiz}
              moduleId={module.id}
              isCompleted={quizCompleted}
              previousScore={moduleProgress?.quizScore}
              onComplete={handleQuizComplete}
            />
          </div>
        )}
      </div>

      {/* Mark Complete & Navigation */}
      <div className="max-w-6xl mx-auto px-6 mt-12">
        {/* Mark Complete Button */}
        {!isModuleComplete && (exerciseCompleted || quizCompleted) && (
          <div className="glass rounded-2xl p-6 mb-8 text-center">
            <p className="text-text-secondary mb-4">
              Ready to move on? Mark this module as complete.
            </p>
            <button onClick={handleMarkComplete} className="btn-primary">
              Mark Module Complete
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </button>
          </div>
        )}

        {/* Completion Celebration */}
        {isModuleComplete && (
          <div className="glass-strong rounded-2xl p-8 mb-8 text-center border border-emerald/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald/5 via-transparent to-cyan/5" />
            <div className="relative z-10">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-2xl font-display font-bold text-text-primary mb-2">
                Module Complete!
              </h3>
              <p className="text-text-secondary">
                Great work! You&apos;ve completed {module.title}. Keep the momentum going!
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between gap-4">
          {prevModule ? (
            <Link 
              href={`/module/${prevModule.slug}`}
              className="flex items-center gap-3 p-4 rounded-xl glass hover:bg-white/5 transition-colors group"
            >
              <svg className="w-5 h-5 text-text-muted group-hover:text-cyan transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <div className="text-left">
                <div className="text-xs text-text-muted">Previous</div>
                <div className="text-sm font-medium text-text-primary group-hover:text-cyan transition-colors">
                  {prevModule.title}
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextModule ? (
            <Link 
              href={`/module/${nextModule.slug}`}
              className="flex items-center gap-3 p-4 rounded-xl glass hover:bg-white/5 transition-colors group"
            >
              <div className="text-right">
                <div className="text-xs text-text-muted">Next</div>
                <div className="text-sm font-medium text-text-primary group-hover:text-cyan transition-colors">
                  {nextModule.title}
                </div>
              </div>
              <svg className="w-5 h-5 text-text-muted group-hover:text-cyan transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <Link 
              href="/"
              className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-cyan/20 to-violet/20 border border-cyan/30 hover:border-cyan/50 transition-colors group"
            >
              <div className="text-right">
                <div className="text-xs text-cyan">Course Complete!</div>
                <div className="text-sm font-medium text-text-primary">
                  Back to Course Home
                </div>
              </div>
              <svg className="w-5 h-5 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
