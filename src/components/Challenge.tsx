'use client';

import { useState, useEffect } from 'react';

interface Hint {
  id: string;
  title: string;
  content: string;
}

interface SolutionStep {
  id: string;
  title: string;
  content: string;
  code?: string;
}

interface ChallengeProps {
  moduleId: number;
}

const hints: Hint[] = [
  {
    id: 'hint-1',
    title: 'Hint 1: Start with Analysis',
    content: `**Don't jump to generation.** The foundation of your agent is understanding what makes a creator's style unique.

Start by asking: What elements define someone's LinkedIn "voice"?

Think about:
- How do they open posts? (hooks)
- How long are their paragraphs?
- What phrases do they repeat?
- How do they end posts?

**Your first prompt should EXTRACT these patterns, not generate content.**`
  },
  {
    id: 'hint-2',
    title: 'Hint 2: The Style Fingerprint',
    content: `**Create a structured "Style Fingerprint" document.**

Your extraction prompt should output something like:

\`\`\`
VOICE: [Tone, confidence level, vocabulary]
HOOKS: [Common opening patterns with examples]
STRUCTURE: [Paragraph length, rhythm, flow]
PHRASES: [Signature expressions they repeat]
FORMAT: [Emoji usage, line breaks, CTAs]
\`\`\`

This fingerprint becomes the INPUT for your generation step. The more detailed, the better your generated content will match.`
  },
  {
    id: 'hint-3',
    title: 'Hint 3: Systematic Generation',
    content: `**Generation isn't "write like them" — it's applying the fingerprint systematically.**

Your generation prompt should:

1. Take the Style Fingerprint as context
2. Take a topic as input
3. Apply EACH element explicitly:
   - "Open with a hook in their style: [pattern]"
   - "Use paragraphs of [X] sentences"
   - "Include their phrase: [phrase]"
   - "End with their CTA style: [pattern]"

**Don't leave anything to chance.** Every element should map to the fingerprint.`
  },
  {
    id: 'hint-4',
    title: 'Hint 4: Quality Validation',
    content: `**Good agents validate their own output.**

Create a validation step that checks:

☐ Does the hook match their documented patterns?
☐ Is paragraph length within their range?
☐ Are signature phrases included (but not overused)?
☐ Does the CTA match their style?
☐ Is word count appropriate?
☐ Would a follower be fooled?

If validation fails, loop back and revise. **Never output unchecked content.**`
  },
  {
    id: 'hint-5',
    title: 'Hint 5: Putting It All Together',
    content: `**Your complete agent has 4 components:**

\`\`\`
┌─────────────┐     ┌─────────────┐
│ 1. EXTRACT  │ ──► │ FINGERPRINT │
│ (5-10 posts)│     │ (stored)    │
└─────────────┘     └──────┬──────┘
                          │
                          ▼
┌─────────────┐     ┌─────────────┐
│ 2. GENERATE │ ◄── │ Topic +     │
│             │     │ Fingerprint │
└──────┬──────┘     └─────────────┘
       │
       ▼
┌─────────────┐     ┌─────────────┐
│ 3. VALIDATE │ ──► │ Pass/Fail   │
│             │     │             │
└──────┬──────┘     └─────────────┘
       │
       ▼ (if fail, loop to 2)
┌─────────────┐
│ 4. OUTPUT   │
│ Final Post  │
└─────────────┘
\`\`\`

**Test with 2-3 different creators** to ensure your agent generalizes.`
  }
];

