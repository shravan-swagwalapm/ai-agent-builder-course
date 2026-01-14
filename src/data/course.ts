// ===== AI AGENT BUILDER COURSE - COMPLETE DATA =====

export interface Resource {
  id: string;
  title: string;
  creator: string;
  url: string;
  type: 'video' | 'article' | 'documentation' | 'interactive';
  duration: string;
  difficulty: 'Zero-tech' | 'Light-tech' | 'Conceptual-deep';
  whyValuable: string;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  objective: string;
  steps: string[];
  starterPrompt: string;
  successCriteria: string[];
  tips: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  scenario?: string;
}

export interface Module {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  purpose: string;
  duration: string;
  outcomes: string[];
  resources: Resource[];
  exercise: Exercise;
  quiz: QuizQuestion[];
  accentColor: string;
  icon: string;
}

export const courseMetadata = {
  title: "AI Agent Builder",
  tagline: "Build Powerful AI Agents with Claude Code — No Coding Required",
  creator: "Shravan Tickoo",
  brand: "Swag Wala PM",
  description: "A hands-on course that transforms non-technical professionals into AI agent builders. Ship real, production-grade agents that solve meaningful problems.",
  totalModules: 7,
  totalDuration: "15+ hours",
  targetAudience: [
    "Product Managers",
    "Program Managers", 
    "Operators",
    "Founders",
    "Business Analysts"
  ],
  prerequisites: [
    "Claude Pro subscription ($20/month)",
    "Basic computer skills",
    "Clear problem to solve"
  ]
};

