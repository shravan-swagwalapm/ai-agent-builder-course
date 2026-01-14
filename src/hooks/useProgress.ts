'use client';

import { useState, useEffect, useCallback } from 'react';

export interface ModuleProgress {
  moduleId: number;
  status: 'not-started' | 'in-progress' | 'completed';
  resourcesViewed: string[];
  exerciseCompleted: boolean;
  quizCompleted: boolean;
  quizScore?: number;
  startedAt?: string;
  completedAt?: string;
}

export interface CourseProgress {
  modules: Record<number, ModuleProgress>;
  totalCompleted: number;
  currentModule: number;
  lastUpdated: string;
}

const defaultProgress: CourseProgress = {
  modules: {},
  totalCompleted: 0,
  currentModule: 1,
  lastUpdated: new Date().toISOString(),
};

export function useProgress() {
  const [progress, setProgress] = useState<CourseProgress>(defaultProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('courseProgress');
      if (saved) {
        try {
          setProgress(JSON.parse(saved));
        } catch (e) {
          console.error('Failed to parse progress:', e);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  // Save progress to localStorage whenever it changes
  const saveProgress = useCallback((newProgress: CourseProgress) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('courseProgress', JSON.stringify({
        ...newProgress,
        lastUpdated: new Date().toISOString(),
      }));
    }
  }, []);

  // Get module status
  const getModuleStatus = useCallback((moduleId: number): 'not-started' | 'in-progress' | 'completed' => {
    const moduleProgress = progress.modules[moduleId];
    if (!moduleProgress) return 'not-started';
    return moduleProgress.status;
  }, [progress]);

  // Start a module
  const startModule = useCallback((moduleId: number) => {
    setProgress(prev => {
      const existing = prev.modules[moduleId];
      if (existing?.status === 'completed') return prev;
      
      const newProgress = {
        ...prev,
        currentModule: moduleId,
        modules: {
          ...prev.modules,
          [moduleId]: {
            moduleId,
            status: 'in-progress' as const,
            resourcesViewed: existing?.resourcesViewed || [],
            exerciseCompleted: existing?.exerciseCompleted || false,
            quizCompleted: existing?.quizCompleted || false,
            startedAt: existing?.startedAt || new Date().toISOString(),
          },
        },
      };
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress]);

  // Mark resource as viewed
  const viewResource = useCallback((moduleId: number, resourceId: string) => {
    setProgress(prev => {
      const existing = prev.modules[moduleId] || {
        moduleId,
        status: 'in-progress',
        resourcesViewed: [],
        exerciseCompleted: false,
        quizCompleted: false,
        startedAt: new Date().toISOString(),
      };

      if (existing.resourcesViewed.includes(resourceId)) return prev;

      const newProgress = {
        ...prev,
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...existing,
            status: 'in-progress' as const,
            resourcesViewed: [...existing.resourcesViewed, resourceId],
          },
        },
      };
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress]);

  // Complete exercise
  const completeExercise = useCallback((moduleId: number) => {
    setProgress(prev => {
      const existing = prev.modules[moduleId];
      if (!existing) return prev;

      const newProgress = {
        ...prev,
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...existing,
            exerciseCompleted: true,
          },
        },
      };
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress]);

  // Complete quiz
  const completeQuiz = useCallback((moduleId: number, score: number) => {
    setProgress(prev => {
      const existing = prev.modules[moduleId];
      if (!existing) return prev;

      // Check if module should be marked complete
      const isComplete = existing.exerciseCompleted;
      
      const newModuleProgress: ModuleProgress = {
        ...existing,
        quizCompleted: true,
        quizScore: score,
        status: isComplete ? 'completed' : 'in-progress',
        completedAt: isComplete ? new Date().toISOString() : undefined,
      };

      const newModules = {
        ...prev.modules,
        [moduleId]: newModuleProgress,
      };

      const totalCompleted = Object.values(newModules).filter(m => m.status === 'completed').length;

      const newProgress = {
        ...prev,
        modules: newModules,
        totalCompleted,
      };
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress]);

  // Complete module manually
  const completeModule = useCallback((moduleId: number) => {
    setProgress(prev => {
      const existing = prev.modules[moduleId] || {
        moduleId,
        status: 'in-progress',
        resourcesViewed: [],
        exerciseCompleted: false,
        quizCompleted: false,
        startedAt: new Date().toISOString(),
      };

      const newModules = {
        ...prev.modules,
        [moduleId]: {
          ...existing,
          status: 'completed' as const,
          completedAt: new Date().toISOString(),
        },
      };

      const totalCompleted = Object.values(newModules).filter(m => m.status === 'completed').length;

      const newProgress = {
        ...prev,
        modules: newModules,
        totalCompleted,
        currentModule: moduleId < 6 ? moduleId + 1 : moduleId,
      };
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress]);

  // Reset progress
  const resetProgress = useCallback(() => {
    const newProgress = { ...defaultProgress };
    setProgress(newProgress);
    saveProgress(newProgress);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('quizCompleted');
    }
  }, [saveProgress]);

  return {
    progress,
    isLoaded,
    getModuleStatus,
    startModule,
    viewResource,
    completeExercise,
    completeQuiz,
    completeModule,
    resetProgress,
  };
}