const solutionSteps: SolutionStep[] = [
  {
    id: 'sol-1',
    title: 'Step 1: Style Extraction Prompt',
    content: `This prompt analyzes sample posts and extracts the creator's unique style fingerprint.`,
    code: `You are a LinkedIn content style analyst. Your job is to deeply analyze a creator's writing style from their posts.

I'll provide 5-10 LinkedIn posts from a creator. Analyze them and create a comprehensive STYLE FINGERPRINT.

## ANALYSIS FRAMEWORK

### VOICE ANALYSIS
- **Primary Tone**: (e.g., confident, humble, provocative, supportive)
- **Confidence Level**: 1-10
- **Vocabulary Level**: (simple, conversational, sophisticated, technical)
- **Perspective**: (first-person stories, second-person advice, third-person observations)
- **Signature Phrases**: List 5-10 expressions they repeat

### HOOK ANALYSIS  
Categorize their opening lines:
- What % are questions?
- What % are bold statements?
- What % are stories?
- What % are data/stats?
Give 3 example hooks for each type they use.

### STRUCTURE ANALYSIS
- **Average paragraph length**: X sentences
- **Paragraphs per post**: X-Y range
- **Line break frequency**: (heavy, moderate, minimal)
- **List vs prose preference**: 
- **Transition phrases**: List common ones

### FORMAT ANALYSIS
- **Emojis**: Which ones, how many per post, placement
- **Capitalization**: Any quirks
- **CTA Style**: How do they end posts? Examples.
- **Word count range**: X-Y words typical

### THEME ANALYSIS
- **Primary topics**: 
- **Story types**: (personal failure, success, observation, advice)
- **Audience**: Who are they speaking to?

---

## POSTS TO ANALYZE:

[PASTE POSTS HERE]

---

Output the complete STYLE FINGERPRINT document.`
  },
  {
    id: 'sol-2',
    title: 'Step 2: Content Generation Prompt',
    content: `This prompt uses the fingerprint to generate new posts that match the creator's style.`,
    code: `You are a LinkedIn content generator. Your job is to create posts that EXACTLY match a creator's style.

## STYLE FINGERPRINT (Your Guide)
[PASTE THE EXTRACTED FINGERPRINT HERE]

## GENERATION RULES

You MUST apply every element of the fingerprint:

1. **HOOK** (First 1-2 lines)
   - Use their documented hook pattern
   - Match their energy and confidence level
   - Stop the scroll

2. **BODY** (Middle section)
   - Match their paragraph length EXACTLY
   - Use their rhythm (short-short-long or whatever pattern)
   - Include 2-3 of their signature phrases NATURALLY
   - Match their vocabulary level
   - Use their transition phrases

3. **CLOSE** (Last 1-2 lines)
   - Apply their CTA pattern exactly
   - Match their engagement ask style

4. **FORMAT**
   - Use emojis as they do (which ones, how many, where)
   - Match line break frequency
   - Stay within their word count range

## TOPIC FOR THIS POST
[INSERT TOPIC]

## OUTPUT
Generate the LinkedIn post. After the post, briefly note which fingerprint elements you applied.`
  },
  {
    id: 'sol-3',
    title: 'Step 3: Validation Prompt',
    content: `This prompt validates generated content against the fingerprint to catch style drift.`,
    code: `You are a LinkedIn content quality validator. Your job is to check if generated content matches a creator's style.

## STYLE FINGERPRINT (The Standard)
[PASTE FINGERPRINT]

## GENERATED POST (To Validate)
[PASTE GENERATED POST]

## VALIDATION CHECKLIST

### VOICE CHECK
- [ ] Tone matches? (Expected: [X], Actual: [?])
- [ ] Confidence level appropriate? 
- [ ] Vocabulary level matches?
- [ ] Signature phrases present? (List which ones)

### HOOK CHECK  
- [ ] Hook follows documented pattern?
- [ ] Hook type: [identify which]
- [ ] Energy matches?

### STRUCTURE CHECK
- [ ] Paragraph count in range? (Expected: [X-Y], Actual: [?])
- [ ] Sentence per paragraph matches? (Expected: [X], Actual: [?])
- [ ] Line break pattern matches?

### FORMAT CHECK
- [ ] Word count in range? (Expected: [X-Y], Actual: [?])
- [ ] Emoji usage correct? (Expected: [X], Actual: [?])
- [ ] CTA matches their style?

### AUTHENTICITY SCORE
On a scale of 1-10, how likely would a follower be fooled?
Score: [?]
Reasoning: [explain]

## VERDICT
[ ] PASS - Ready to use
[ ] NEEDS REVISION - See issues below

## REVISION GUIDANCE (if needed)
[Specific changes to make]`
  },
  {
    id: 'sol-4',
    title: 'Step 4: Complete Workflow',
    content: `Here's how to chain all components together for a complete agent workflow.`,
    code: `# LINKEDIN CONTENT AGENT - COMPLETE WORKFLOW

## PHASE 1: SETUP (One-time per creator)

1. Collect 5-10 LinkedIn posts from your target creator
2. Run Style Extraction prompt
3. Save the resulting FINGERPRINT document

## PHASE 2: GENERATION (Per post)

1. Load the saved FINGERPRINT
2. Decide on TOPIC for new post
3. Run Generation prompt with:
   - Fingerprint as context
   - Topic as input
4. Get draft post

## PHASE 3: VALIDATION (Per post)

1. Run Validation prompt with:
   - Fingerprint as context
   - Generated post to check
2. If PASS → Go to Phase 4
3. If FAIL → Return to Phase 2 with revision guidance

## PHASE 4: OUTPUT

1. Final post ready for review
2. (Optional) Human review before posting
3. Post to LinkedIn

---

## USAGE EXAMPLE

"Generate a post about 'why most PRDs fail' in Justin Welsh's style"

1. Load Justin Welsh fingerprint
2. Generate with topic "why most PRDs fail"
3. Validate against fingerprint
4. If score >= 8: Output
5. If score < 8: Revise and re-validate

---

## TIPS FOR BEST RESULTS

- Update fingerprint every 3-6 months (styles evolve)
- Test on different topic types to ensure versatility
- Keep signature phrase usage to 2-3 per post (not all of them)
- Trust the validation step — if it fails, the content isn't ready`
  },
  {
    id: 'sol-5',
    title: 'Step 5: Example Output',
    content: `Here's a complete example: extracting a style, generating a post, and validating it.`,
    code: `# EXAMPLE: Creating content in "Alex Hormozi" style

## EXTRACTED FINGERPRINT (Summary)

VOICE: Ultra-confident, direct, no fluff
HOOKS: 90% bold contrarian statements
STRUCTURE: 1-2 sentences per paragraph, heavy line breaks
PHRASES: "Here's the thing", "Most people", "The truth is"
FORMAT: No emojis, minimal punctuation, questions as CTAs
LENGTH: 100-150 words

## GENERATED POST

Here's the thing about content strategy:

Most people overthink it.

They spend weeks planning.
Months strategizing.
Years "preparing to launch."

Meanwhile someone with half their talent just posts every day.

And wins.

The secret isn't the strategy.

It's the reps.

Post 100 times.
See what works.
Do more of that.

That's the entire strategy.

What's stopping you from posting today?

## VALIDATION RESULT

✓ Hook: Bold contrarian statement ✓
✓ Structure: 1-2 sentences per paragraph ✓
✓ Phrases: "Here's the thing", "Most people" included ✓
✓ Format: No emojis, question CTA ✓
✓ Length: 87 words (slightly under, acceptable) ✓

AUTHENTICITY SCORE: 9/10
VERDICT: PASS

This post would fit naturally in his feed.`
  }
];