export const modules: Module[] = [
  // ===== MODULE 1: AI AGENTS FOR OPERATORS =====
  {
    id: 1,
    slug: "ai-agents-for-operators",
    title: "AI Agents for Operators",
    subtitle: "The Mental Shift",
    description: "Understand what AI agents really are, why they matter for operators, and how you can build them without writing code. This module rewires your mental model.",
    purpose: "Mental shift — You understand: 'I can do this.'",
    duration: "1.5 hours",
    outcomes: [
      "Define what an AI agent is (and isn't)",
      "Understand the difference between prompts and agents",
      "See real-world agent examples across industries",
      "Build confidence that non-technical people can create agents",
      "Identify your first agent opportunity"
    ],
    accentColor: "cyan",
    icon: "🧠",
    resources: [
      {
        id: "1-1",
        title: "Building Effective Agents",
        creator: "Anthropic",
        url: "https://www.anthropic.com/research/building-effective-agents",
        type: "article",
        duration: "20 min",
        difficulty: "Zero-tech",
        whyValuable: "Official Anthropic guide that explains agents in plain English. The definitive foundation for understanding what you'll build."
      },
      {
        id: "1-2",
        title: "What Is an AI Agent?",
        creator: "a16z (Andreessen Horowitz)",
        url: "https://a16z.com/podcast/what-is-an-ai-agent/",
        type: "video",
        duration: "25 min",
        difficulty: "Zero-tech",
        whyValuable: "Top VCs discuss AI agents in accessible terms. Great for building intuition without technical depth."
      },
      {
        id: "1-3",
        title: "Make Product Management Fun Again with AI Agents",
        creator: "Lenny's Newsletter",
        url: "https://www.lennysnewsletter.com/p/make-product-management-fun-again",
        type: "article",
        duration: "25 min",
        difficulty: "Conceptual-deep",
        whyValuable: "PM-focused guide on using AI agents. Written specifically for product managers by Tal Raviv."
      },
      {
        id: "1-4",
        title: "Every White-Collar Role Will Have an AI Agent",
        creator: "a16z (Andreessen Horowitz)",
        url: "https://a16z.com/ai-copilot-ai-agent-white-collar-roles/",
        type: "article",
        duration: "30 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Strategic view on how agents will transform work. Understand the landscape and opportunity."
      },
      {
        id: "1-5",
        title: "Claude Code: Getting Started",
        creator: "Anthropic",
        url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        type: "documentation",
        duration: "15 min",
        difficulty: "Light-tech",
        whyValuable: "Official docs for the tool you'll use throughout this course. Bookmark this."
      },
      {
        id: "1-6",
        title: "A Guide to AI Prototyping for Product Managers",
        creator: "Lenny's Newsletter",
        url: "https://www.lennysnewsletter.com/p/a-guide-to-ai-prototyping-for-product",
        type: "article",
        duration: "20 min",
        difficulty: "Zero-tech",
        whyValuable: "How PMs can build with AI tools like Cursor and Claude. Practical confidence booster."
      }
    ],
    exercise: {
      id: "ex-1",
      title: "Define Your Agent Opportunity",
      description: "Identify a real problem in your workflow that could be automated with an AI agent.",
      objective: "Document a clear agent opportunity that you'll build throughout this course.",
      steps: [
        "List 5 repetitive tasks you do weekly",
        "For each, ask: 'Could AI handle the thinking part?'",
        "Pick the one with clearest input → output",
        "Write a 2-sentence agent description",
        "Share with Claude: 'I want to build an agent that...'"
      ],
      starterPrompt: "I'm a [role] and I spend a lot of time on [task]. I want to build an AI agent that can [desired outcome]. The inputs would be [inputs] and the outputs would be [outputs]. Is this a good agent opportunity?",
      successCriteria: [
        "Identified a specific, real problem",
        "Defined clear inputs and outputs",
        "Received validation from Claude that this is feasible"
      ],
      tips: [
        "Start small — don't try to automate everything",
        "Focus on tasks you do at least weekly",
        "The best agents solve boring, repetitive problems"
      ]
    },
    quiz: [
      {
        id: "q1-1",
        question: "What fundamentally distinguishes an AI agent from a simple chatbot?",
        scenario: "Your CEO asks you to explain why the company should invest in AI agents instead of just using ChatGPT.",
        options: [
          "Agents use more expensive models",
          "Agents can take actions and make decisions autonomously",
          "Agents always require coding to build",
          "Agents are just chatbots with better prompts"
        ],
        correctIndex: 1,
        explanation: "AI agents go beyond chat — they can use tools, access data, and take actions in the real world. This autonomous decision-making is what makes them powerful for operators."
      },
      {
        id: "q1-2",
        question: "Which of these is the BEST example of an AI agent for operations?",
        options: [
          "A chatbot that answers FAQs",
          "An automated system that triages support tickets, categorizes them, and routes to the right team",
          "A text generator for marketing copy",
          "A grammar checker"
        ],
        correctIndex: 1,
        explanation: "The ticket triage system demonstrates key agent characteristics: it makes decisions (categorization), takes actions (routing), and operates on a workflow — not just generates text."
      },
      {
        id: "q1-3",
        question: "What's the main reason non-technical professionals can now build AI agents?",
        options: [
          "AI has gotten cheaper",
          "Natural language interfaces mean you can describe what you want instead of coding it",
          "Companies provide pre-built agents for free",
          "Coding has become easier to learn"
        ],
        correctIndex: 1,
        explanation: "Tools like Claude Code allow you to describe your agent in plain English. The AI handles the technical implementation — you handle the product thinking."
      },
      {
        id: "q1-4",
        question: "A PM wants to automate competitive research. Which framing makes the best agent?",
        scenario: "You're advising a colleague on their first agent project.",
        options: [
          "'Make an agent that knows everything about competitors'",
          "'Make an agent that takes a competitor URL and outputs a structured analysis with pricing, features, and positioning'",
          "'Make an agent that beats our competitors'",
          "'Make an agent for research'"
        ],
        correctIndex: 1,
        explanation: "Good agents have clear inputs (competitor URL) and outputs (structured analysis). Vague goals like 'knows everything' are impossible to build."
      },
      {
        id: "q1-5",
        question: "What's the biggest mindset shift operators need when thinking about agents?",
        options: [
          "Focus on the technology, not the problem",
          "Think about workflows and decisions, not just information",
          "Assume AI can do everything",
          "Wait for IT to build it"
        ],
        correctIndex: 1,
        explanation: "Operators succeed with agents when they think in workflows: What decisions are made? What actions are taken? This is product thinking applied to automation."
      },
      {
        id: "q1-6",
        question: "Which workflow is LEAST suited for an AI agent?",
        options: [
          "Summarizing meeting notes and extracting action items",
          "Approving large financial transactions with legal implications",
          "Drafting initial responses to common customer questions",
          "Categorizing incoming documents by type"
        ],
        correctIndex: 1,
        explanation: "High-stakes decisions with legal/financial implications should keep humans in the loop. Agents excel at handling the routine, not making irreversible decisions."
      }
    ]
  },

  // ===== MODULE 2: FROM PROMPTS TO WORKFLOWS =====
  {
    id: 2,
    slug: "prompts-to-workflows",
    title: "From Prompts to Workflows",
    subtitle: "Systems Thinking",
    description: "Transform single prompts into multi-step agent workflows. Learn to break down complex processes into automatable steps.",
    purpose: "Systems thinking — You build: multi-step agent flow.",
    duration: "2 hours",
    outcomes: [
      "Decompose complex tasks into atomic steps",
      "Design multi-step agent workflows",
      "Understand prompt chaining and sequencing",
      "Create your first workflow diagram",
      "Implement a basic multi-step agent"
    ],
    accentColor: "violet",
    icon: "⚙️",
    resources: [
      {
        id: "2-1",
        title: "Prompt Engineering Overview",
        creator: "Anthropic",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
        type: "documentation",
        duration: "20 min",
        difficulty: "Light-tech",
        whyValuable: "Official guide on crafting effective prompts. Essential foundation for multi-step agents."
      },
      {
        id: "2-2",
        title: "Claude Code Best Practices",
        creator: "Anthropic",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
        type: "article",
        duration: "15 min",
        difficulty: "Light-tech",
        whyValuable: "How Anthropic's teams use Claude Code for complex workflows. Learn from the source."
      },
      {
        id: "2-3",
        title: "Effective Context Engineering for Agents",
        creator: "Anthropic",
        url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
        type: "article",
        duration: "25 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Deep dive into how to structure information for AI agents. Critical for workflow design."
      },
      {
        id: "2-4",
        title: "Workflow Automation Guide",
        creator: "Zapier",
        url: "https://zapier.com/blog/workflow-automation/",
        type: "article",
        duration: "15 min",
        difficulty: "Zero-tech",
        whyValuable: "Non-technical patterns for automation. Apply these mental models to your agent design."
      },
      {
        id: "2-5",
        title: "Chain of Thought Prompting",
        creator: "Google Research",
        url: "https://arxiv.org/abs/2201.11903",
        type: "article",
        duration: "30 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Foundational research on step-by-step AI reasoning. Understand why decomposition matters."
      },
      {
        id: "2-6",
        title: "Writing Tools for Agents",
        creator: "Anthropic",
        url: "https://www.anthropic.com/engineering/writing-tools-for-agents",
        type: "article",
        duration: "20 min",
        difficulty: "Light-tech",
        whyValuable: "How to design effective tools for AI agents. Essential for building capable workflows."
      }
    ],
    exercise: {
      id: "ex-2",
      title: "Build a Multi-Step Research Agent",
      description: "Create an agent that takes a topic and produces a structured research brief through multiple steps.",
      objective: "Implement a 3-step research workflow using Claude Code.",
      steps: [
        "Define your research topic (e.g., 'competitor analysis for [industry]')",
        "Break into steps: (1) Gather info, (2) Analyze patterns, (3) Format output",
        "Write a prompt for each step",
        "Use Claude Code to chain them together",
        "Test with 3 different topics"
      ],
      starterPrompt: "I want to build a research agent with Claude Code. The workflow is:\n\nStep 1: Take a topic and list 5 key questions to research\nStep 2: For each question, provide a brief answer with reasoning\nStep 3: Synthesize into a structured brief with Executive Summary, Key Findings, and Recommendations\n\nHelp me implement this as a multi-step agent.",
      successCriteria: [
        "Agent runs through all 3 steps automatically",
        "Output is structured and consistent",
        "Can handle different topics without modification"
      ],
      tips: [
        "Each step should have ONE clear job",
        "Output of step N becomes input of step N+1",
        "Test each step independently before chaining"
      ]
    },
    quiz: [
      {
        id: "q2-1",
        question: "What's the primary advantage of breaking a task into multiple steps for an agent?",
        options: [
          "It makes the agent slower but more accurate",
          "Each step can focus on one thing, reducing errors and improving control",
          "It uses more AI tokens",
          "Multi-step is required by all AI tools"
        ],
        correctIndex: 1,
        explanation: "Decomposition allows each step to be optimized, tested, and controlled independently. This is the core principle of workflow-based agents."
      },
      {
        id: "q2-2",
        question: "You're building a content repurposing agent. Which decomposition is best?",
        scenario: "Input: Blog post → Output: LinkedIn post, Twitter thread, email newsletter",
        options: [
          "One prompt that outputs all formats at once",
          "Three separate agents that don't share context",
          "Step 1: Extract key points → Step 2: Adapt to each format with platform rules → Step 3: Quality check",
          "Just copy the blog post to each platform"
        ],
        correctIndex: 2,
        explanation: "This decomposition separates concerns: understanding content (step 1), format adaptation (step 2), and quality (step 3). Each can be independently improved."
      },
      {
        id: "q2-3",
        question: "What does 'prompt chaining' mean in agent workflows?",
        options: [
          "Using the same prompt multiple times",
          "The output of one prompt becomes the input for the next",
          "Writing very long prompts",
          "Chaining users to their computers"
        ],
        correctIndex: 1,
        explanation: "Prompt chaining creates a pipeline where each AI call builds on the previous one. This is how you create sophisticated multi-step agents."
      },
      {
        id: "q2-4",
        question: "A support ticket agent fails randomly. How should you debug it?",
        scenario: "Sometimes it categorizes correctly, sometimes it doesn't.",
        options: [
          "Rebuild the whole agent from scratch",
          "Test each step independently to find which one is inconsistent",
          "Add more steps to the workflow",
          "Use a bigger AI model"
        ],
        correctIndex: 1,
        explanation: "Workflow-based thinking means you can isolate problems. Test each step with the same input to find inconsistencies."
      },
      {
        id: "q2-5",
        question: "What makes a good 'handoff' between agent steps?",
        options: [
          "As much data as possible",
          "Clear, structured data that the next step explicitly needs",
          "Natural language summaries only",
          "Raw API responses"
        ],
        correctIndex: 1,
        explanation: "Clean handoffs reduce errors. Define exactly what data format step N+1 needs, and ensure step N produces it consistently."
      },
      {
        id: "q2-6",
        question: "When should you combine steps vs. keep them separate?",
        options: [
          "Always keep steps separate for clarity",
          "Always combine for speed",
          "Combine when they're tightly coupled; separate when they might change independently",
          "It doesn't matter"
        ],
        correctIndex: 2,
        explanation: "This is a design tradeoff. Tightly coupled logic that always changes together can be one step. Steps that might need independent iteration should stay separate."
      }
    ]
  },

  // ===== MODULE 3: TOOLS, MEMORY, DECISIONS =====
  {
    id: 3,
    slug: "tools-memory-decisions",
    title: "Tools, Memory, Decisions",
    subtitle: "The Intelligence Layer",
    description: "Make your agents smarter by adding tools they can use, memory they can reference, and decision logic they can follow.",
    purpose: "Intelligence layer — You add: tool usage, memory, decision logic.",
    duration: "2.5 hours",
    outcomes: [
      "Understand how agents use external tools",
      "Implement persistent memory in agents",
      "Design decision trees and branching logic",
      "Create agents that adapt based on context",
      "Handle edge cases gracefully"
    ],
    accentColor: "emerald",
    icon: "🔧",
    resources: [
      {
        id: "3-1",
        title: "Tool Use with Claude",
        creator: "Anthropic",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview",
        type: "documentation",
        duration: "25 min",
        difficulty: "Light-tech",
        whyValuable: "Official guide on giving Claude access to tools. This is how your agents interact with the real world."
      },
      {
        id: "3-2",
        title: "Building Effective AI Agents (Extended)",
        creator: "Anthropic",
        url: "https://resources.anthropic.com/building-effective-ai-agents",
        type: "article",
        duration: "30 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Comprehensive guide from Anthropic on building production-ready agents with tools and memory."
      },
      {
        id: "3-3",
        title: "The Rise of Computer Use and Agentic Coworkers",
        creator: "a16z (Andreessen Horowitz)",
        url: "https://a16z.com/the-rise-of-computer-use-and-agentic-coworkers/",
        type: "article",
        duration: "20 min",
        difficulty: "Conceptual-deep",
        whyValuable: "How agents are evolving to use tools and make decisions autonomously. Strategic perspective."
      },
      {
        id: "3-4",
        title: "ReAct: Reasoning and Acting in Language Models",
        creator: "Google Research",
        url: "https://react-lm.github.io/",
        type: "article",
        duration: "15 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Foundational pattern where agents think-then-act. Understanding this improves all your agent designs."
      },
      {
        id: "3-5",
        title: "Tool Use Announcement",
        creator: "Anthropic",
        url: "https://www.anthropic.com/news/tool-use-ga",
        type: "article",
        duration: "10 min",
        difficulty: "Zero-tech",
        whyValuable: "Overview of Claude's tool use capabilities. Quick introduction to what's possible."
      },
      {
        id: "3-6",
        title: "Model Context Protocol",
        creator: "Anthropic",
        url: "https://www.anthropic.com/news/model-context-protocol",
        type: "article",
        duration: "15 min",
        difficulty: "Light-tech",
        whyValuable: "How Claude connects to external tools and data sources. Essential for building powerful agents."
      }
    ],
    exercise: {
      id: "ex-3",
      title: "Build an Intelligent Task Router",
      description: "Create an agent that analyzes incoming requests and routes them to the appropriate workflow based on decision logic.",
      objective: "Build an agent with memory (context) and decision-making (routing).",
      steps: [
        "Define 3 categories of requests (e.g., 'urgent', 'research', 'routine')",
        "Create decision criteria for each category",
        "Add context memory (user preferences, past requests)",
        "Implement routing logic with Claude Code",
        "Test with 10 different request types"
      ],
      starterPrompt: "I want to build a task routing agent with Claude Code. It should:\n\n1. Take an incoming request\n2. Analyze it against these categories: [URGENT: time-sensitive, blockers], [RESEARCH: needs investigation], [ROUTINE: standard process]\n3. Remember user preferences (e.g., 'prefers async updates')\n4. Route to the appropriate response template\n5. Track what it's done for future context\n\nHelp me implement this with decision logic and memory.",
      successCriteria: [
        "Agent correctly categorizes 8/10 test requests",
        "Decision logic is explainable",
        "Agent references past context in responses"
      ],
      tips: [
        "Start with clear, mutually exclusive categories",
        "Add 'uncertain' as a valid routing option",
        "Memory should be selective — not everything is worth remembering"
      ]
    },
    quiz: [
      {
        id: "q3-1",
        question: "What does 'tool use' enable an AI agent to do?",
        options: [
          "Generate better text",
          "Interact with external systems, APIs, and data sources",
          "Run faster",
          "Avoid hallucinations completely"
        ],
        correctIndex: 1,
        explanation: "Tools extend what agents can do beyond text generation. They can search the web, query databases, send emails, and more."
      },
      {
        id: "q3-2",
        question: "An agent needs to remember user preferences across sessions. What type of memory is this?",
        options: [
          "Working memory (short-term)",
          "Episodic memory (specific events)",
          "Semantic memory (facts and preferences)",
          "Procedural memory (how to do things)"
        ],
        correctIndex: 2,
        explanation: "Semantic memory stores facts and preferences that persist across sessions. It's different from remembering specific conversations (episodic)."
      },
      {
        id: "q3-3",
        question: "Your agent needs to decide: escalate to human or handle automatically. What's the best approach?",
        scenario: "Building a customer support triage agent.",
        options: [
          "Always escalate to be safe",
          "Never escalate to be efficient",
          "Define clear criteria (e.g., sentiment, complexity, value) and confidence thresholds",
          "Random selection"
        ],
        correctIndex: 2,
        explanation: "Good decision logic is explicit and measurable. Define what triggers escalation and what confidence level is needed for autonomous handling."
      },
      {
        id: "q3-4",
        question: "What is the 'ReAct' pattern in AI agents?",
        options: [
          "A JavaScript framework for agents",
          "Alternating between reasoning (thinking) and acting (using tools)",
          "Reacting quickly to user input",
          "A type of neural network"
        ],
        correctIndex: 1,
        explanation: "ReAct (Reasoning + Acting) is a pattern where agents explicitly think through a problem, then take an action, then observe results, and repeat."
      },
      {
        id: "q3-5",
        question: "Your agent has access to web search. When should it decide NOT to search?",
        options: [
          "Never — always search to be thorough",
          "When the information is already in context or the query is about reasoning, not facts",
          "When the user doesn't ask",
          "When it's faster not to"
        ],
        correctIndex: 1,
        explanation: "Smart tool use means knowing when NOT to use a tool. If the answer is already available or the task is reasoning-based, searching adds noise."
      },
      {
        id: "q3-6",
        question: "How should an agent handle a request it's uncertain about?",
        options: [
          "Make its best guess silently",
          "Refuse to answer",
          "Acknowledge uncertainty and either ask for clarification or escalate",
          "Search the internet indefinitely"
        ],
        correctIndex: 2,
        explanation: "Good agents are calibrated — they know what they don't know. Acknowledging uncertainty and taking appropriate action (clarify or escalate) builds trust."
      }
    ]
  },

  // ===== MODULE 4: REAL BUSINESS AGENTS =====
  {
    id: 4,
    slug: "real-business-agents",
    title: "Real Business Agents",
    subtitle: "Practicality",
    description: "Apply everything you've learned to build agents that solve actual business problems across PM, ops, recruiting, content, and research.",
    purpose: "Practicality — You select: a real problem to solve.",
    duration: "2 hours",
    outcomes: [
      "Map agent patterns to business domains",
      "Identify high-impact automation opportunities",
      "Design agents for specific use cases",
      "Understand domain-specific considerations",
      "Build a production-ready business agent"
    ],
    accentColor: "amber",
    icon: "💼",
    resources: [
      {
        id: "4-1",
        title: "Why Agents Are the Next Frontier of Generative AI",
        creator: "McKinsey",
        url: "https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/why-agents-are-the-next-frontier-of-generative-ai",
        type: "article",
        duration: "30 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Strategic overview of how enterprises are deploying agents. Understand the business landscape."
      },
      {
        id: "4-2",
        title: "How AI Will Impact Product Management",
        creator: "Lenny's Newsletter",
        url: "https://www.lennysnewsletter.com/p/how-ai-will-impact-product-management",
        type: "article",
        duration: "25 min",
        difficulty: "Conceptual-deep",
        whyValuable: "PM-specific analysis of how AI changes the role. Directly relevant to your work."
      },
      {
        id: "4-3",
        title: "AI Workflow Productivity Guide",
        creator: "a16z (Andreessen Horowitz)",
        url: "https://a16z.com/ai-workflow-productivity/",
        type: "article",
        duration: "20 min",
        difficulty: "Light-tech",
        whyValuable: "Framework for thinking about AI agents for different business tasks. Practical categorization."
      },
      {
        id: "4-4",
        title: "AI Voice Agents: 2025 Update",
        creator: "a16z (Andreessen Horowitz)",
        url: "https://a16z.com/ai-voice-agents-2025-update/",
        type: "article",
        duration: "20 min",
        difficulty: "Light-tech",
        whyValuable: "Real-world lessons from deploying AI agents at scale. Learn from practitioners."
      },
      {
        id: "4-5",
        title: "Why PMs Are Best Positioned to Thrive in an AI World",
        creator: "Lenny's Newsletter",
        url: "https://www.lennysnewsletter.com/p/why-pms-are-best-positioned-to-thrive",
        type: "article",
        duration: "15 min",
        difficulty: "Zero-tech",
        whyValuable: "Why your PM skills translate perfectly to AI agent building. Confidence booster."
      },
      {
        id: "4-6",
        title: "Claude's Character",
        creator: "Anthropic",
        url: "https://www.anthropic.com/research/claude-character",
        type: "article",
        duration: "20 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Deep dive into how Claude is designed. Understand the foundation you're building on."
      }
    ],
    exercise: {
      id: "ex-4",
      title: "Build Your Domain Agent",
      description: "Create a production-ready agent for your specific business domain.",
      objective: "Ship an agent that solves a real problem in your work.",
      steps: [
        "Choose your domain: PM, Ops, Recruiting, Content, or Research",
        "Define the specific problem (use the template below)",
        "Design the workflow with inputs, steps, and outputs",
        "Implement with Claude Code",
        "Test with real data from your work"
      ],
      starterPrompt: "I'm building a [DOMAIN] agent to solve this problem:\n\nPROBLEM: [Specific pain point]\nCURRENT PROCESS: [How I do it manually]\nDESIRED OUTPUT: [What the agent should produce]\nFREQUENCY: [How often I need this]\n\nHelp me design and implement this agent with Claude Code. Make it production-ready, not a toy.",
      successCriteria: [
        "Agent handles real inputs from your work",
        "Output quality is usable (not perfect, but usable)",
        "You would actually use this in your daily workflow"
      ],
      tips: [
        "Start with YOUR most painful manual task",
        "Don't try to replace an entire job — just one workflow",
        "The best first agent saves you 30+ minutes per week"
      ]
    },
    quiz: [
      {
        id: "q4-1",
        question: "You're a PM building a competitor monitoring agent. What's the best scope for v1?",
        options: [
          "Monitor all competitors across all channels in real-time",
          "Track pricing changes for top 3 competitors, weekly summary",
          "Build a complete competitive intelligence platform",
          "Just use Google Alerts"
        ],
        correctIndex: 1,
        explanation: "Good v1 scope is narrow and valuable. Top 3 competitors + pricing + weekly cadence is specific enough to build and useful enough to matter."
      },
      {
        id: "q4-2",
        question: "An ops team wants to automate vendor invoice processing. What should the agent NOT do in v1?",
        options: [
          "Extract key fields from invoices",
          "Match invoices to purchase orders",
          "Automatically approve and pay invoices",
          "Flag discrepancies for review"
        ],
        correctIndex: 2,
        explanation: "Auto-approval involves financial risk. v1 should handle extraction, matching, and flagging — humans approve and pay. Add automation after trust is built."
      },
      {
        id: "q4-3",
        question: "What makes recruiting automation agents risky?",
        scenario: "Your company wants to use AI to screen resumes.",
        options: [
          "They're expensive",
          "They might reproduce historical biases and create legal liability",
          "They're slow",
          "Candidates don't like them"
        ],
        correctIndex: 1,
        explanation: "AI trained on historical hiring data can perpetuate bias. This creates legal risk and ethical issues. Human oversight is essential in hiring."
      },
      {
        id: "q4-4",
        question: "A content agent produces good drafts but inconsistent formatting. How do you fix this?",
        options: [
          "Use a bigger model",
          "Add a final formatting/standardization step with explicit templates",
          "Hope it improves over time",
          "Remove the agent and do it manually"
        ],
        correctIndex: 1,
        explanation: "Consistency comes from explicit templates and a dedicated formatting step. Don't expect the creative step to also handle standardization."
      },
      {
        id: "q4-5",
        question: "Which metric best measures if a business agent is successful?",
        options: [
          "How impressive the AI technology is",
          "Time saved per week on the specific task",
          "Number of API calls",
          "Length of agent output"
        ],
        correctIndex: 1,
        explanation: "Business agents are measured by business value: time saved, errors reduced, throughput increased. The technology is just a means to an end."
      },
      {
        id: "q4-6",
        question: "Your research agent is great at gathering info but users complain it's 'too much.' What should you add?",
        options: [
          "More data sources",
          "Longer outputs",
          "A synthesis/summarization step that extracts key insights",
          "Faster processing"
        ],
        correctIndex: 2,
        explanation: "Raw information overwhelms. A synthesis step that distills findings into actionable insights makes the agent actually useful for decision-making."
      }
    ]
  },

  // ===== MODULE 5: AUTOMATION WITHOUT FEAR =====
  {
    id: 5,
    slug: "automation-without-fear",
    title: "Automation Without Fear",
    subtitle: "Power",
    description: "Connect your agents to triggers, external systems, and reliability patterns. Build confidence to let agents run autonomously.",
    purpose: "Power — You connect: triggers, automations, reliability patterns.",
    duration: "2 hours",
    outcomes: [
      "Design trigger-based agent activation",
      "Implement error handling and fallbacks",
      "Build monitoring and alerting",
      "Create human-in-the-loop checkpoints",
      "Ship agents that run reliably"
    ],
    accentColor: "cyan",
    icon: "⚡",
    resources: [
      {
        id: "5-1",
        title: "Core Views on AI Safety",
        creator: "Anthropic",
        url: "https://www.anthropic.com/news/core-views-on-ai-safety",
        type: "article",
        duration: "25 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Anthropic's philosophy on safe AI deployment. Essential mindset for building trustworthy agents."
      },
      {
        id: "5-2",
        title: "Claude's Extended Thinking",
        creator: "Anthropic",
        url: "https://www.anthropic.com/news/visible-extended-thinking",
        type: "article",
        duration: "15 min",
        difficulty: "Light-tech",
        whyValuable: "How Claude handles complex reasoning. Understand capabilities for reliable automation."
      },
      {
        id: "5-3",
        title: "Product Manager is an Unfair Role",
        creator: "Lenny's Newsletter",
        url: "https://www.lennysnewsletter.com/p/product-manager-is-an-unfair-role",
        type: "article",
        duration: "20 min",
        difficulty: "Zero-tech",
        whyValuable: "How to leverage AI tools as a PM. Practical automation strategies from Tal Raviv."
      },
      {
        id: "5-4",
        title: "What Are Webhooks?",
        creator: "Zapier",
        url: "https://zapier.com/blog/what-are-webhooks/",
        type: "article",
        duration: "10 min",
        difficulty: "Zero-tech",
        whyValuable: "Non-technical explanation of automated triggers. Foundation for event-driven agents."
      },
      {
        id: "5-5",
        title: "Claude Code Best Practices for Reliability",
        creator: "Anthropic",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
        type: "article",
        duration: "20 min",
        difficulty: "Light-tech",
        whyValuable: "Real patterns from teams using Claude Code in production. Practical reliability lessons."
      },
      {
        id: "5-6",
        title: "How Close Is AI to Replacing Product Managers?",
        creator: "Lenny's Newsletter",
        url: "https://www.lennysnewsletter.com/p/how-close-is-ai-to-replacing-product",
        type: "article",
        duration: "25 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Data-driven analysis of AI capabilities. Understand what to trust and what to verify."
      }
    ],
    exercise: {
      id: "ex-5",
      title: "Add Reliability to Your Agent",
      description: "Take your business agent and add production-grade reliability: error handling, logging, and human checkpoints.",
      objective: "Transform a working agent into a trustworthy automated system.",
      steps: [
        "Identify what can go wrong (list 5 failure modes)",
        "Add error handling for each failure",
        "Implement logging for debugging",
        "Add a human checkpoint for high-risk decisions",
        "Create an alert for when the agent fails"
      ],
      starterPrompt: "I have a working agent that [DESCRIBE]. I want to make it production-ready.\n\nFailure modes I'm worried about:\n1. [Input might be malformed]\n2. [External API might be slow/down]\n3. [Output might be low quality]\n4. [Edge case: ...]\n5. [Edge case: ...]\n\nHelp me add:\n- Error handling with graceful fallbacks\n- Logging so I can debug issues\n- A human checkpoint before [HIGH-RISK ACTION]\n- Alerts when something goes wrong",
      successCriteria: [
        "Agent handles all 5 failure modes gracefully",
        "Logs provide enough info to debug issues",
        "Human gets notified for high-risk decisions",
        "You trust this agent to run while you're asleep"
      ],
      tips: [
        "The goal is not 'never fail' but 'fail gracefully'",
        "Start with alerts that are too sensitive, then tune down",
        "Your first human checkpoint should be very conservative"
      ]
    },
    quiz: [
      {
        id: "q5-1",
        question: "What's the primary purpose of error handling in agents?",
        options: [
          "To make agents never fail",
          "To ensure agents fail gracefully and you know when/why they failed",
          "To slow down the agent",
          "To impress stakeholders"
        ],
        correctIndex: 1,
        explanation: "All systems fail. Good error handling means failures are contained, logged, and recoverable — not hidden or catastrophic."
      },
      {
        id: "q5-2",
        question: "Your agent sends automated emails. What's the right human checkpoint?",
        scenario: "Building an outreach automation.",
        options: [
          "Human approves every email",
          "No checkpoint — trust the AI",
          "Human approves templates and samples; agent sends within approved patterns",
          "Human reads all emails after they're sent"
        ],
        correctIndex: 2,
        explanation: "Balance automation with control. Approve patterns/templates upfront, let the agent operate within those guardrails, spot-check outputs."
      },
      {
        id: "q5-3",
        question: "What should trigger an alert for your agent?",
        options: [
          "Every successful run",
          "Failures, unusual patterns, and decisions the agent isn't confident about",
          "Nothing — alerts are annoying",
          "Only complete system crashes"
        ],
        correctIndex: 1,
        explanation: "Alert on things that need human attention: failures, anomalies, low-confidence decisions. Too many alerts = ignored alerts."
      },
      {
        id: "q5-4",
        question: "An agent's external API is slow. What's the best fallback?",
        options: [
          "Wait forever until it responds",
          "Crash immediately",
          "Set a timeout, use cached data if available, or skip that step gracefully",
          "Ignore the issue"
        ],
        correctIndex: 2,
        explanation: "Resilient systems have timeouts and fallbacks. Use cached data, skip non-critical steps, or queue for later — don't hang or crash."
      },
      {
        id: "q5-5",
        question: "How do you build trust in an agent over time?",
        options: [
          "Launch at full automation immediately",
          "Start conservative (more human oversight), measure success, gradually expand autonomy",
          "Never trust AI",
          "Trust the AI completely from day one"
        ],
        correctIndex: 1,
        explanation: "Trust is earned through demonstrated reliability. Start with guardrails, measure outcomes, expand autonomy as the agent proves itself."
      },
      {
        id: "q5-6",
        question: "What's the most important thing to log for debugging agent issues?",
        options: [
          "Just the final output",
          "Input, each decision point, tool calls, and output — the full reasoning trace",
          "Nothing — logs are a waste of space",
          "Only errors"
        ],
        correctIndex: 1,
        explanation: "Good logs let you replay what the agent was thinking. Input + decisions + tool calls + output = complete debugging context."
      }
    ]
  },

  // ===== MODULE 6: SHIP YOUR FIRST POWERFUL AGENT =====
  {
    id: 6,
    slug: "ship-your-agent",
    title: "Ship Your First Powerful Agent",
    subtitle: "Transformation",
    description: "This is it. Build and ship a complete, production-grade AI agent that solves a real problem. You'll leave with something you made.",
    purpose: "Transformation — You ship: one complete AI agent that solves a real workflow problem.",
    duration: "3 hours",
    outcomes: [
      "Complete a production-grade AI agent",
      "Document your agent for handoff",
      "Test with real-world scenarios",
      "Ship and share your creation",
      "Plan your next agent"
    ],
    accentColor: "violet",
    icon: "🚀",
    resources: [
      {
        id: "6-1",
        title: "Claude Pro Announcement",
        creator: "Anthropic",
        url: "https://www.anthropic.com/news/claude-pro",
        type: "article",
        duration: "10 min",
        difficulty: "Zero-tech",
        whyValuable: "See how Anthropic ships AI products. Apply this mindset to your agent."
      },
      {
        id: "6-2",
        title: "How to Do Great Work",
        creator: "Paul Graham",
        url: "https://paulgraham.com/greatwork.html",
        type: "article",
        duration: "30 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Essays on doing great work. The mindset you need to actually ship, not just tinker."
      },
      {
        id: "6-3",
        title: "YC Requests for Startups 2025",
        creator: "Y Combinator",
        url: "https://www.ycombinator.com/rfs",
        type: "article",
        duration: "20 min",
        difficulty: "Zero-tech",
        whyValuable: "What YC wants to fund in AI. Inspiration for what to build and market validation."
      },
      {
        id: "6-4",
        title: "Show Your Work",
        creator: "Austin Kleon",
        url: "https://austinkleon.com/show-your-work/",
        type: "article",
        duration: "10 min",
        difficulty: "Zero-tech",
        whyValuable: "Why sharing what you build matters. Inspiration to put your agent out there."
      },
      {
        id: "6-5",
        title: "Claude Code Full Reference",
        creator: "Anthropic",
        url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        type: "documentation",
        duration: "20 min",
        difficulty: "Light-tech",
        whyValuable: "Complete reference for everything Claude Code can do. Use this while building."
      },
      {
        id: "6-6",
        title: "AI Trends: Agents and Automation",
        creator: "a16z",
        url: "https://a16z.com/ai/",
        type: "article",
        duration: "15 min",
        difficulty: "Conceptual-deep",
        whyValuable: "Where AI agents are heading. Strategic context for your building journey."
      }
    ],
    exercise: {
      id: "ex-6",
      title: "Ship Your Capstone Agent",
      description: "Build a complete AI agent that solves a real problem you face. This is your transformation moment.",
      objective: "Ship a powerful, production-grade agent you're proud of.",
      steps: [
        "Define your agent's mission (one sentence)",
        "Design the complete workflow (inputs → steps → outputs)",
        "Implement with Claude Code (use everything you've learned)",
        "Add reliability (error handling, logging, checkpoints)",
        "Test with 5 real scenarios",
        "Document how it works",
        "Ship it and share"
      ],
      starterPrompt: "I'm ready to build my capstone agent. Here's my plan:\n\n**MISSION:** [One sentence: what problem does this agent solve?]\n\n**WORKFLOW:**\n- Input: [What triggers the agent?]\n- Step 1: [First action]\n- Step 2: [Second action]\n- Step 3: [Third action]\n- Output: [What does the agent produce?]\n\n**TOOLS NEEDED:** [Web search? APIs? File access?]\n\n**RELIABILITY:** [Error handling, checkpoints, logging]\n\nHelp me build this complete, production-grade agent with Claude Code.",
      successCriteria: [
        "Agent runs end-to-end without manual intervention",
        "Handles at least 3 edge cases gracefully",
        "Produces output you would actually use",
        "You can explain how it works to someone else",
        "You've shared it (LinkedIn, Twitter, or with a colleague)"
      ],
      tips: [
        "Done is better than perfect",
        "If it saves you 10 minutes per week, it's worth it",
        "Your first agent won't be your best — but it will be your first",
        "Ship it, then iterate"
      ]
    },
    quiz: [
      {
        id: "q6-1",
        question: "What's the biggest mistake people make when building their first agent?",
        options: [
          "Making it too simple",
          "Trying to automate too much in v1",
          "Testing too much",
          "Sharing it too early"
        ],
        correctIndex: 1,
        explanation: "Scope creep kills projects. A focused agent that does one thing well beats a complex agent that doesn't work. Start narrow, expand later."
      },
      {
        id: "q6-2",
        question: "Your agent works but produces inconsistent quality. What should you do?",
        options: [
          "Ship it anyway — v1 doesn't need to be perfect",
          "Add a quality-check step that validates output against criteria",
          "Rebuild from scratch",
          "Abandon the project"
        ],
        correctIndex: 1,
        explanation: "Quality gates solve inconsistency. Add a step that checks output against explicit criteria and either fixes issues or flags for human review."
      },
      {
        id: "q6-3",
        question: "What makes good agent documentation?",
        options: [
          "A 50-page technical specification",
          "Nothing — code is self-documenting",
          "What it does, how to use it, what can go wrong, and how to fix it",
          "Just the prompt"
        ],
        correctIndex: 2,
        explanation: "Good docs answer: What is this? How do I use it? What might break? How do I fix it? This enables others (and future you) to operate the agent."
      },
      {
        id: "q6-4",
        question: "You've shipped your agent. What's the most valuable next step?",
        options: [
          "Build a completely different agent",
          "Use it for a week, collect feedback, and iterate",
          "Consider it done forever",
          "Rebuild it with a different AI model"
        ],
        correctIndex: 1,
        explanation: "Real learning comes from use. Run your agent in real conditions, see where it struggles, and improve it. Iteration beats perfection."
      },
      {
        id: "q6-5",
        question: "Why is sharing your agent publicly valuable?",
        options: [
          "To get likes and followers",
          "To demonstrate your capabilities and inspire others",
          "It's not valuable — keep it secret",
          "To sell it immediately"
        ],
        correctIndex: 1,
        explanation: "Sharing builds your reputation as a builder, provides accountability to finish, and inspires others. The AI builder community grows through sharing."
      },
      {
        id: "q6-6",
        question: "What mindset separates successful agent builders?",
        options: [
          "Waiting until they fully understand AI before building",
          "Building, shipping, learning, and iterating — action over perfection",
          "Only working on agents that are guaranteed to succeed",
          "Copying exactly what others have built"
        ],
        correctIndex: 1,
        explanation: "The best way to learn is by doing. Ship something, see what happens, improve it. This iterative mindset — not perfection — creates real builders."
      }
    ]
  },

  // ===== MODULE 7: FINAL CHALLENGE - LINKEDIN CONTENT AGENT =====
  {
    id: 7,
    slug: "linkedin-content-agent",
    title: "Final Challenge: LinkedIn Content Agent",
    subtitle: "The Capstone Project",
    description: "Put everything you've learned into action. Build a real AI agent that analyzes any LinkedIn creator's content style and generates new posts in their voice. This is your graduation project.",
    purpose: "Mastery — You prove you can build production-grade agents",
    duration: "3-4 hours",
    outcomes: [
      "Build a complete agent from scratch without hand-holding",
      "Apply workflow decomposition to a real problem",
      "Implement tool usage for content analysis",
      "Create memory systems for style patterns",
      "Ship a portfolio-worthy project",
      "Earn your 'AI Agent Builder' credential"
    ],
    accentColor: "violet",
    icon: "🏆",
    resources: [
      {
        id: "7-1",
        title: "Building Effective Agents (Deep Dive)",
        creator: "Anthropic",
        url: "https://www.anthropic.com/research/building-effective-agents",
        type: "article",
        duration: "20 min",
        difficulty: "Light-tech",
        whyValuable: "Re-read this with fresh eyes. Apply every pattern to your LinkedIn agent."
      },
      {
        id: "7-2",
        title: "Context Engineering for AI Agents",
        creator: "Anthropic",
        url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
        type: "article",
        duration: "25 min",
        difficulty: "Light-tech",
        whyValuable: "How to structure style information for consistent content generation."
      },
      {
        id: "7-3",
        title: "Prompt Engineering Overview",
        creator: "Anthropic",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
        type: "documentation",
        duration: "15 min",
        difficulty: "Light-tech",
        whyValuable: "Official guide on crafting prompts for high-quality content generation with Claude."
      },
      {
        id: "7-4",
        title: "Writing Tools for Agents",
        creator: "Anthropic",
        url: "https://www.anthropic.com/engineering/writing-tools-for-agents",
        type: "article",
        duration: "20 min",
        difficulty: "Light-tech",
        whyValuable: "How to design evaluation and validation for your content agent."
      },
      {
        id: "7-5",
        title: "The Swag Wala PM YouTube",
        creator: "Shravan Tickoo",
        url: "https://www.youtube.com/@TheSwagWalaPM",
        type: "video",
        duration: "30 min",
        difficulty: "Zero-tech",
        whyValuable: "Study real LinkedIn creator patterns. Analyze these posts for your style extraction practice."
      },
      {
        id: "7-6",
        title: "Claude Code Best Practices",
        creator: "Anthropic",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
        type: "article",
        duration: "15 min",
        difficulty: "Light-tech",
        whyValuable: "Patterns for building reliable agents. Apply to your capstone project."
      }
    ],
    exercise: {
      id: "ex-7",
      title: "Build the LinkedIn Content Agent",
      description: "Your final challenge: Build a complete AI agent that can analyze any LinkedIn creator's style and generate new posts that sound authentically like them.",
      objective: "Create a production-ready LinkedIn Content Cloner Agent that passes the 'fooled you' test — posts so authentic that followers can't tell if the creator wrote them.",
      steps: [
        "Step 1: STYLE EXTRACTION — Build a module that takes 5-10 sample posts from a creator and extracts their unique style fingerprint (tone, structure, vocabulary, emoji usage, hook patterns, CTA style)",
        "Step 2: PATTERN ANALYSIS — Create a component that identifies recurring themes, post formats (story, list, hot take, how-to), and engagement triggers",
        "Step 3: TOPIC RESEARCH — Add capability to generate relevant topic ideas based on the creator's niche and current trends",
        "Step 4: CONTENT GENERATION — Build the main generation engine that creates new posts matching the extracted style",
        "Step 5: QUALITY ASSURANCE — Implement validation that checks generated posts against the style fingerprint",
        "Step 6: ITERATION LOOP — Add ability to refine outputs based on feedback",
        "Step 7: DOCUMENTATION — Write clear docs so anyone can use your agent"
      ],
      starterPrompt: `I want to build a LinkedIn Content Agent. Here's what I need:

INPUT: 5-10 sample LinkedIn posts from a creator

ANALYSIS PHASE:
First, analyze these posts and extract:
1. **Voice & Tone**: Formal/casual, confident/humble, direct/nuanced
2. **Structure Patterns**: How do they open? How long are paragraphs? Do they use line breaks?
3. **Hook Style**: What attention-grabbing patterns do they use?
4. **Vocabulary**: Signature phrases, industry jargon, avoided words
5. **Emoji Usage**: Which emojis, how often, where placed
6. **CTA Patterns**: How do they end posts? What actions do they request?
7. **Content Themes**: What topics do they repeatedly cover?

OUTPUT: A "Style Fingerprint" document I can reference

---

Now I'll give you [CREATOR NAME]'s posts. Analyze them using this framework.

[PASTE 5-10 POSTS HERE]`,
      successCriteria: [
        "Agent can analyze any creator's style from sample posts",
        "Generated posts match the creator's voice (pass the 'fooled you' test)",
        "Output includes proper LinkedIn formatting (line breaks, emojis, CTAs)",
        "Agent can generate posts on NEW topics while maintaining style",
        "Quality check catches posts that don't match the style",
        "The agent is documented and reusable"
      ],
      tips: [
        "Start with a creator you know well — you'll catch style mistakes faster",
        "Test with 3 different creators to ensure your agent isn't overfitted",
        "The style fingerprint is the foundation — spend time getting it right",
        "LinkedIn posts need 'scroll-stopping' hooks — prioritize this",
        "Real creators evolve — build in ability to update the style model"
      ]
    },
    quiz: [
      {
        id: "q7-1",
        question: "You're building the style extraction component. What should you prioritize analyzing first?",
        scenario: "You have 10 sample posts from a LinkedIn creator and need to build the style fingerprint.",
        options: [
          "Word count and reading time",
          "Hook patterns and opening lines — they determine engagement",
          "The creator's job title",
          "Which hashtags they use"
        ],
        correctIndex: 1,
        explanation: "Hooks are the most distinctive and important element. A post lives or dies in the first line. Master the creator's hook style first, then build out from there."
      },
      {
        id: "q7-2",
        question: "Your agent generates posts that are 'technically correct' but feel generic. What's missing?",
        options: [
          "More sample posts to analyze",
          "Signature phrases, unique vocabulary, and distinctive opinions",
          "Longer outputs",
          "More emojis"
        ],
        correctIndex: 1,
        explanation: "Authenticity comes from specificity. Generic posts lack the creator's signature phrases ('Here's the thing...'), unique vocabulary, and distinctive viewpoints that make them recognizable."
      },
      {
        id: "q7-3",
        question: "How should you validate that generated content matches the creator's style?",
        options: [
          "Check if it's grammatically correct",
          "Count the words",
          "Compare against the style fingerprint: tone, structure, hooks, vocabulary, formatting",
          "Just publish and see what happens"
        ],
        correctIndex: 2,
        explanation: "Quality validation requires checking against all elements of the style fingerprint. Does it open like they would? Use their phrases? Match their paragraph rhythm? This systematic check catches style drift."
      },
      {
        id: "q7-4",
        question: "A creator posts about product management, but you want to generate a post about their weekend hiking trip. What should the agent do?",
        options: [
          "Refuse — it's off-topic",
          "Generate it in their voice but adapted to personal content style",
          "Copy a hiking post from someone else",
          "Generate a generic hiking post"
        ],
        correctIndex: 1,
        explanation: "Good agents adapt. The creator's voice stays consistent even when topics change. Your agent should apply their tone, structure, and personality to ANY topic — that's true style transfer."
      },
      {
        id: "q7-5",
        question: "You've built the agent. What's the best way to test if it truly captures the creator's style?",
        options: [
          "Generate 100 posts and review them yourself",
          "Show generated posts to someone who follows the creator and ask if it sounds like them",
          "Check if LinkedIn's algorithm promotes it",
          "Compare word counts"
        ],
        correctIndex: 1,
        explanation: "The 'fooled you' test: If someone familiar with the creator can't tell the difference, your agent works. External validation from real followers is the ultimate quality check."
      },
      {
        id: "q7-6",
        question: "You're ready to ship. What documentation is essential for your LinkedIn Content Agent?",
        options: [
          "Just the prompt is enough",
          "How to use it (input format), what it produces, how to update the style model, and known limitations",
          "A 50-page technical spec",
          "Nothing — it's self-explanatory"
        ],
        correctIndex: 1,
        explanation: "Essential docs: How to provide sample posts, what the output looks like, how to refresh the style for evolving creators, and what the agent can't do well. This makes your agent usable by others."
      }
    ]
  }
];

// Helper function to get module by slug
export function getModuleBySlug(slug: string): Module | undefined {
  return modules.find(m => m.slug === slug);
}

// Helper function to get module by ID
export function getModuleById(id: number): Module | undefined {
  return modules.find(m => m.id === id);
}
