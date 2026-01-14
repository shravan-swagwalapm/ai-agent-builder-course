'use client';

import Link from 'next/link';
import { modules, courseMetadata } from '@/data/course';
import ModuleCard from '@/components/ModuleCard';
import { useProgress } from '@/hooks/useProgress';

export default function Home() {
  const { progress, isLoaded, getModuleStatus } = useProgress();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-3s' }} />
        
        <div className="max-w-6xl mx-auto px-6">
          {/* Main Headline */}
          <div className="text-center mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-[1.1]">
              <span className="text-text-primary">Build </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan via-cyan to-violet">
                AI Agents
              </span>
              <br />
              <span className="text-text-primary">with Claude Code</span>
            </h1>
          </div>

          {/* Author Attribution - Prominent below heading */}
          <div className="text-center mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            <p className="text-lg text-text-muted mb-2">A course by</p>
            <p className="text-2xl md:text-3xl font-display font-semibold">
              <span className="text-text-primary">Shravan Tickoo </span>
              <span className="text-text-muted">aka </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-violet">Swag Wala PM</span>
            </p>
          </div>

          {/* Subheadline */}
          <div className="text-center mb-10 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              <span className="text-cyan font-medium">No coding required.</span> A hands-on course that transforms 
              non-technical professionals into AI agent builders.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            <Link href="/module/ai-agents-for-operators" className="btn-primary text-lg">
              Start Learning
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="#about" className="btn-secondary text-lg">
              How it Works
            </Link>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
            {[
              { value: '7', label: 'Modules', icon: '📚' },
              { value: '15+', label: 'Hours', icon: '⏱️' },
              { value: '30+', label: 'Resources', icon: '🔗' },
              { value: '1', label: 'Powerful Agent', icon: '🚀' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 md:p-6 rounded-xl glass border border-white/5">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-display font-bold text-cyan mb-1">{stat.value}</div>
                <div className="text-sm text-text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progress Bar (if user has started) */}
      {isLoaded && progress.totalCompleted > 0 && (
        <section className="max-w-6xl mx-auto px-6 mb-12">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-display font-semibold text-text-primary">Your Progress</h3>
                <p className="text-sm text-text-muted">
                  {progress.totalCompleted}/7 modules completed
                </p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-cyan">
                  {Math.round((progress.totalCompleted / 7) * 100)}%
                </span>
              </div>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${(progress.totalCompleted / 7) * 100}%` }}
              >
                {progress.totalCompleted < 7 && <div className="progress-bar-glow" />}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Modules Section */}
      <section id="modules" className="max-w-6xl mx-auto px-6 pb-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            Course Modules
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            Master AI agent building through 6 structured modules, then prove your skills in the Final Challenge.
          </p>
        </div>

        {/* Core Modules Grid (1-6) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.filter(m => m.id <= 6).map((module, index) => (
            <ModuleCard
              key={module.id}
              module={module}
              status={isLoaded ? getModuleStatus(module.id) : 'not-started'}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* Final Challenge - Module 7 (Separate Section Below) */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet/10 border border-violet/30 text-violet text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-violet rounded-full animate-pulse" />
            Final Challenge
          </div>
          <h3 className="text-2xl font-display font-bold text-text-primary">
            Test Your Skills
          </h3>
        </div>
        
        {/* Module 7 Card */}
        {modules.filter(m => m.id === 7).map((module) => (
          <ModuleCard
            key={module.id}
            module={module}
            status={isLoaded ? getModuleStatus(module.id) : 'not-started'}
            index={6}
          />
        ))}
      </section>

      {/* About Section */}
      <section id="about" className="py-24 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Problem */}
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose/10 border border-rose/30 text-rose text-sm mb-6">
                <span>⚠️</span>
                <span>The Problem</span>
              </div>
              <h3 className="text-3xl font-display font-bold text-text-primary mb-6">
                You want to build AI agents, but...
              </h3>
              <ul className="space-y-4">
                {[
                  'Blocked by coding fear — you think you need to be a developer',
                  'Drowned in technical tutorials that assume prior knowledge',
                  'Don\'t know what tools to trust or where to start',
                  'Feel like AI automation is "not for people like you"'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-text-secondary">
                    <span className="text-rose mt-1">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Solution */}
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald/10 border border-emerald/30 text-emerald text-sm mb-6">
                <span>✨</span>
                <span>The Solution</span>
              </div>
              <h3 className="text-3xl font-display font-bold text-text-primary mb-6">
                This course gives you a clear path
              </h3>
              <ul className="space-y-4">
                {[
                  'Non-technical, deep, hands-on learning path',
                  'Concepts first, then confidence through doing',
                  'Premium, modern experience that feels 2027',
                  'End with a REAL shipped agent — not toy-grade'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-text-secondary">
                    <span className="text-emerald mt-1">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-24 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-display font-bold text-text-primary mb-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            Built for Non-Technical Professionals
          </h3>
          <p className="text-text-secondary mb-12 max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            If you can use Google Docs, you can build AI agents. This course is designed for:
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
            {courseMetadata.targetAudience.map((audience, i) => (
              <div key={i} className="px-6 py-3 rounded-full glass border border-border-bright text-text-primary font-medium">
                {audience}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prerequisites */}
      <section className="py-24 border-t border-border">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-3xl font-display font-bold text-text-primary mb-8 text-center opacity-0 animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            What You Need
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {courseMetadata.prerequisites.map((prereq, i) => (
              <div key={i} className="glass rounded-xl p-6 text-center opacity-0 animate-fade-in-up" style={{ animationDelay: `${0.2 + i * 0.1}s`, animationFillMode: 'forwards' }}>
                <div className="w-12 h-12 rounded-full bg-cyan/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{['💳', '💻', '🎯'][i]}</span>
                </div>
                <p className="text-text-primary font-medium">{prereq}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 border-t border-border">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="glass-strong rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan/5 via-transparent to-violet/5" />
            <div className="relative z-10">
              <div className="text-6xl mb-6">🚀</div>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4">
                Ready to build your first AI agent?
              </h3>
              <p className="text-lg text-text-secondary mb-8 max-w-xl mx-auto">
                By the end of this course, you&apos;ll have shipped a real, powerful AI agent 
                that solves a meaningful problem in your work.
              </p>
              <Link href="/module/ai-agents-for-operators" className="btn-primary text-lg">
                Start Module 1
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-text-secondary text-sm">
                Made with ❤️ by{' '}
                <a 
                  href="https://www.linkedin.com/in/shravantickoo/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cyan hover:text-cyan/80 transition-colors"
                >
                  Shravan Tickoo
                </a>
                {' '}aka{' '}
                <span className="text-violet">Swag Wala PM</span>
              </p>
            </div>
            <div className="flex items-center gap-6">
              <a 
                href="https://www.youtube.com/@TheSwagWalaPM" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-muted hover:text-cyan transition-colors"
              >
                YouTube
              </a>
              <a 
                href="https://www.linkedin.com/in/shravantickoo/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-muted hover:text-cyan transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