export default function Challenge({ moduleId }: ChallengeProps) {
  const [revealedHints, setRevealedHints] = useState<string[]>([]);
  const [submission, setSubmission] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [expandedSolution, setExpandedSolution] = useState<string | null>(null);
  const [requirements, setRequirements] = useState({
    extraction: false,
    generation: false,
    validation: false,
    documentation: false
  });

  // Load state from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedHints = localStorage.getItem(`challenge_${moduleId}_hints`);
      const savedSubmission = localStorage.getItem(`challenge_${moduleId}_submitted`);
      const savedRequirements = localStorage.getItem(`challenge_${moduleId}_requirements`);
      
      if (savedHints) setRevealedHints(JSON.parse(savedHints));
      if (savedSubmission === 'true') setHasSubmitted(true);
      if (savedRequirements) setRequirements(JSON.parse(savedRequirements));
    }
  }, [moduleId]);

  const revealHint = (hintId: string) => {
    const newRevealed = [...revealedHints, hintId];
    setRevealedHints(newRevealed);
    localStorage.setItem(`challenge_${moduleId}_hints`, JSON.stringify(newRevealed));
  };

  const canRevealHint = (index: number): boolean => {
    if (index === 0) return true;
    return revealedHints.includes(hints[index - 1].id);
  };

  const handleSubmit = () => {
    if (submission.trim().length < 100) {
      alert('Please provide a more detailed submission (at least 100 characters).');
      return;
    }
    setHasSubmitted(true);
    localStorage.setItem(`challenge_${moduleId}_submitted`, 'true');
    localStorage.setItem(`challenge_${moduleId}_submission`, submission);
  };

  const toggleRequirement = (key: keyof typeof requirements) => {
    const newReqs = { ...requirements, [key]: !requirements[key] };
    setRequirements(newReqs);
    localStorage.setItem(`challenge_${moduleId}_requirements`, JSON.stringify(newReqs));
  };

  const allRequirementsMet = Object.values(requirements).every(Boolean);

  return (
    <div className="space-y-8">
      {/* Challenge Brief */}
      <div className="relative rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet/20 via-cyan/5 to-violet/10" />
        <div className="relative p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet to-cyan flex items-center justify-center text-4xl">
              🏆
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-text-primary">The Challenge</h2>
              <p className="text-violet font-medium">Build a LinkedIn Content Agent</p>
            </div>
          </div>
          
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-text-secondary leading-relaxed">
              Your mission: Build an AI agent that can analyze any LinkedIn creator&apos;s content style 
              and generate new posts that authentically match their voice.
            </p>
            
            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <h4 className="text-text-primary font-semibold mb-2 flex items-center gap-2">
                <span>🎯</span> Success Criteria
              </h4>
              <p className="text-text-secondary text-sm">
                A follower of the creator should NOT be able to tell if the post was written by the creator 
                or your agent. This is the &quot;fooled you&quot; test.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Requirements Checklist */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-lg font-display font-semibold text-text-primary mb-4 flex items-center gap-2">
          <span>📋</span> Requirements Checklist
        </h3>
        <p className="text-sm text-text-muted mb-4">Check off as you build each component:</p>
        
        <div className="space-y-3">
          {[
            { key: 'extraction', label: 'Style Extraction Module', desc: 'Analyzes posts and extracts style fingerprint' },
            { key: 'generation', label: 'Content Generation Engine', desc: 'Creates posts using the fingerprint' },
            { key: 'validation', label: 'Quality Validation System', desc: 'Checks output against fingerprint' },
            { key: 'documentation', label: 'Clear Documentation', desc: 'How to use your agent' }
          ].map((req) => (
            <button
              key={req.key}
              onClick={() => toggleRequirement(req.key as keyof typeof requirements)}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                requirements[req.key as keyof typeof requirements]
                  ? 'bg-emerald/10 border-emerald/30'
                  : 'bg-white/5 border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                  requirements[req.key as keyof typeof requirements]
                    ? 'bg-emerald text-void'
                    : 'bg-subtle text-text-muted'
                }`}>
                  {requirements[req.key as keyof typeof requirements] ? '✓' : '○'}
                </div>
                <div>
                  <p className={`font-medium ${
                    requirements[req.key as keyof typeof requirements] ? 'text-emerald' : 'text-text-primary'
                  }`}>
                    {req.label}
                  </p>
                  <p className="text-xs text-text-muted">{req.desc}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {allRequirementsMet && (
          <div className="mt-4 p-3 rounded-lg bg-emerald/10 border border-emerald/30 text-emerald text-sm">
            ✓ All requirements ready! Submit your solution below.
          </div>
        )}
      </div>

      {/* Hints Section */}
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-display font-semibold text-text-primary flex items-center gap-2">
            <span>💡</span> Hints
          </h3>
          <span className="text-sm text-text-muted">
            {revealedHints.length}/{hints.length} revealed
          </span>
        </div>
        <p className="text-sm text-text-muted mb-6">
          Try to solve the challenge first. Reveal hints only if you&apos;re stuck.
        </p>

        <div className="space-y-3">
          {hints.map((hint, index) => {
            const isRevealed = revealedHints.includes(hint.id);
            const canReveal = canRevealHint(index);
            
            return (
              <div 
                key={hint.id}
                className={`rounded-xl border transition-all ${
                  isRevealed 
                    ? 'bg-amber/5 border-amber/30' 
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${
                        isRevealed 
                          ? 'bg-amber/20 text-amber' 
                          : 'bg-subtle text-text-muted'
                      }`}>
                        {isRevealed ? '💡' : '🔒'}
                      </div>
                      <span className={`font-medium ${
                        isRevealed ? 'text-amber' : 'text-text-secondary'
                      }`}>
                        {hint.title}
                      </span>
                    </div>
                    
                    {!isRevealed && (
                      <button
                        onClick={() => canReveal && revealHint(hint.id)}
                        disabled={!canReveal}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          canReveal
                            ? 'bg-amber/20 text-amber hover:bg-amber/30'
                            : 'bg-subtle text-text-muted cursor-not-allowed'
                        }`}
                      >
                        {canReveal ? 'Reveal Hint' : 'Reveal previous first'}
                      </button>
                    )}
                  </div>
                  
                  {isRevealed && (
                    <div 
                      className="mt-4 pt-4 border-t border-amber/20 text-text-secondary text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ 
                        __html: hint.content
                          .replace(/\*\*(.*?)\*\*/g, '<strong class="text-text-primary">$1</strong>')
                          .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-void text-amber text-xs">$1</code>')
                          .replace(/```([\s\S]*?)```/g, '<pre class="p-3 rounded-lg bg-void text-xs overflow-x-auto mt-2 mb-2"><code>$1</code></pre>')
                          .replace(/\n/g, '<br/>')
                      }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Submission Section */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-lg font-display font-semibold text-text-primary mb-4 flex items-center gap-2">
          <span>📝</span> Your Solution
        </h3>
        
        {!hasSubmitted ? (
          <>
            <p className="text-sm text-text-muted mb-4">
              Paste your complete agent solution below. Include your extraction prompt, generation prompt, 
              validation prompt, and any example outputs.
            </p>
            
            <textarea
              value={submission}
              onChange={(e) => setSubmission(e.target.value)}
              placeholder="Paste your complete LinkedIn Content Agent solution here...

Include:
1. Your Style Extraction prompt
2. Your Generation prompt  
3. Your Validation prompt
4. Example output showing it works

Be detailed - this is your capstone project!"
              className="w-full h-64 p-4 rounded-xl bg-void border border-border focus:border-cyan focus:ring-1 focus:ring-cyan outline-none resize-none text-text-primary placeholder-text-muted text-sm font-mono"
            />
            
            <div className="flex items-center justify-between mt-4">
              <p className="text-xs text-text-muted">
                {submission.length} characters {submission.length < 100 && '(min 100)'}
              </p>
              <button
                onClick={handleSubmit}
                disabled={submission.length < 100}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  submission.length >= 100
                    ? 'bg-gradient-to-r from-violet to-cyan text-void hover:opacity-90'
                    : 'bg-subtle text-text-muted cursor-not-allowed'
                }`}
              >
                Submit Challenge
              </button>
            </div>
          </>
        ) : (
          <div className="p-6 rounded-xl bg-emerald/10 border border-emerald/30 text-center">
            <div className="text-4xl mb-3">🎉</div>
            <h4 className="text-xl font-display font-bold text-emerald mb-2">Challenge Submitted!</h4>
            <p className="text-text-secondary text-sm">
              You&apos;ve completed the AI Agent Builder course. The reference solution is now unlocked below.
            </p>
          </div>
        )}
      </div>

      {/* Solution Section */}
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-display font-semibold text-text-primary flex items-center gap-2">
            <span>✅</span> Reference Solution
          </h3>
          {hasSubmitted && (
            <span className="px-3 py-1 rounded-full bg-emerald/20 text-emerald text-xs font-medium">
              Unlocked
            </span>
          )}
        </div>

        {!hasSubmitted ? (
          <div className="p-8 rounded-xl bg-subtle border border-border text-center">
            <div className="text-4xl mb-3 opacity-50">🔒</div>
            <p className="text-text-muted">
              Submit your solution first to unlock the reference implementation.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-text-secondary mb-6">
              Compare your solution with this reference implementation. There&apos;s no single &quot;right&quot; answer, 
              but this shows one effective approach.
            </p>
            
            {solutionSteps.map((step) => (
              <div 
                key={step.id}
                className="rounded-xl border border-emerald/20 overflow-hidden"
              >
                <button
                  onClick={() => setExpandedSolution(expandedSolution === step.id ? null : step.id)}
                  className="w-full p-4 flex items-center justify-between bg-emerald/5 hover:bg-emerald/10 transition-colors"
                >
                  <span className="font-medium text-emerald">{step.title}</span>
                  <svg 
                    className={`w-5 h-5 text-emerald transition-transform ${
                      expandedSolution === step.id ? 'rotate-180' : ''
                    }`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {expandedSolution === step.id && (
                  <div className="p-4 border-t border-emerald/20">
                    <p className="text-text-secondary text-sm mb-4">{step.content}</p>
                    {step.code && (
                      <pre className="p-4 rounded-lg bg-void border border-border overflow-x-auto text-xs text-text-secondary">
                        <code>{step.code}</code>
                      </pre>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completion Badge */}
      {hasSubmitted && (
        <div className="relative rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-violet/20 via-cyan/20 to-violet/20" />
          <div className="relative p-8 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-2xl font-display font-bold text-text-primary mb-2">
              Congratulations, AI Agent Builder!
            </h3>
            <p className="text-text-secondary max-w-lg mx-auto mb-6">
              You&apos;ve completed the course and built a production-grade LinkedIn Content Agent. 
              Share your achievement!
            </p>
            <a
              href="https://www.linkedin.com/sharing/share-offsite/?url=https://ai-agent-course.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0077B5] text-white font-medium hover:opacity-90 transition-opacity"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              Share on LinkedIn
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
