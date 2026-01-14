'use client';

import { useState } from 'react';
import { Resource } from '@/data/course';

interface KnowledgeGraphProps {
  resources: Resource[];
  moduleName: string;
  viewedResources: string[];
  onView: (resourceId: string) => void;
}

export default function KnowledgeGraph({ resources, moduleName, viewedResources, onView }: KnowledgeGraphProps) {
  const [selectedNode, setSelectedNode] = useState<Resource | null>(null);

  // Categorize resources
  const foundational = resources.filter(r => r.difficulty === 'Zero-tech');
  const intermediate = resources.filter(r => r.difficulty === 'Light-tech');
  const advanced = resources.filter(r => r.difficulty === 'Conceptual-deep');

  const isViewed = (id: string) => viewedResources.includes(id);

  const handleNodeClick = (resource: Resource) => {
    setSelectedNode(selectedNode?.id === resource.id ? null : resource);
  };

  const handleVisit = (resource: Resource) => {
    if (!isViewed(resource.id)) {
      onView(resource.id);
    }
    window.open(resource.url, '_blank');
  };

  const typeIcons: Record<string, string> = {
    video: '📺',
    article: '📄',
    documentation: '📚',
    interactive: '🎮',
  };

  const difficultyColors = {
    'Zero-tech': { bg: 'bg-emerald/20', border: 'border-emerald/50', text: 'text-emerald', glow: 'shadow-emerald/20' },
    'Light-tech': { bg: 'bg-cyan/20', border: 'border-cyan/50', text: 'text-cyan', glow: 'shadow-cyan/20' },
    'Conceptual-deep': { bg: 'bg-violet/20', border: 'border-violet/50', text: 'text-violet', glow: 'shadow-violet/20' },
  };

  const ResourceNode = ({ resource, className = '' }: { resource: Resource; className?: string }) => {
    const colors = difficultyColors[resource.difficulty];
    const viewed = isViewed(resource.id);
    const isSelected = selectedNode?.id === resource.id;

    return (
      <div
        onClick={() => handleNodeClick(resource)}
        className={`
          relative cursor-pointer transition-all duration-300
          ${className}
        `}
      >
        {/* Node */}
        <div
          className={`
            relative p-3 rounded-xl border transition-all duration-300
            ${viewed ? 'bg-emerald/10 border-emerald/40' : `${colors.bg} ${colors.border}`}
            ${isSelected ? `ring-2 ring-offset-2 ring-offset-deep ${viewed ? 'ring-emerald' : colors.text.replace('text-', 'ring-')}` : ''}
            hover:scale-105 hover:shadow-lg ${colors.glow}
          `}
        >
          {/* Viewed indicator */}
          {viewed && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-void" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}

          <div className="flex items-center gap-2">
            <span className="text-lg">{typeIcons[resource.type]}</span>
            <div className="min-w-0">
              <p className={`text-sm font-medium truncate max-w-[150px] ${viewed ? 'text-emerald' : 'text-text-primary'}`}>
                {resource.title.length > 25 ? resource.title.slice(0, 25) + '...' : resource.title}
              </p>
              <p className="text-xs text-text-muted">{resource.duration}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h3 className="text-xl font-display font-semibold text-text-primary mb-2">
          Knowledge Graph
        </h3>
        <p className="text-text-secondary text-sm">
          Supplementary reading materials organized by complexity. Click to explore.
        </p>
        <div className="flex justify-center gap-4 mt-4">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-emerald/50" />
            <span className="text-text-muted">Zero-tech</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-cyan/50" />
            <span className="text-text-muted">Light-tech</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-violet/50" />
            <span className="text-text-muted">Conceptual-deep</span>
          </div>
        </div>
      </div>

      {/* Tree Structure */}
      <div className="relative py-8">
        {/* Core Topic Node */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="px-6 py-4 rounded-2xl bg-gradient-to-br from-cyan/20 to-violet/20 border border-cyan/40 text-center">
              <div className="text-2xl mb-1">🎯</div>
              <h4 className="font-display font-bold text-text-primary">{moduleName}</h4>
              <p className="text-xs text-text-muted mt-1">{resources.length} resources</p>
            </div>
            {/* Connecting line down */}
            <div className="absolute left-1/2 bottom-0 w-0.5 h-8 bg-gradient-to-b from-cyan/40 to-transparent transform translate-y-full -translate-x-1/2" />
          </div>
        </div>

        {/* Level 1: Foundational (Zero-tech) */}
        {foundational.length > 0 && (
          <div className="mb-12">
            <div className="text-center mb-4">
              <span className="px-3 py-1 rounded-full bg-emerald/10 text-emerald text-xs font-medium">
                Start Here - Foundational
              </span>
            </div>
            <div className="flex justify-center gap-4 flex-wrap">
              {foundational.map((resource, i) => (
                <div key={resource.id} className="relative">
                  {/* Line from top */}
                  {i === Math.floor(foundational.length / 2) && (
                    <div className="absolute left-1/2 -top-8 w-0.5 h-8 bg-emerald/30 -translate-x-1/2" />
                  )}
                  <ResourceNode resource={resource} />
                </div>
              ))}
            </div>
            {/* Connecting lines to next level */}
            {(intermediate.length > 0 || advanced.length > 0) && (
              <div className="flex justify-center mt-4">
                <div className="w-0.5 h-8 bg-gradient-to-b from-emerald/30 to-cyan/30" />
              </div>
            )}
          </div>
        )}

        {/* Level 2: Intermediate (Light-tech) */}
        {intermediate.length > 0 && (
          <div className="mb-12">
            <div className="text-center mb-4">
              <span className="px-3 py-1 rounded-full bg-cyan/10 text-cyan text-xs font-medium">
                Go Deeper - Practical
              </span>
            </div>
            <div className="flex justify-center gap-4 flex-wrap">
              {intermediate.map((resource) => (
                <ResourceNode key={resource.id} resource={resource} />
              ))}
            </div>
            {/* Connecting lines to next level */}
            {advanced.length > 0 && (
              <div className="flex justify-center mt-4">
                <div className="w-0.5 h-8 bg-gradient-to-b from-cyan/30 to-violet/30" />
              </div>
            )}
          </div>
        )}

        {/* Level 3: Advanced (Conceptual-deep) */}
        {advanced.length > 0 && (
          <div>
            <div className="text-center mb-4">
              <span className="px-3 py-1 rounded-full bg-violet/10 text-violet text-xs font-medium">
                Master It - Deep Dives
              </span>
            </div>
            <div className="flex justify-center gap-4 flex-wrap">
              {advanced.map((resource) => (
                <ResourceNode key={resource.id} resource={resource} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Selected Resource Detail */}
      {selectedNode && (
        <div className="glass rounded-2xl p-6 animate-fade-in">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{typeIcons[selectedNode.type]}</span>
              <div>
                <h4 className="text-lg font-semibold text-text-primary">{selectedNode.title}</h4>
                <p className="text-sm text-text-muted">by {selectedNode.creator}</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedNode(null)}
              className="p-2 rounded-lg hover:bg-white/5 text-text-muted"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <p className="text-text-secondary mb-4">{selectedNode.whyValuable}</p>

          <div className="flex items-center gap-4 mb-6">
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              difficultyColors[selectedNode.difficulty].bg
            } ${difficultyColors[selectedNode.difficulty].text}`}>
              {selectedNode.difficulty}
            </span>
            <span className="text-sm text-text-muted flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {selectedNode.duration}
            </span>
            <span className="text-sm text-text-muted capitalize">{selectedNode.type}</span>
            {isViewed(selectedNode.id) && (
              <span className="text-sm text-emerald flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Viewed
              </span>
            )}
          </div>

          <button
            onClick={() => handleVisit(selectedNode)}
            className="btn-primary w-full"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            {isViewed(selectedNode.id) ? 'Visit Again' : 'Visit Resource'}
          </button>
        </div>
      )}

      {/* Progress Summary */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan/20 flex items-center justify-center">
              <span className="text-xl">📖</span>
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">Reading Progress</p>
              <p className="text-xs text-text-muted">
                {viewedResources.length} of {resources.length} resources visited
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-cyan">
              {Math.round((viewedResources.length / resources.length) * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
