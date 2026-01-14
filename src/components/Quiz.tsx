'use client';

import { useState, useEffect } from 'react';
import { QuizQuestion } from '@/data/course';

interface QuizProps {
  questions: QuizQuestion[];
  moduleId: number;
  isCompleted?: boolean;
  previousScore?: number;
  onComplete: (score: number) => void;
}

export default function Quiz({ questions, moduleId, isCompleted: propIsCompleted, previousScore, onComplete }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(propIsCompleted || false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [retakeMode, setRetakeMode] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  useEffect(() => {
    // Check if quiz was already completed via props or localStorage
    if (propIsCompleted && previousScore !== undefined) {
      setIsComplete(true);
      setScore(previousScore);
    } else if (typeof window !== 'undefined') {
      const quizCompleted = JSON.parse(localStorage.getItem('quizCompleted') || '{}');
      if (quizCompleted[moduleId]) {
        setIsComplete(true);
        setScore(quizCompleted[moduleId].score);
      }
    }
  }, [moduleId, propIsCompleted, previousScore]);

  const handleRetake = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsComplete(false);
    setAnswers({});
    setRetakeMode(true);
  };

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    const isCorrect = selectedAnswer === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: selectedAnswer
    }));
    
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // Quiz complete
      const finalScore = score + (selectedAnswer === currentQuestion.correctIndex ? 1 : 0);
      setIsComplete(true);
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        const quizCompleted = JSON.parse(localStorage.getItem('quizCompleted') || '{}');
        quizCompleted[moduleId] = {
          score: finalScore,
          total: questions.length,
          completedAt: new Date().toISOString()
        };
        localStorage.setItem('quizCompleted', JSON.stringify(quizCompleted));
      }
      
      onComplete(finalScore);
    }
  };

  if (isComplete && !retakeMode) {
    const finalScore = previousScore ?? (typeof window !== 'undefined' 
      ? JSON.parse(localStorage.getItem('quizCompleted') || '{}')[moduleId]?.score 
      : score) ?? score;
    const percentage = Math.round((finalScore / questions.length) * 100);
    
    return (
      <div className="glass rounded-2xl p-8 text-center animate-scale-in border border-emerald/30">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald to-cyan flex items-center justify-center">
          <svg className="w-10 h-10 text-void" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-display font-bold text-text-primary mb-2">
          Quiz Complete!
        </h3>
        <p className="text-text-secondary mb-6">
          You scored <span className="text-cyan font-bold">{finalScore}</span> out of <span className="font-bold">{questions.length}</span>
          <span className="block text-lg mt-2 text-emerald">{percentage}% correct</span>
        </p>
        <div className="text-sm text-text-muted mb-6">
          {percentage >= 80 
            ? "🎉 Excellent work! You've mastered this module."
            : percentage >= 60
            ? "👍 Good job! Review the explanations for questions you missed."
            : "📚 Consider reviewing the resources and trying again."}
        </div>
        <button
          onClick={handleRetake}
          className="btn-secondary"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {/* Progress Bar */}
      <div className="h-1 bg-subtle">
        <div 
          className="h-full bg-gradient-to-r from-cyan to-violet transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-6 md:p-8">
        {/* Question Header */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm text-text-muted">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <span className="text-sm text-cyan">
            Score: {score}/{currentIndex}
          </span>
        </div>

        {/* Scenario (if exists) */}
        {currentQuestion.scenario && (
          <div className="mb-4 p-4 rounded-xl bg-violet/10 border border-violet/20">
            <p className="text-sm text-violet">
              <span className="font-semibold">Scenario:</span> {currentQuestion.scenario}
            </p>
          </div>
        )}

        {/* Question */}
        <h3 className="text-lg md:text-xl font-display font-semibold text-text-primary mb-6">
          {currentQuestion.question}
        </h3>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === currentQuestion.correctIndex;
            
            let optionClass = 'quiz-option';
            if (showResult) {
              if (isCorrect) {
                optionClass += ' correct';
              } else if (isSelected && !isCorrect) {
                optionClass += ' incorrect';
              }
            } else if (isSelected) {
              optionClass += ' selected';
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={showResult}
                className={`${optionClass} w-full text-left flex items-start gap-3`}
              >
                <span className={`
                  flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold
                  ${showResult && isCorrect ? 'bg-emerald text-void border-emerald' : ''}
                  ${showResult && isSelected && !isCorrect ? 'bg-rose text-void border-rose' : ''}
                  ${!showResult && isSelected ? 'bg-cyan text-void border-cyan' : 'border-border'}
                `}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-sm md:text-base">{option}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation (shown after answer) */}
        {showResult && (
          <div className={`
            mb-6 p-4 rounded-xl border animate-fade-in
            ${selectedAnswer === currentQuestion.correctIndex 
              ? 'bg-emerald/10 border-emerald/30' 
              : 'bg-amber/10 border-amber/30'}
          `}>
            <p className="text-sm font-semibold mb-1">
              {selectedAnswer === currentQuestion.correctIndex ? '✓ Correct!' : '✗ Not quite'}
            </p>
            <p className="text-sm text-text-secondary">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-end">
          {!showResult ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className={`
                btn-primary
                ${selectedAnswer === null ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="btn-primary"
            >
              {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
