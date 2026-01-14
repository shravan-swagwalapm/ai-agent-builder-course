'use client';

import { Resource } from '@/data/course';

interface ResourceCardProps {
  resource: Resource;
  isViewed?: boolean;
  onView?: () => void;
  index: number;
}

export default function ResourceCard({ resource, isViewed = false, onView, index }: ResourceCardProps) {
  const typeIcons = {
    video: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    article: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    documentation: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    interactive: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
      </svg>
    ),
  };

  const difficultyColors = {
    'Zero-tech': 'bg-emerald/10 text-emerald border-emerald/30',
    'Light-tech': 'bg-cyan/10 text-cyan border-cyan/30',
    'Conceptual-deep': 'bg-violet/10 text-violet border-violet/30',
  };

  const handleClick = () => {
    if (onView && !isViewed) {
      onView();
    }
  };

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="group block opacity-0 animate-slide-in-right"
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
    >
      <div className={`p-4 rounded-xl border transition-all duration-300 ${
        isViewed 
          ? 'bg-emerald/5 border-emerald/30' 
          : 'bg-elevated border-border hover:border-cyan/30 hover:bg-subtle'
      }`}>
        <div className="flex items-start gap-4">
          {/* Type Icon / Viewed Check */}
          <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
            isViewed 
              ? 'bg-emerald/20 text-emerald' 
              : 'bg-subtle text-text-secondary group-hover:text-cyan'
          }`}>
            {isViewed ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              typeIcons[resource.type]
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className={`font-semibold transition-colors line-clamp-1 ${
                isViewed ? 'text-emerald' : 'text-text-primary group-hover:text-cyan'
              }`}>
                {resource.title}
              </h4>
              <div className="flex items-center gap-2 flex-shrink-0">
                {isViewed && (
                  <span className="text-xs text-emerald font-medium">Viewed</span>
                )}
                <svg className={`w-4 h-4 transition-colors ${
                  isViewed ? 'text-emerald' : 'text-text-muted group-hover:text-cyan'
                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            </div>
            
            <p className="text-sm text-text-muted mb-2">
              by {resource.creator}
            </p>
            
            <p className="text-sm text-text-secondary line-clamp-2 mb-3">
              {resource.whyValuable}
            </p>

            {/* Meta */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2 py-0.5 rounded text-xs font-medium border ${difficultyColors[resource.difficulty]}`}>
                {resource.difficulty}
              </span>
              <span className="text-xs text-text-muted flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {resource.duration}
              </span>
              <span className="text-xs text-text-muted capitalize">
                {resource.type}
              </span>
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}
