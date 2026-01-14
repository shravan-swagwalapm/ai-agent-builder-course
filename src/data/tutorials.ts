// ===== TUTORIAL STEPS FOR ALL MODULES =====
// Each module has detailed, hands-on tutorial content

export interface TryThis {
  instruction: string;
  prompt: string;
}

export interface TutorialStep {
  id: string;
  title: string;
  duration: string;
  content: string;
  keyInsight: string;
  example?: string;
  tryThis?: TryThis;
}

export interface ModuleTutorial {
  moduleId: number;
  steps: TutorialStep[];
}

export const moduleTutorials: ModuleTutorial[] = [
  // ===== MODULE 1: AI AGENTS FOR OPERATORS =====
  {
    moduleId: 1,
    steps: [
      {
        id: "1-1",
        title: "What is an AI Agent?",
        duration: "8 min",
        content: `An AI agent is fundamentally different from a chatbot. While a chatbot responds to your questions, an **agent takes action on your behalf**.

Think of it this way:
- **Chatbot**: "Here's information about flights to Tokyo"
- **Agent**: "I've found 3 flights, compared prices, checked your calendar, and booked the best option for you"

The key difference is **autonomy**. An agent can:
- Make decisions based on context
- Use tools (search, APIs, databases)
- Execute multi-step workflows
- Learn from outcomes

For operators and PMs, this means you can now automate not just repetitive tasks, but **tasks that require judgment**.`,
        keyInsight: "An agent doesn't just answer—it decides and acts. This is the shift from 'AI as a tool' to 'AI as a teammate'.",
        example: `**Real Example**: A support ticket agent doesn't just summarize the ticket. It:
1. Reads the ticket
2. Checks customer history
3. Categorizes by urgency
4. Drafts a response
5. Routes to the right team

All without human intervention.`,
        tryThis: {
          instruction: "Experience the difference yourself. Open Claude and try this prompt:",
          prompt: `I want you to act as an AI agent, not just a chatbot. 

Here's a task: "Plan a team offsite for 10 people in March"

First, show me how a chatbot would respond (just giving information).
Then, show me how an agent would respond (making decisions and taking actions).

Explain the difference in your approach.`
        }
      },
      {
        id: "1-2",
        title: "Why Agents Matter for Operators",
        duration: "10 min",
        content: `As a PM, operator, or business professional, you deal with **high-judgment, repetitive workflows** every day:

- Reviewing documents and extracting key points
- Researching competitors and summarizing findings
- Triaging requests and routing to the right people
- Creating reports from multiple data sources
- Following up on action items

These tasks are:
- ✅ Repetitive (you do them often)
- ✅ Structured (they follow patterns)
- ✅ Judgment-based (they need thinking, not just copying)

This is exactly where agents excel. They're not replacing your strategic thinking—they're **handling the cognitive grunt work** so you can focus on decisions that matter.

**The Operator's Edge**: You understand workflows better than engineers. You know where the bottlenecks are, what "good" looks like, and what edge cases exist. This makes you uniquely qualified to design agents.`,
        keyInsight: "You don't need to code to build agents. You need to understand workflows—and that's your superpower.",
        example: `**Before Agents**: A PM spends 3 hours weekly compiling competitive intelligence from 10 sources into a summary.

**After Agents**: An agent monitors those sources, extracts updates, and delivers a weekly brief. The PM spends 15 minutes reviewing and adding strategic commentary.

Time saved: 2.75 hours/week = 143 hours/year`,
        tryThis: {
          instruction: "Map your own workflow. Use this prompt:",
          prompt: `Help me identify agent opportunities in my work.

I'm a [YOUR ROLE] and here are 5 tasks I do repeatedly:
1. [Task 1]
2. [Task 2]
3. [Task 3]
4. [Task 4]
5. [Task 5]

For each task, analyze:
- Is it repetitive? (How often?)
- Is it structured? (Does it follow a pattern?)
- Does it require judgment? (Or just data entry?)
- What's the input and output?

Then rank them by "agent potential" - which ones would benefit most from an AI agent?`
        }
      },
      {
        id: "1-3",
        title: "The Agent Building Blocks",
        duration: "12 min",
        content: `Every AI agent is built from four fundamental components. Understanding these will help you design better agents:

## 1. 🧠 The Brain (LLM)
The language model that does the thinking. In our case, Claude. It understands context, reasons through problems, and generates responses.

## 2. 🔧 Tools
External capabilities the agent can use:
- **Web search**: Find current information
- **File operations**: Read/write documents
- **APIs**: Connect to other services
- **Code execution**: Run calculations or scripts

## 3. 💾 Memory
How the agent remembers context:
- **Short-term**: Within a conversation
- **Long-term**: Across sessions (stored externally)
- **Working memory**: Current task state

## 4. 🎯 Instructions (System Prompt)
The rules and personality you give the agent:
- What it should do
- How it should behave
- What constraints it has
- What format to use

**The magic happens when these combine.** An agent with tools can take action. An agent with memory can learn. An agent with good instructions is reliable.`,
        keyInsight: "You're not coding—you're architecting. Deciding which tools, what memory, and what instructions creates the agent's capabilities.",
        example: `**Component Breakdown** of a Meeting Notes Agent:

🧠 Brain: Claude (understands natural language)
🔧 Tools: Calendar API, Email, Document creation
💾 Memory: Previous meeting summaries, attendee preferences
🎯 Instructions: "Extract action items, assign owners, set deadlines, send summary within 1 hour"

The agent = Brain + Tools + Memory + Instructions`,
        tryThis: {
          instruction: "Design your first agent architecture:",
          prompt: `I want to build a [AGENT TYPE] agent. Help me design its components:

**Purpose**: [What should this agent do?]

Now help me define:

1. **Brain**: What kind of reasoning does it need?
   - Simple classification?
   - Complex analysis?
   - Creative generation?

2. **Tools**: What external capabilities does it need?
   - Web search?
   - File access?
   - APIs?
   - Code execution?

3. **Memory**: What does it need to remember?
   - Nothing (stateless)?
   - Conversation context?
   - Long-term preferences?

4. **Instructions**: What rules should it follow?
   - Tone and style?
   - Output format?
   - Constraints and guardrails?

Draw me a simple diagram of how these connect.`
        }
      },
      {
        id: "1-4",
        title: "Claude Code: Your Agent Building Tool",
        duration: "10 min",
        content: `**Claude Code** is Anthropic's tool for building agents with natural language. Instead of writing code, you describe what you want, and Claude builds it.

## Why Claude Code for Operators?

1. **No coding required**: Describe in English, get working agents
2. **Iterative building**: "Make it also check email" → Done
3. **Real tools access**: Web search, file operations, code execution
4. **Rapid prototyping**: Build and test in minutes, not days

## How It Works

You interact with Claude Code through conversation:

\`\`\`
You: "Build me an agent that summarizes my Google Docs"
Claude: [Creates the agent, explains how it works]
You: "Also add a section for action items"
Claude: [Updates the agent]
You: "Test it on this document"
Claude: [Runs the agent, shows results]
\`\`\`

## What Makes It Different

Traditional development:
1. Learn programming language
2. Understand APIs
3. Write code
4. Debug errors
5. Deploy

Claude Code:
1. Describe what you want
2. Refine through conversation
3. Done

**You're the product manager of your agent.** You define requirements, Claude handles implementation.`,
        keyInsight: "Claude Code is like having a developer who speaks English. You focus on WHAT, Claude handles HOW.",
        example: `**Building an Agent in Claude Code**:

User: "I need an agent that monitors Hacker News for AI-related posts and sends me a daily digest"

Claude Code:
- Creates a web scraping workflow
- Filters for AI keywords
- Formats into a readable digest
- Sets up the scheduling logic

User: "Add sentiment analysis - I only want positive/exciting news"

Claude Code: [Updates agent with sentiment filtering]

Total time: 10 minutes. No code written by user.`,
        tryThis: {
          instruction: "Get hands-on with Claude Code. Try this:",
          prompt: `I want to experience building an agent with you.

Let's build a simple "Daily Standup Prep" agent together.

The agent should:
1. Ask me what I did yesterday
2. Ask me what I'm doing today
3. Ask me about any blockers
4. Format it into a clean standup update I can paste into Slack

Walk me through building this step by step. After each step, let me test it before moving on.

Start with Step 1.`
        }
      },
      {
        id: "1-5",
        title: "Your First Agent Opportunity",
        duration: "15 min",
        content: `Time to get concrete. By the end of this step, you'll have identified YOUR first agent project.

## The Perfect First Agent

Your first agent should be:

✅ **Small scope**: One clear workflow, not your entire job
✅ **Frequent**: Something you do at least weekly
✅ **Low risk**: If it fails, nothing terrible happens
✅ **Clear I/O**: Obvious input, obvious expected output
✅ **Personal pain**: Something YOU find annoying

## Bad First Agents
- ❌ "Automate all customer support" (too big)
- ❌ "Replace the sales team" (too ambitious)
- ❌ "Make strategic decisions" (too risky)

## Good First Agents
- ✅ "Summarize my meeting notes"
- ✅ "Draft weekly status updates"
- ✅ "Research a topic and create a brief"
- ✅ "Format data into a report template"
- ✅ "Triage my email into categories"

## The Selection Framework

Ask yourself:
1. **What task do I dread?** (Pain = motivation)
2. **What do I do repeatedly?** (Frequency = value)
3. **What has clear inputs/outputs?** (Clarity = buildability)
4. **What's low-stakes if it goes wrong?** (Safety = learning)

The intersection of these four is your first agent.`,
        keyInsight: "Your first agent isn't about impact—it's about learning. Pick something small enough to finish, annoying enough to motivate you.",
        example: `**First Agent Examples by Role**:

**Product Manager**:
- Competitive feature tracking
- User feedback categorization
- Sprint report generation

**Operations Manager**:
- Vendor invoice processing
- Meeting scheduling assistance
- Status report compilation

**Program Manager**:
- Risk log updates
- Stakeholder communication drafts
- Timeline change analysis

**Content Professional**:
- Content brief generation
- SEO keyword research
- Social media repurposing`,
        tryThis: {
          instruction: "Define your first agent now:",
          prompt: `Help me define my first AI agent project.

**My role**: [Your title]
**My biggest time wasters**:
1. [Task that takes too long]
2. [Task I find boring]
3. [Task I do too often]

For each task, evaluate:
- How often? (Daily/Weekly/Monthly)
- How long? (Minutes/Hours)
- How risky if wrong? (Low/Medium/High)
- Clear input/output? (Yes/No)

Based on this, recommend my FIRST agent project. It should be:
- Achievable in one session
- Valuable enough to motivate me
- Simple enough to succeed

Then write a one-paragraph "Agent Brief" I can use to build it:
- Purpose
- Input
- Steps
- Output`
        }
      }
    ]
  },

  // ===== MODULE 2: FROM PROMPTS TO WORKFLOWS =====
  {
    moduleId: 2,
    steps: [
      {
        id: "2-1",
        title: "Beyond Single Prompts",
        duration: "10 min",
        content: `Most people use AI with single prompts:
- "Summarize this document"
- "Write an email"
- "Explain this concept"

This works, but it's limited. **Real agents use workflows**—sequences of steps that transform inputs into valuable outputs.

## The Limitation of Single Prompts

Single prompt: "Research competitors and write a report"

Problems:
- Too vague → inconsistent quality
- No structure → misses important areas
- No verification → errors compound
- No reusability → start from scratch each time

## The Power of Workflows

Workflow approach:
1. **Define**: List top 5 competitors to analyze
2. **Gather**: For each, find pricing, features, positioning
3. **Analyze**: Compare across dimensions
4. **Synthesize**: Identify patterns and insights
5. **Format**: Create structured report with recommendations

Each step is clear, testable, and reusable.

## Workflow = Reliability

Single prompts are like asking someone to "figure it out." Workflows are like giving them a checklist. Checklists produce consistent results.`,
        keyInsight: "Workflows turn AI from a magic 8-ball into a reliable process. Break tasks into steps, and quality becomes predictable.",
        example: `**Single Prompt vs Workflow**:

❌ Single: "Help me prepare for my meeting with the VP"

✅ Workflow:
Step 1: "What's the meeting about?" → [User provides context]
Step 2: "What are the 3 key points you need to make?" → [Clarified goals]
Step 3: "What questions might they ask?" → [Anticipated challenges]  
Step 4: "Draft an agenda with talking points" → [Structured output]
Step 5: "What's your one-sentence ask?" → [Clear conclusion]

Same goal, 10x better preparation.`,
        tryThis: {
          instruction: "Transform a single prompt into a workflow:",
          prompt: `I usually ask AI: "[YOUR COMMON PROMPT]"

Help me transform this into a proper workflow.

Break it into 3-5 distinct steps where:
- Each step has ONE job
- Each step's output feeds the next
- Each step can be verified independently

For each step, define:
- Input (what it receives)
- Process (what it does)
- Output (what it produces)
- Quality check (how to verify it worked)

Then show me how to chain these together.`
        }
      },
      {
        id: "2-2",
        title: "Decomposition: The Core Skill",
        duration: "12 min",
        content: `**Decomposition** is breaking a complex task into atomic steps. It's the most important skill for building agents.

## Why Decomposition Matters

Complex task → Single prompt = Unreliable
Complex task → Multiple simple steps = Reliable

Each step is:
- Easier to get right
- Easier to debug when wrong
- Easier to improve independently
- Easier to reuse elsewhere

## The Decomposition Framework

For any task, ask:

1. **What's the input?** (Starting point)
2. **What's the output?** (End goal)
3. **What transformations happen?** (Middle steps)
4. **What decisions are made?** (Branch points)
5. **What could go wrong?** (Error cases)

## Atomic Steps

A step is "atomic" when:
- It does ONE thing
- It can succeed or fail clearly
- It doesn't depend on context from other steps
- You could explain it in one sentence

## Common Decomposition Patterns

**Serial**: Step 1 → Step 2 → Step 3 (linear flow)
**Parallel**: Steps 1a, 1b, 1c all at once → Combine
**Conditional**: If X → Step A, else → Step B
**Loop**: Repeat Step for each item in list`,
        keyInsight: "If you can't explain a step in one sentence, it's not atomic enough. Keep breaking it down.",
        example: `**Decomposing "Create a Project Brief"**:

❌ Not decomposed: "Write a project brief for the new feature"

✅ Decomposed:
1. **Extract**: Pull key info from source documents
2. **Define**: State the problem in one sentence
3. **Scope**: List what's in/out of scope
4. **Identify**: Name stakeholders and their concerns
5. **Outline**: Create success metrics
6. **Draft**: Write the narrative connecting these
7. **Review**: Check against template/standards

Each step is atomic and verifiable.`,
        tryThis: {
          instruction: "Practice decomposition:",
          prompt: `Help me decompose this task: "[YOUR TASK]"

Let's break it down systematically:

1. **Input Analysis**: What do I start with?
2. **Output Definition**: What exactly should the end result be?
3. **Step Identification**: What transformations happen between input and output?

For each step you identify:
- Name it in 3-5 words
- Describe it in one sentence
- Define its input
- Define its output
- Identify what could go wrong

Keep breaking down until each step is truly atomic (one clear action).

Show me the final workflow as a numbered list.`
        }
      },
      {
        id: "2-3",
        title: "Prompt Chaining",
        duration: "12 min",
        content: `**Prompt chaining** is connecting multiple AI calls where each output feeds the next input. It's how you build multi-step agents.

## The Chain Pattern

\`\`\`
[Input] → Prompt 1 → [Output 1]
                          ↓
                     Prompt 2 → [Output 2]
                                    ↓
                               Prompt 3 → [Final Output]
\`\`\`

Each prompt is specialized for its step. The chain creates sophistication from simplicity.

## Chain Design Principles

### 1. Clear Handoffs
Each output must be in the exact format the next step needs.
- Bad: Step 1 outputs prose, Step 2 expects JSON
- Good: Step 1 outputs structured data, Step 2 uses it directly

### 2. Context Preservation
Pass only what's needed. Too much context = confusion.
- Bad: Pass entire conversation history every time
- Good: Pass specific outputs needed for this step

### 3. Error Boundaries
Each step should validate its input before processing.
- If input is malformed → Clear error, stop chain
- If input is valid → Process and continue

### 4. Checkpoints
For long chains, save intermediate outputs.
- If step 5 fails, restart from step 4
- Don't lose work from successful steps`,
        keyInsight: "A chain is only as strong as its weakest handoff. Design your data formats carefully between steps.",
        example: `**Research Brief Chain**:

\`\`\`
Step 1: Topic Extraction
Input: "Research AI in healthcare"
Output: {topics: ["diagnosis AI", "drug discovery", "admin automation"]}

Step 2: Question Generation (for each topic)
Input: {topic: "diagnosis AI"}
Output: {questions: ["What's the accuracy?", "Which diseases?", "Regulatory status?"]}

Step 3: Research (for each question)
Input: {question: "What's the accuracy?"}
Output: {answer: "...", sources: [...]}

Step 4: Synthesis
Input: [{topic, questions, answers}, ...]
Output: {brief: "Structured markdown report"}
\`\`\`

Four steps, each simple, combined = powerful research agent.`,
        tryThis: {
          instruction: "Build your first prompt chain:",
          prompt: `Let's build a prompt chain together for: "[YOUR TASK]"

Help me design a 3-step chain:

**STEP 1: [Name]**
- System prompt for this step
- Expected input format
- Expected output format
- Example input/output

**STEP 2: [Name]**
- System prompt for this step
- How it uses Step 1's output
- Expected output format
- Example input/output

**STEP 3: [Name]**
- System prompt for this step
- How it uses Step 2's output
- Final output format
- Example input/output

Then show me how to run this chain manually (I'll copy-paste between steps to learn the flow).`
        }
      },
      {
        id: "2-4",
        title: "Handling Branches and Conditions",
        duration: "10 min",
        content: `Real workflows aren't always linear. Sometimes you need **branching logic**—different paths based on conditions.

## Branch Types

### If-Then-Else
\`\`\`
Analyze sentiment → 
  If positive → Path A (amplify)
  If negative → Path B (escalate)
  If neutral → Path C (archive)
\`\`\`

### Loops
\`\`\`
For each item in list:
  Process item
  Add to results
Return all results
\`\`\`

### Parallel with Merge
\`\`\`
Split: Task → [Subtask A, Subtask B, Subtask C]
Process: Run all subtasks
Merge: Combine results into final output
\`\`\`

## Designing Branch Points

A good branch point:
1. Has clear, mutually exclusive conditions
2. Each path is well-defined
3. All paths eventually converge (or terminate)
4. Default/fallback path exists

## Implementing Branches in Agents

In Claude Code, branches are natural:

\`\`\`
"First, analyze if this is a complaint or a question.
If complaint: Express empathy, escalate to human
If question: Answer directly from knowledge base
If unclear: Ask clarifying question"
\`\`\`

Claude understands conditional logic in plain English.`,
        keyInsight: "Every branch needs a default. 'If none of the above' prevents your agent from getting stuck.",
        example: `**Email Triage Agent with Branches**:

\`\`\`
Input: New email

Step 1: Classify
→ Urgent request? → Fast track to Step 2A
→ Meeting request? → Route to Step 2B  
→ Newsletter/promo? → Route to Step 2C
→ Unknown? → Route to Step 2D

Step 2A (Urgent): Flag, notify user, draft response
Step 2B (Meeting): Check calendar, suggest times
Step 2C (Newsletter): Archive, unsubscribe option
Step 2D (Unknown): Summarize, ask user for guidance

Step 3: Execute action, log result
\`\`\``,
        tryThis: {
          instruction: "Add branching to a workflow:",
          prompt: `Help me add branching logic to this workflow: "[YOUR WORKFLOW]"

Identify points where:
1. Different inputs need different handling
2. Quality gates might pass or fail
3. User choices affect the path

For each branch point:
- What condition determines the branch?
- What are all possible paths?
- What's the default if nothing matches?
- Where do paths merge back (if at all)?

Draw the branching workflow showing all paths.

Then write the logic in plain English that Claude can understand.`
        }
      },
      {
        id: "2-5",
        title: "Building Your First Multi-Step Agent",
        duration: "15 min",
        content: `Time to build. We'll create a complete multi-step agent from scratch.

## The Project: Research Brief Generator

**Input**: A topic you want to research
**Output**: A structured brief with key findings

## The Steps

1. **Topic Analysis**: Understand what's being asked
2. **Question Generation**: Create research questions
3. **Research Execution**: Find answers to each question
4. **Synthesis**: Combine into coherent brief
5. **Formatting**: Output in your preferred format

## What Makes This a Good First Project

- Clear input/output
- Multiple distinct steps
- Each step is simple alone
- Combined value is high
- Reusable for many topics

## Success Criteria

Your agent works if:
- [ ] It handles any topic (not hardcoded)
- [ ] Each step produces clear output
- [ ] The final brief is useful
- [ ] You could run it again with different input
- [ ] You understand why each step exists`,
        keyInsight: "Your first multi-step agent teaches you the pattern. Once you build one, you can build hundreds.",
        example: `**The Research Brief Agent in Action**:

Input: "AI in supply chain management"

Step 1 Output:
\`\`\`
Topic: AI applications in supply chain
Scope: Focus on operational improvements
Audience: Business stakeholders
\`\`\`

Step 2 Output:
\`\`\`
Questions:
1. What supply chain processes use AI today?
2. What are typical ROI numbers?
3. What are implementation challenges?
4. Who are the leading vendors?
5. What does a pilot program look like?
\`\`\`

[Steps 3-5 continue...]

Final Output: 2-page structured brief ready for stakeholders.`,
        tryThis: {
          instruction: "Build the Research Brief agent:",
          prompt: `Let's build a Research Brief Generator agent together.

**STEP 1: Topic Analysis**
When I give you a topic, analyze it and output:
- Core subject
- Scope boundaries  
- Target audience
- Key angles to explore

Topic: "[YOUR RESEARCH TOPIC]"

[After I confirm Step 1 works, we'll build Step 2]`
        }
      }
    ]
  },

  // ===== MODULE 3: TOOLS, MEMORY, DECISIONS =====
  {
    moduleId: 3,
    steps: [
      {
        id: "3-1",
        title: "Why Agents Need Tools",
        duration: "10 min",
        content: `A language model alone is like a brain in a jar—smart but disconnected from the world. **Tools** give agents the ability to perceive and act.

## What Tools Enable

Without tools:
- Can only use training data (potentially outdated)
- Can only generate text (no actions)
- Can only work with what's in the prompt

With tools:
- Access current information (web search)
- Interact with systems (APIs)
- Create and modify files
- Execute code and calculations
- Connect to external services

## Tool Categories

### Information Tools
- **Web search**: Find current information
- **Database queries**: Access structured data
- **Document reading**: Process uploaded files

### Action Tools
- **File creation**: Write documents, reports
- **API calls**: Interact with services
- **Code execution**: Run calculations, scripts
- **Email/messaging**: Send communications

### Perception Tools
- **Image analysis**: Understand visual content
- **Data parsing**: Extract from PDFs, spreadsheets
- **Audio transcription**: Convert speech to text

## The Tool Selection Principle

More tools ≠ better agent. Each tool adds:
- Complexity (agent must decide when to use it)
- Failure modes (tool might be unavailable)
- Latency (external calls take time)

**Best practice**: Start with minimal tools, add only when needed.`,
        keyInsight: "Tools are like superpowers—but even Superman doesn't use X-ray vision for everything. Choose tools that match your agent's specific job.",
        example: `**Tool-Enabled vs Tool-Free Agent**:

❌ Without tools (Competitive Analysis):
"Based on my training data, here's what I know about competitors..."
→ Information is 1-2 years old
→ No pricing data, no recent features
→ Limited usefulness

✅ With tools:
1. Web search: Current competitor websites
2. File creation: Structured comparison sheet
3. Data extraction: Pull pricing, features
→ Fresh, accurate, actionable intel`,
        tryThis: {
          instruction: "Explore Claude's tool capabilities:",
          prompt: `I want to understand what tools you have access to.

Please:
1. List all the tools/capabilities you can use
2. For each tool, give me:
   - What it does
   - When to use it
   - An example use case
   - Any limitations

Then recommend which 2-3 tools would be most valuable for building a [YOUR AGENT TYPE] agent.`
        }
      },
      {
        id: "3-2",
        title: "Tool Use Patterns",
        duration: "12 min",
        content: `Using tools effectively requires understanding **when** and **how** to use them. Here are the key patterns:

## Pattern 1: Retrieval-Augmented Generation (RAG)

\`\`\`
Question → Search for context → Generate answer using context
\`\`\`

Use when: You need current or specific information not in training data.

Example: "What were Apple's Q3 2024 earnings?"
1. Search: Find earnings report
2. Generate: Synthesize key numbers into answer

## Pattern 2: Tool Selection

\`\`\`
Analyze request → Choose appropriate tool → Execute → Return result
\`\`\`

Use when: Different requests need different tools.

Example: 
- "Search for X" → Web search tool
- "Calculate Y" → Code execution tool
- "Create file Z" → File creation tool

## Pattern 3: Tool Chaining

\`\`\`
Tool 1 output → Transform → Tool 2 input → Final result
\`\`\`

Use when: Complex tasks requiring multiple tool types.

Example:
1. Web search: Find data
2. Code: Process/analyze data  
3. File creation: Save report

## Pattern 4: Iterative Tool Use

\`\`\`
Initial attempt → Evaluate → Refine with more tool use → Repeat until satisfied
\`\`\`

Use when: First result might not be complete.

Example: Research task
1. Initial search
2. Review: "Missing financial data"
3. Targeted search for financials
4. Complete answer`,
        keyInsight: "The best agents don't just use tools—they reason about WHEN to use them. Sometimes the answer is already known; no tool needed.",
        example: `**Smart Tool Use Decision Tree**:

User question: "What's the capital of France?"
→ Agent thinks: "I know this from training"
→ Answer directly: "Paris"
→ No tool needed ✓

User question: "What's Tesla's stock price?"
→ Agent thinks: "This changes constantly"  
→ Use web search tool
→ Return current price ✓

User question: "Calculate compound interest on $10K at 5% for 10 years"
→ Agent thinks: "This needs precise calculation"
→ Use code execution tool
→ Return exact result ✓`,
        tryThis: {
          instruction: "Practice tool selection:",
          prompt: `I'll give you scenarios. For each, decide:
- Do you need a tool? (Yes/No)
- If yes, which tool and why?
- If no, why not?

Scenarios:
1. "Who wrote Romeo and Juliet?"
2. "What's the current weather in Tokyo?"
3. "Summarize this PDF I'm uploading"
4. "What's 15% of 847?"
5. "Find the latest news about [COMPANY]"
6. "Explain how photosynthesis works"
7. "Create a spreadsheet of this data"
8. "When was the Eiffel Tower built?"

For each, show your reasoning process.`
        }
      },
      {
        id: "3-3",
        title: "Building Agent Memory",
        duration: "12 min",
        content: `**Memory** is what separates a stateless chatbot from an intelligent agent. It enables learning, personalization, and context.

## Types of Memory

### 1. Conversation Memory (Short-term)
- What's been said in this session
- Current task context
- Recent tool outputs

### 2. User Memory (Long-term)
- User preferences
- Past interactions
- Personal context (role, goals)

### 3. Task Memory (Working)
- Current step in workflow
- Intermediate results
- Pending decisions

### 4. Knowledge Memory (Semantic)
- Learned facts
- Document contents
- External data

## Memory Implementation Strategies

### In-Context Memory
Include relevant history in the prompt:
\`\`\`
"Previous context:
- User prefers bullet points
- Working on Q3 report
- Deadline is Friday

Current request: ..."
\`\`\`

### External Storage
Save to files/database for persistence:
\`\`\`
memory.json:
{
  "user_preferences": {...},
  "past_tasks": [...],
  "learned_facts": [...]
}
\`\`\`

### Retrieval-Based Memory
Search relevant memories on demand:
\`\`\`
Query: "What did we decide about pricing?"
→ Search memory → Find relevant past conversation
→ Include in context
\`\`\``,
        keyInsight: "Memory is a design choice. More memory = more personalized but more complex. Start with minimal memory, add based on actual need.",
        example: `**Memory-Enhanced Customer Support Agent**:

Without memory:
User: "What's my order status?"
Agent: "I'd need your order number"
User: "Order #12345"
[Next day]
User: "Any update?"
Agent: "I'd need your order number" ← Frustrating!

With memory:
User: "What's my order status?"
Agent: "For order #12345 (MacBook Pro), it shipped yesterday and arrives Thursday."
[Next day]  
User: "Any update?"
Agent: "Your MacBook Pro is out for delivery today!" ← Seamless!`,
        tryThis: {
          instruction: "Design memory for your agent:",
          prompt: `Help me design the memory system for a [YOUR AGENT TYPE] agent.

Questions to answer:

1. **Conversation Memory**: What from the current session should be remembered?
   - Key decisions made?
   - User requests?
   - Tool outputs?

2. **User Memory**: What user info persists across sessions?
   - Preferences?
   - Past work?
   - Role/context?

3. **Task Memory**: What workflow state needs tracking?
   - Current step?
   - Intermediate results?
   - Pending actions?

For each memory type:
- What to store
- When to update
- How to use in prompts

Design a simple memory structure (JSON format).`
        }
      },
      {
        id: "3-4",
        title: "Decision Logic and Branching",
        duration: "12 min",
        content: `**Decisions** are where agents show intelligence. Instead of blindly following steps, they evaluate and choose paths.

## Decision Types

### Classification Decisions
"What type of input is this?"
- Support ticket → Bug / Feature request / Question
- Email → Urgent / Normal / Low priority
- Document → Contract / Report / Memo

### Threshold Decisions
"Does this meet criteria?"
- Quality score > 80% → Approve
- Sentiment < 0.3 → Escalate
- Length > 1000 words → Summarize first

### Selection Decisions
"Which option is best?"
- Compare alternatives
- Apply criteria
- Choose optimal

### Routing Decisions
"Where should this go?"
- To which team?
- To which workflow?
- To human or continue automated?

## Implementing Good Decisions

### Be Explicit About Criteria
Bad: "Decide if this is important"
Good: "Rate importance 1-5 based on: urgency, revenue impact, customer tier"

### Handle Uncertainty
Bad: Force a decision even when unclear
Good: "If confidence < 70%, flag for human review"

### Provide Reasoning
Bad: Just output the decision
Good: "Decision: X. Reasoning: Because factors A, B, C..."`,
        keyInsight: "Good decision logic is auditable. You should be able to ask 'why did you decide X?' and get a clear answer.",
        example: `**Decision Logic for Content Moderation Agent**:

\`\`\`
Input: User-generated content

Decision 1: Content Type
- Product review → Path A
- Question → Path B
- Complaint → Path C
- Spam/abuse → Path D

Decision 2 (if Path A): Quality Check
- Helpful + Relevant → Approve
- Helpful + Off-topic → Edit suggestion
- Unhelpful → Request revision
- Policy violation → Reject + explain

Decision 3: Confidence Check
- High confidence → Auto-process
- Medium confidence → Queue for spot-check
- Low confidence → Human review required

Output: {action, reasoning, confidence}
\`\`\``,
        tryThis: {
          instruction: "Build decision logic for your agent:",
          prompt: `Help me design decision logic for a [YOUR AGENT TYPE] agent.

**Main decisions it needs to make:**
1. [Decision 1]
2. [Decision 2]
3. [Decision 3]

For each decision, define:

**Criteria**: What factors determine the decision?
**Options**: What are all possible outcomes?
**Thresholds**: What values trigger each outcome?
**Uncertainty handling**: What if it's unclear?
**Audit trail**: How does it explain its reasoning?

Write the decision logic in plain English (as instructions for Claude).

Then show me an example of the agent making each decision with its reasoning.`
        }
      },
      {
        id: "3-5",
        title: "Putting It Together: An Intelligent Agent",
        duration: "15 min",
        content: `Now let's combine tools, memory, and decisions into a complete intelligent agent.

## The Project: Smart Meeting Assistant

This agent will:
1. **Remember** past meetings and preferences (Memory)
2. **Search** for context when needed (Tools)
3. **Decide** what's important to highlight (Decisions)
4. **Create** formatted outputs (Tools)

## Architecture

\`\`\`
Input: Meeting notes or agenda

Step 1: Load Context (Memory)
- Past meeting notes
- Attendee preferences
- Project context

Step 2: Analyze Content (Decisions)
- What type of meeting? (standup/planning/review)
- What's the key topic?
- Who are the stakeholders?

Step 3: Research if Needed (Tools)
- If mentions unknown terms → Search
- If needs data → Query sources
- If references docs → Retrieve

Step 4: Generate Output (Tools + Decisions)
- Create summary
- Extract action items
- Format per preferences

Step 5: Save State (Memory)
- Update meeting history
- Note new preferences
- Store decisions for continuity
\`\`\`

## Why This Architecture Works

- **Memory** makes it personalized over time
- **Tools** keep it connected to reality
- **Decisions** make it smart, not mechanical
- **Structure** makes it reliable`,
        keyInsight: "Intelligence emerges from the combination of capabilities. Tools + Memory + Decisions > any one alone.",
        example: `**Smart Meeting Assistant in Action**:

\`\`\`
User uploads meeting notes from product planning session

Agent:
1. Recalls: "This is the Q3 planning series. Last meeting focused on Feature X."
2. Analyzes: "Today's focus is Feature Y launch timeline"
3. Searches: "Finds recent competitor launch for context"
4. Decides: "Key stakeholder is VP Eng—flag technical risks"
5. Outputs:
   - Executive summary (3 bullets)
   - Action items with owners
   - Risks for VP Eng review
   - Link to competitor context
6. Saves: Updates project memory with today's decisions

Next meeting: Agent already has context ✓
\`\`\``,
        tryThis: {
          instruction: "Build an intelligent agent:",
          prompt: `Let's build a Smart Meeting Assistant together.

**Step 1: Define Memory Structure**

Create a memory.json for the meeting assistant:
- What past information should it remember?
- What user preferences should it track?
- What project context matters?

**Step 2: Define Tools Needed**
- What searches might it need to do?
- What files might it need to create?
- What data might it need to access?

**Step 3: Define Decision Logic**
- How does it categorize meetings?
- How does it prioritize information?
- When does it escalate vs auto-handle?

Design this architecture, then let's test it with sample meeting notes.`
        }
      }
    ]
  },

  // ===== MODULE 4: REAL BUSINESS AGENTS =====
  {
    moduleId: 4,
    steps: [
      {
        id: "4-1",
        title: "Agents for Product Managers",
        duration: "12 min",
        content: `Product managers live in information overload. Agents can handle the cognitive load while you focus on strategy.

## High-Value PM Agent Opportunities

### 1. Competitive Intelligence Agent
**Pain**: Hours spent monitoring competitors
**Agent**: 
- Monitors competitor websites, news, reviews
- Extracts pricing, feature changes, messaging
- Delivers weekly digest with "what changed"

### 2. User Feedback Synthesizer
**Pain**: Scattered feedback across channels
**Agent**:
- Aggregates from NPS, support tickets, reviews, social
- Categorizes by theme, sentiment, urgency
- Surfaces patterns and outliers

### 3. PRD Assistant
**Pain**: Slow PRD creation, missing sections
**Agent**:
- Takes rough notes, structures into PRD format
- Fills standard sections automatically
- Flags gaps ("missing success metrics")

### 4. Sprint Report Generator
**Pain**: Time-consuming weekly updates
**Agent**:
- Pulls from Jira/Linear, git commits, Slack
- Generates progress summary
- Highlights blockers and risks

### 5. Customer Interview Analyzer
**Pain**: Raw transcripts are hard to use
**Agent**:
- Transcribes and cleans
- Extracts key quotes, pain points, desires
- Maps to product areas`,
        keyInsight: "PM agents work best when they handle gathering and organizing—leaving you to do the thinking and deciding.",
        example: `**Competitive Intelligence Agent Design**:

\`\`\`
Inputs:
- List of 5 competitor URLs
- What to track (pricing, features, messaging)
- Delivery preferences (weekly email, Slack)

Workflow:
1. Weekly scan of competitor sites
2. Compare to last week's snapshot
3. Extract what changed
4. Categorize: pricing/feature/positioning
5. Rate significance (minor/moderate/major)
6. Generate report with recommendations

Output: "Competitor X raised prices 10%. Competitor Y launched feature Z. Recommended response: ..."
\`\`\``,
        tryThis: {
          instruction: "Design your PM agent:",
          prompt: `I'm a Product Manager and I want to build an agent for [CHOOSE ONE]:

□ Competitive intelligence
□ User feedback synthesis  
□ PRD generation
□ Sprint reporting
□ Interview analysis
□ Other: [specify]

Help me design this agent:

1. **Problem Definition**
   - What specific task does it automate?
   - How much time do I spend on this weekly?
   - What's the current quality like?

2. **Input/Output**
   - What does the agent receive?
   - What should it produce?
   - What format works best?

3. **Core Logic**
   - What steps does it follow?
   - What decisions does it make?
   - What tools does it need?

4. **Success Metrics**
   - How do I know it's working?
   - What does "good enough" look like?

Create a one-page agent spec I can build from.`
        }
      },
      {
        id: "4-2",
        title: "Agents for Operations",
        duration: "12 min",
        content: `Operations teams run on processes. Agents can execute processes consistently while you manage exceptions.

## High-Value Ops Agent Opportunities

### 1. Vendor Management Agent
**Pain**: Tracking contracts, renewals, performance
**Agent**:
- Monitors contract deadlines
- Compares vendor proposals
- Generates renewal recommendations

### 2. Process Documentation Agent
**Pain**: SOPs are always outdated
**Agent**:
- Watches process changes
- Updates documentation automatically
- Flags discrepancies between doc and reality

### 3. Report Compilation Agent
**Pain**: Pulling data from multiple systems
**Agent**:
- Connects to data sources
- Aggregates into standard format
- Highlights anomalies and trends

### 4. Meeting Ops Agent
**Pain**: Meeting prep and follow-up
**Agent**:
- Creates agendas from goals
- Takes notes, extracts actions
- Tracks action item completion

### 5. Onboarding Agent
**Pain**: Repetitive new hire tasks
**Agent**:
- Sends onboarding sequences
- Answers common questions
- Tracks completion progress`,
        keyInsight: "Ops agents excel at consistency. If you want something done the same way every time, that's an agent opportunity.",
        example: `**Report Compilation Agent Design**:

\`\`\`
Inputs:
- Data sources (spreadsheets, dashboards, databases)
- Report template
- Delivery schedule

Workflow:
1. Pull data from each source
2. Validate (flag missing/anomalous data)
3. Transform to standard format
4. Calculate key metrics
5. Compare to previous periods
6. Generate narrative insights
7. Format per template
8. Deliver (email, Slack, drive)

Output: "Weekly Ops Report: Revenue up 5%, Support tickets down 12%, Inventory alert for SKU #1234"
\`\`\``,
        tryThis: {
          instruction: "Design your Ops agent:",
          prompt: `I'm in Operations and I want to build an agent for [CHOOSE ONE]:

□ Vendor management
□ Process documentation
□ Report compilation
□ Meeting operations
□ Employee onboarding
□ Other: [specify]

For my chosen agent:

1. **Current Process**
   - Walk through how I do this manually today
   - Where are the bottlenecks?
   - What are the error-prone steps?

2. **Automation Opportunity**
   - Which steps can be fully automated?
   - Which need human oversight?
   - What's the realistic v1 scope?

3. **Data and Systems**
   - What systems does it need to connect to?
   - What data formats are involved?
   - Any security/access considerations?

4. **Rollout Plan**
   - How do I test this safely?
   - Who else needs to be involved?
   - What's the success criteria?

Create a detailed agent spec.`
        }
      },
      {
        id: "4-3",
        title: "Agents for Content & Research",
        duration: "12 min",
        content: `Content and research work is high-leverage for agents—they can handle volume while you ensure quality.

## High-Value Content Agent Opportunities

### 1. Content Repurposing Agent
**Pain**: One piece of content, many formats needed
**Agent**:
- Takes blog post, webinar, podcast
- Creates LinkedIn posts, Twitter threads, newsletters
- Adapts tone for each platform

### 2. Research Brief Agent
**Pain**: Starting from scratch each time
**Agent**:
- Takes topic, generates research questions
- Searches and synthesizes findings
- Outputs structured brief

### 3. SEO Content Analyzer
**Pain**: Manual keyword and competitor analysis
**Agent**:
- Analyzes top-ranking content
- Identifies gaps and opportunities
- Suggests outline and keywords

### 4. Editing Assistant Agent
**Pain**: Inconsistent quality and style
**Agent**:
- Reviews against style guide
- Suggests improvements
- Flags issues before publishing

### 5. Social Monitoring Agent
**Pain**: Missing relevant conversations
**Agent**:
- Monitors brand mentions, industry topics
- Summarizes sentiment and themes
- Flags engagement opportunities`,
        keyInsight: "Content agents multiply your reach. One human creator + agent = output of a small team.",
        example: `**Content Repurposing Agent Design**:

\`\`\`
Input: Blog post (2000 words)

Workflow:
1. Extract key messages (3-5 points)
2. Identify best quotes/stats
3. Generate variants:
   - LinkedIn: Professional, insight-led
   - Twitter: Punchy, thread format
   - Newsletter: Personal, story angle
   - Instagram: Visual summary points
4. Optimize for platform norms
5. Add CTAs per channel
6. Schedule suggestions

Output: 
- LinkedIn post (ready to publish)
- Twitter thread (10 tweets)
- Newsletter section (300 words)
- Instagram carousel outline (8 slides)
\`\`\``,
        tryThis: {
          instruction: "Design your Content/Research agent:",
          prompt: `I work in Content/Research and want to build an agent for [CHOOSE ONE]:

□ Content repurposing (one piece → many formats)
□ Research briefs (topic → structured findings)
□ SEO analysis (keyword/competitor research)
□ Editing assistance (quality and style checking)
□ Social monitoring (brand and topic tracking)
□ Other: [specify]

Design the agent:

1. **Content Workflow**
   - What's my typical input?
   - What outputs do I need?
   - What's my quality bar?

2. **Platform/Format Specifics**
   - What platforms/formats matter?
   - What are the constraints for each?
   - What tone/style rules apply?

3. **Integration Points**
   - What tools do I use today?
   - Where does output need to go?
   - How do I review/approve?

4. **Efficiency Gains**
   - Current time per piece?
   - Target time with agent?
   - Quality expectations?

Build me a complete agent spec.`
        }
      },
      {
        id: "4-4",
        title: "Choosing Your Business Agent",
        duration: "10 min",
        content: `It's decision time. You need to pick ONE agent to build in this course.

## The Selection Matrix

Rate each candidate agent on:

| Criteria | Weight | Your Score (1-5) |
|----------|--------|------------------|
| Pain level (how much you hate doing it) | 25% | ? |
| Frequency (how often you do it) | 25% | ? |
| Clarity (how well you understand it) | 20% | ? |
| Scope (can you build v1 in 2-3 hours?) | 20% | ? |
| Risk (what if it fails?) | 10% | ? |

## The Right Choice Feels Like

- ✅ "I would use this tomorrow"
- ✅ "I know exactly what good looks like"
- ✅ "I can test it with real data"
- ✅ "If it saves 30 min/week, that's worth it"

## The Wrong Choice Feels Like

- ❌ "This would be cool to have"
- ❌ "Maybe someday I'll need this"
- ❌ "I'm not sure how I'd test it"
- ❌ "It needs to be perfect to be useful"

## Commitment

Once you choose, commit. No switching mid-course. A finished simple agent beats an unfinished ambitious one.`,
        keyInsight: "The best agent to build is the one you'll actually use. Practicality beats ambition for your first real agent.",
        example: `**Good vs Bad Selection**:

❌ Bad choice:
"I'll build an agent that completely transforms how we do customer research, integrating with our CRM, survey tools, and social listening platforms to create a 360-degree customer view with predictive insights."

Why bad: Too ambitious, unclear success, hard to test

✅ Good choice:
"I'll build an agent that takes my weekly meeting notes and outputs action items with owners and due dates in a consistent format."

Why good: Clear scope, immediate use, easy to test`,
        tryThis: {
          instruction: "Make your selection:",
          prompt: `Help me choose my business agent to build.

**My role**: [Your title]

**Candidate agents I'm considering**:
1. [Agent idea 1]
2. [Agent idea 2]
3. [Agent idea 3]

For each, help me score:
- Pain level (1-5): How much do I dislike doing this?
- Frequency (1-5): How often do I do it?
- Clarity (1-5): How well do I understand it?
- Scope (1-5): Can I build v1 in 2-3 hours?
- Risk (1-5): How bad if it fails?

Calculate weighted scores and recommend my choice.

Then help me write a **one-paragraph commitment statement**:
"I am building a [AGENT NAME] that [DOES WHAT] because [VALUE]. I will test it with [REAL DATA] and measure success by [METRIC]."`
        }
      },
      {
        id: "4-5",
        title: "Specifying Your Agent",
        duration: "15 min",
        content: `Before building, you need a clear spec. This document will guide your implementation.

## The Agent Spec Template

### 1. Overview
- **Name**: What do you call it?
- **Purpose**: One sentence on what it does
- **Value**: Time/quality improvement expected

### 2. Inputs
- What triggers the agent?
- What data does it need?
- What format is the input?

### 3. Processing
- What steps does it follow?
- What decisions does it make?
- What tools does it use?

### 4. Outputs
- What does it produce?
- What format?
- Where does output go?

### 5. Quality Criteria
- What makes output "good enough"?
- What errors are unacceptable?
- How do you validate?

### 6. Scope Boundaries
- What it DOES (v1)
- What it DOESN'T (future)
- What requires human review

Writing this spec forces clarity. Ambiguity here = problems in implementation.`,
        keyInsight: "Time spent on specification saves 3x time in implementation. Get clear BEFORE you build.",
        example: `**Example Agent Spec**:

**Weekly Status Report Agent**

**Overview**
- Name: Status Report Generator
- Purpose: Creates weekly status updates from project data
- Value: 45 min/week saved, consistent quality

**Inputs**
- Trigger: Friday 3pm or manual
- Data: Jira tickets, Slack highlights, my notes
- Format: Text + links

**Processing**
1. Fetch completed tickets from Jira
2. Summarize Slack highlights channel
3. Incorporate my manual notes
4. Categorize: accomplished, in-progress, blocked
5. Draft executive summary
6. Format per template

**Outputs**
- Format: Markdown
- Destination: Email draft + Slack message
- Sections: Summary, Accomplishments, In Progress, Blockers, Next Week

**Quality Criteria**
- All significant work captured
- No confidential info exposed
- Tone matches my voice
- Length: 200-400 words

**Scope**
- v1: Core status report
- Future: Include metrics, auto-send
- Human review: Always before sending`,
        tryThis: {
          instruction: "Write your agent spec:",
          prompt: `Write a complete spec for my chosen agent: [AGENT NAME]

Use this template:

**AGENT SPEC: [NAME]**

**1. Overview**
- Name:
- Purpose (1 sentence):
- Value proposition:

**2. Inputs**
- Trigger (what starts it):
- Required data:
- Input format:

**3. Processing**
- Step 1:
- Step 2:
- Step 3:
- [Add more as needed]
- Decisions made:
- Tools needed:

**4. Outputs**
- What it produces:
- Output format:
- Destination:

**5. Quality Criteria**
- "Good enough" means:
- Unacceptable errors:
- Validation method:

**6. Scope Boundaries**
- v1 includes:
- v1 excludes:
- Human review required for:

Make this spec detailed enough that I could hand it to someone else to build.`
        }
      }
    ]
  },

  // ===== MODULE 5: AUTOMATION WITHOUT FEAR =====
  {
    moduleId: 5,
    steps: [
      {
        id: "5-1",
        title: "Why Reliability Matters",
        duration: "10 min",
        content: `An agent that works 90% of the time is not 90% useful. If it fails unpredictably, you can't trust it—and you'll stop using it.

## The Trust Equation

**Trust = Reliability × Predictability**

- Reliable: It produces good output consistently
- Predictable: When it fails, you know why and how

## The 99% Problem

Imagine an agent that fails 1% of the time:
- Run it 100 times → 1 failure (acceptable?)
- Run it daily for a year → 3-4 failures (frustrating)
- Run it hourly → Multiple failures per week (unusable)

Frequency amplifies failure rates.

## What Failure Looks Like

### Silent Failures (Worst)
- Agent produces output
- Output looks normal
- But it's wrong
- You don't notice until damage is done

### Loud Failures (Better)
- Agent fails visibly
- Clear error message
- No false confidence
- You can investigate

### Graceful Failures (Best)
- Agent recognizes problem
- Falls back to safe behavior
- Notifies you
- Doesn't make things worse

**Design for loud or graceful failure, never silent.**`,
        keyInsight: "The goal isn't 'never fail'—it's 'fail safely and obviously.' An agent you can't trust is worse than no agent.",
        example: `**Silent vs Graceful Failure**:

❌ Silent failure:
Agent: "Here's the customer report."
[Report is missing 30% of customers due to API timeout]
[You send it to the CEO]
[Embarrassment ensues]

✅ Graceful failure:
Agent: "⚠️ Warning: Customer data incomplete (7 of 10 regions loaded). API timeout for regions X, Y, Z. Partial report ready, or wait for retry?"
[You wait for complete data]
[Send accurate report]`,
        tryThis: {
          instruction: "Identify failure modes:",
          prompt: `For my agent [AGENT NAME], help me identify all the ways it could fail.

**Categories to consider**:

1. **Input failures**
   - What if input is missing?
   - What if input is malformed?
   - What if input is too large/too small?

2. **Processing failures**
   - What if a step produces bad output?
   - What if tools are unavailable?
   - What if it takes too long?

3. **Output failures**
   - What if output is wrong?
   - What if output is incomplete?
   - What if output format breaks?

4. **Context failures**
   - What if assumptions are wrong?
   - What edge cases exist?
   - What if it's used in unexpected ways?

For each failure mode:
- How likely is it?
- How bad if it happens?
- Silent, loud, or graceful currently?

Prioritize the top 5 I should handle in v1.`
        }
      },
      {
        id: "5-2",
        title: "Error Handling Patterns",
        duration: "12 min",
        content: `Good error handling turns unreliable agents into trustworthy ones. Here are the key patterns:

## Pattern 1: Validation Gates

Check input before processing:
\`\`\`
If input missing required fields → Reject with clear error
If input format wrong → Attempt to fix, or reject
If input outside bounds → Warn and ask for confirmation
\`\`\`

## Pattern 2: Fallback Chains

Have backup options:
\`\`\`
Try primary method
  If fails → Try backup method
    If fails → Try minimal method
      If fails → Return safe default + alert
\`\`\`

## Pattern 3: Timeouts and Retries

Don't wait forever:
\`\`\`
Set maximum time for each step
If timeout → Retry with backoff (wait longer each time)
After N retries → Fail gracefully
\`\`\`

## Pattern 4: Quality Checks

Validate output before delivering:
\`\`\`
Generate output
Check: Is output complete?
Check: Does output make sense?
Check: Does output match expected format?
If any fail → Flag for review, don't auto-deliver
\`\`\`

## Pattern 5: Safe Defaults

When uncertain, be conservative:
\`\`\`
If confidence low → Ask for human input
If high stakes → Require confirmation
If ambiguous → Choose the safer option
\`\`\``,
        keyInsight: "Error handling is not about preventing errors—it's about ensuring errors don't cause harm.",
        example: `**Error Handling in Practice**:

\`\`\`
Customer Email Agent with Error Handling:

1. Receive email
   VALIDATE: Is this a customer email? (not spam, not internal)
   → If uncertain: Queue for human review

2. Classify intent
   VALIDATE: Confidence > 70%?
   → If no: Add "needs triage" tag, route to human

3. Generate response
   VALIDATE: Response addresses the question?
   VALIDATE: Response follows policy?
   VALIDATE: No hallucinated info?
   → If any fail: Flag for human review

4. Check before send
   VALIDATE: Customer name correct?
   VALIDATE: No sensitive data exposed?
   → If uncertain: Require human approval

5. Timeout handling
   Any step > 30 sec → Cancel, log, alert
   Retry failed steps max 2x
\`\`\``,
        tryThis: {
          instruction: "Add error handling to your agent:",
          prompt: `For my agent [AGENT NAME], help me add error handling.

**For each step in my agent's workflow**:

Step: [Step name]
- What could go wrong?
- Validation check to add:
- Fallback if it fails:
- Timeout setting:
- Quality check for output:

**Overall error handling**:
- Default behavior when uncertain:
- When to alert me:
- When to require human approval:
- How to log errors for debugging:

Write out the error handling logic in plain English that I can include in my agent's instructions.`
        }
      },
      {
        id: "5-3",
        title: "Human-in-the-Loop Design",
        duration: "12 min",
        content: `The best agents know when to ask for help. **Human-in-the-loop** means strategic human involvement, not constant babysitting.

## When to Involve Humans

### High Stakes Decisions
- Financial impact > $X
- Customer-facing output
- Irreversible actions
- Legal/compliance implications

### Low Confidence Situations
- Classification unclear
- Multiple valid interpretations
- Edge cases
- New/unusual inputs

### Audit Requirements
- Random sampling for quality
- Specific categories always reviewed
- Learning period for new agents

## HITL Patterns

### Pattern 1: Pre-Approval
\`\`\`
Agent drafts → Human approves → Agent sends
\`\`\`
Best for: High-stakes outputs (customer emails, reports)

### Pattern 2: Exception Routing
\`\`\`
Agent handles normal cases → Exceptions go to human
\`\`\`
Best for: High-volume, mostly-routine work

### Pattern 3: Spot Checking
\`\`\`
Agent processes all → Random sample reviewed by human
\`\`\`
Best for: Calibration and quality assurance

### Pattern 4: Escalation
\`\`\`
Agent handles L1 → Escalates L2+ to human
\`\`\`
Best for: Tiered support/service

## The Goal Over Time

Start: Lots of human involvement (build trust)
Middle: Human on exceptions only
Mature: Human on audits and edge cases

**You're training yourself to trust the agent, not just training the agent.**`,
        keyInsight: "HITL isn't about the agent being incapable. It's about appropriate oversight for the stakes involved.",
        example: `**HITL Design for Hiring Agent**:

\`\`\`
Agent Scope: Resume screening

Step 1: Parse resume
→ Fully automated (low stakes)

Step 2: Extract qualifications
→ Automated with logging (audit trail)

Step 3: Match to requirements
→ Agent scores, human sees all scores
→ Never auto-reject (bias risk)

Step 4: Recommend interview/pass
→ ALWAYS requires human approval
→ Agent provides reasoning, human decides

Step 5: Schedule interview
→ Automated after human approval

Human Involvement:
- 100% of advancement decisions
- 10% random sample of rejections
- All edge cases flagged
\`\`\``,
        tryThis: {
          instruction: "Design HITL for your agent:",
          prompt: `For my agent [AGENT NAME], help me design human-in-the-loop processes.

**For each step in my workflow**:

Step: [Name]
- Stakes: High/Medium/Low
- Confidence expected: High/Variable/Low
- Human involvement: None/Exception/Approval/Always

**Trigger conditions for human involvement**:
1. Always involve human when: [conditions]
2. Flag for review when: [conditions]
3. Escalate to human when: [conditions]

**Human review interface**:
- What does the human see?
- What actions can they take?
- How does feedback loop to improve agent?

**Graduation plan**:
- Current: [level of human involvement]
- Target in 30 days: [level]
- Target in 90 days: [level]
- Metrics that unlock less involvement:

Write this as a HITL policy document.`
        }
      },
      {
        id: "5-4",
        title: "Monitoring and Alerting",
        duration: "10 min",
        content: `You can't improve what you can't see. **Monitoring** tells you how your agent is doing. **Alerting** tells you when something needs attention.

## What to Monitor

### Health Metrics
- Is it running? (uptime)
- How fast? (latency)
- How often? (invocation count)

### Quality Metrics
- Success rate
- Error rate by type
- Human override rate
- Output quality scores

### Business Metrics
- Time saved
- Tasks completed
- User satisfaction
- Cost per task

## Alerting Strategy

### Immediate Alerts (Page me)
- Complete failure
- Security issues
- Data loss risk

### Soon Alerts (Slack/Email)
- Elevated error rates
- Quality degradation
- Unusual patterns

### Digest Alerts (Daily/Weekly)
- Performance summary
- Trends to watch
- Improvement opportunities

## The Alert Fatigue Problem

Too many alerts = ignored alerts

Solutions:
- Alert on anomalies, not absolute values
- Group related alerts
- Set smart thresholds (not too sensitive)
- Review and tune regularly`,
        keyInsight: "Good monitoring makes agents trustworthy. You shouldn't wonder if it's working—you should know.",
        example: `**Monitoring Dashboard for Report Agent**:

\`\`\`
HEALTH
├─ Status: ✅ Running
├─ Last run: 2 hours ago
├─ Next scheduled: Friday 3pm
└─ Avg duration: 45 seconds

QUALITY (Last 30 days)
├─ Success rate: 97%
├─ Errors: 3
│   └─ 2x API timeout, 1x malformed input
├─ Human overrides: 5%
└─ Satisfaction: 4.2/5

ALERTS
├─ 🔴 Critical: None
├─ 🟡 Warning: API timeout rate up 20%
└─ 🔵 Info: New edge case logged

BUSINESS
├─ Time saved: 12 hrs/month
├─ Reports generated: 48
└─ Cost: $4.20/month (API calls)
\`\`\``,
        tryThis: {
          instruction: "Design monitoring for your agent:",
          prompt: `For my agent [AGENT NAME], help me design monitoring and alerting.

**Health Monitoring**:
- How do I know it's running?
- What latency is acceptable?
- What's the expected frequency?

**Quality Monitoring**:
- What's a "successful" run?
- What errors should I track?
- How do I measure output quality?

**Business Monitoring**:
- What's the value metric?
- How do I calculate ROI?
- What would make this a failure?

**Alert Configuration**:

CRITICAL (wake me up):
- [condition]

WARNING (check soon):
- [condition]

INFO (daily digest):
- [condition]

Design a simple monitoring approach I can implement with basic tools (logs, simple dashboard).`
        }
      },
      {
        id: "5-5",
        title: "Making Your Agent Production-Ready",
        duration: "15 min",
        content: `Let's apply everything to harden your agent for real use.

## The Production Readiness Checklist

### ✅ Reliability
- [ ] All inputs validated
- [ ] Errors handled gracefully
- [ ] Timeouts set appropriately
- [ ] Fallbacks defined
- [ ] Quality checks in place

### ✅ Observability
- [ ] Logging implemented
- [ ] Key metrics tracked
- [ ] Alerts configured
- [ ] Dashboard available

### ✅ Human Oversight
- [ ] HITL triggers defined
- [ ] Review interface ready
- [ ] Escalation path clear
- [ ] Feedback mechanism exists

### ✅ Documentation
- [ ] How it works explained
- [ ] How to use it documented
- [ ] How to troubleshoot covered
- [ ] Owner identified

### ✅ Testing
- [ ] Happy path tested
- [ ] Edge cases tested
- [ ] Error cases tested
- [ ] Load/volume tested

## The Soft Launch

Don't go from 0 to 100:

Week 1: You only, small volume
Week 2: Shadow mode (runs, but you verify all outputs)
Week 3: Limited deployment (subset of tasks)
Week 4: Full deployment with monitoring
Ongoing: Review, improve, expand`,
        keyInsight: "Production-ready isn't about perfection—it's about predictability. You know how it behaves, including when it fails.",
        example: `**Production Readiness Assessment**:

\`\`\`
Agent: Weekly Status Report Generator

RELIABILITY: 85%
✅ Input validation
✅ API error handling
⚠️ Timeout handling (needs work)
✅ Quality checks
❌ Fallback for partial data (missing)

OBSERVABILITY: 70%
✅ Basic logging
⚠️ Metrics (manual tracking only)
❌ Alerting (not set up)
❌ Dashboard (not built)

HUMAN OVERSIGHT: 90%
✅ Pre-send approval
✅ Easy edit interface
✅ Feedback collection
⚠️ Escalation (informal)

DOCUMENTATION: 60%
✅ How it works
⚠️ How to use (incomplete)
❌ Troubleshooting guide
⚠️ Owner (assumed, not explicit)

VERDICT: Ready for limited deployment
ACTION: Fix timeout handling, add alerting before full deployment
\`\`\``,
        tryThis: {
          instruction: "Assess and improve your agent:",
          prompt: `Help me make my agent [AGENT NAME] production-ready.

**Current state assessment**:

For each category, rate 1-5 and identify gaps:

RELIABILITY
- Input validation: ?
- Error handling: ?
- Timeouts: ?
- Fallbacks: ?
- Quality checks: ?

OBSERVABILITY  
- Logging: ?
- Metrics: ?
- Alerting: ?
- Dashboard: ?

HUMAN OVERSIGHT
- HITL triggers: ?
- Review interface: ?
- Escalation: ?
- Feedback: ?

DOCUMENTATION
- How it works: ?
- How to use: ?
- Troubleshooting: ?
- Ownership: ?

**Gap analysis**: What's missing for production?

**Priority fixes**: What do I address first?

**Soft launch plan**: How do I roll this out safely?

Create my production readiness roadmap.`
        }
      }
    ]
  },

  // ===== MODULE 6: SHIP YOUR FIRST POWERFUL AGENT =====
  {
    moduleId: 6,
    steps: [
      {
        id: "6-1",
        title: "The Capstone Challenge",
        duration: "10 min",
        content: `This is it. Everything you've learned—agents, workflows, tools, memory, decisions, reliability—comes together now.

## Your Mission

Build and ship a **complete, production-grade AI agent** that:
- Solves a real problem in your work
- Runs end-to-end without manual intervention
- Handles edge cases gracefully
- You would actually use starting tomorrow

## What "Done" Looks Like

### Not Done
- "I have an idea for an agent"
- "I started building but..."
- "It works sometimes"
- "I need to add more features"

### Done
- Agent runs on real inputs
- Outputs are usable quality
- Errors are handled
- You've used it for real work
- You can show it to someone else

## The 80/20 Rule

Your agent doesn't need to be perfect. It needs to:
- Handle the 80% common case well
- Recognize the 20% edge cases
- Fail gracefully when needed

Perfect is the enemy of shipped.`,
        keyInsight: "Shipped beats perfect. A simple agent you use daily beats a sophisticated agent you never finished.",
        example: `**Capstone Examples**:

**Simple but Complete**: Meeting Notes Agent
- Input: Raw meeting transcript
- Process: Extract attendees, decisions, action items
- Output: Formatted summary with action items
- Reliability: Falls back to basic summary if parsing fails
- Status: Used for every meeting ✓

**Ambitious but Shipped**: Competitive Monitor Agent  
- Input: 5 competitor URLs
- Process: Weekly scan, compare to last week
- Output: Change report with significance ratings
- Reliability: Alerts if any URL fails, continues with others
- Status: Running in production, delivering weekly ✓`,
        tryThis: {
          instruction: "Commit to your capstone:",
          prompt: `This is my capstone commitment.

**The Agent**: [Name]

**The Problem It Solves**: 
[One paragraph on the pain point]

**Success Criteria**:
- [ ] Runs on real inputs from my work
- [ ] Produces output I actually use
- [ ] Handles the common edge cases
- [ ] Has basic error handling
- [ ] I've used it at least 3 times for real

**What I'm NOT Building** (scope limits):
- Not doing: [feature for v2]
- Not doing: [another feature for v2]
- Not handling: [edge case to defer]

**Timeline**:
- Build: [X hours]
- Test: [X hours]  
- Deploy: [X hours]

Confirm this scope is achievable and help me commit.`
        }
      },
      {
        id: "6-2",
        title: "Building Your Agent",
        duration: "30 min",
        content: `Time to build. We'll go step by step, using everything you've learned.

## The Build Process

### Step 1: Set Up the Foundation
- Create the agent with Claude Code
- Define its core identity and purpose
- Establish the basic workflow

### Step 2: Implement Each Stage
- Input handling and validation
- Core processing logic
- Output generation and formatting

### Step 3: Add Intelligence
- Decision points
- Memory if needed
- Tool usage

### Step 4: Add Reliability
- Error handling for each failure mode
- Quality checks
- Human checkpoints if needed

### Step 5: Test Thoroughly
- Happy path with real data
- Edge cases you identified
- Error conditions

## Building Tips

**Start with the simplest version**: Get the basic flow working before adding complexity.

**Test after each change**: Don't build for an hour then test—test continuously.

**Save working versions**: Before adding a feature, save a working checkpoint.

**Talk through problems**: If stuck, explain the problem to Claude—often the explanation reveals the solution.`,
        keyInsight: "Build iteratively. Each step should produce a working (even if limited) agent. Never be more than 15 minutes from something that runs.",
        tryThis: {
          instruction: "Build your agent step by step:",
          prompt: `Let's build my capstone agent: [AGENT NAME]

**Spec reminder**:
- Purpose: [What it does]
- Input: [What it receives]
- Output: [What it produces]
- Key steps: [Main workflow]

Let's start with Step 1: Foundation

Help me create the basic agent that:
1. Accepts the input
2. Runs through the core workflow (basic version)
3. Produces output (basic version)

Don't add error handling yet—just get the happy path working.

[After this works, we'll add steps 2-5 incrementally]`
        }
      },
      {
        id: "6-3",
        title: "Testing Your Agent",
        duration: "20 min",
        content: `Testing isn't just about finding bugs—it's about building confidence that your agent works.

## Test Categories

### 1. Happy Path Tests
Normal inputs, expected behavior
- Does it produce the right output?
- Is the format correct?
- Is the quality acceptable?

### 2. Edge Case Tests
Unusual but valid inputs
- Very short/long inputs
- Missing optional data
- Unusual characters or formats

### 3. Error Case Tests
Things that should fail
- Invalid inputs
- Missing required data
- Simulated tool failures

### 4. Integration Tests
Real-world conditions
- Actual data from your work
- End-to-end flow
- Under realistic timing

## Test Documentation

For each test, record:
- Input: What you gave it
- Expected: What it should do
- Actual: What it did
- Status: Pass/Fail/Issue

## The "Use It For Real" Test

The ultimate test: Use your agent for actual work. Did it help? Would you use it again?`,
        keyInsight: "An untested agent is a liability. A tested agent is an asset. Know what your agent does before trusting it.",
        example: `**Test Suite for Status Report Agent**:

\`\`\`
HAPPY PATH
Test 1: Normal weekly input
Input: Standard Jira export + Slack highlights
Expected: Formatted report with all sections
Actual: ✅ Passed

Test 2: Light week (few updates)
Input: Only 3 Jira tickets, minimal Slack
Expected: Shorter report, no filler
Actual: ✅ Passed

EDGE CASES
Test 3: Very long update
Input: 50 tickets, 100 Slack messages
Expected: Summarized, not overwhelmed
Actual: ⚠️ Partial pass (needs summary for large volumes)

Test 4: Special characters in ticket titles
Input: Tickets with emojis, quotes, etc.
Expected: Handle gracefully
Actual: ✅ Passed

ERROR CASES
Test 5: Jira API down
Input: Valid request, API unavailable
Expected: Clear error, partial report option
Actual: ✅ Passed

INTEGRATION
Test 6: Real Friday report
Input: Actual week's data
Expected: Usable for team update
Actual: ✅ Used in team meeting!
\`\`\``,
        tryThis: {
          instruction: "Test your agent:",
          prompt: `Help me test my agent [AGENT NAME].

**Create my test suite**:

HAPPY PATH TESTS:
1. Test: [Normal case]
   - Input:
   - Expected output:
   
2. Test: [Variant of normal]
   - Input:
   - Expected output:

EDGE CASE TESTS:
3. Test: [Unusual but valid]
   - Input:
   - Expected output:

4. Test: [Boundary condition]
   - Input:
   - Expected output:

ERROR CASE TESTS:
5. Test: [Invalid input]
   - Input:
   - Expected behavior:

6. Test: [Simulated failure]
   - Condition:
   - Expected behavior:

INTEGRATION TEST:
7. Test: [Real work scenario]
   - Actual data from:
   - Success criteria:

Now let's run each test and record results.`
        }
      },
      {
        id: "6-4",
        title: "Documenting Your Agent",
        duration: "15 min",
        content: `Documentation turns your agent from a personal tool into a shareable asset.

## What to Document

### For Users (How to Use It)
- What does this agent do?
- How do I run it?
- What input does it need?
- What output will I get?
- What if something goes wrong?

### For Maintainers (How It Works)
- Architecture overview
- Key decisions and why
- Known limitations
- How to modify/extend

### For Auditors (Why It's Trustworthy)
- What data does it access?
- What decisions does it make?
- What safeguards exist?
- How is it monitored?

## Documentation Template

\`\`\`markdown
# [Agent Name]

## Overview
One-paragraph description

## Quick Start
1. [Step to run]
2. [Step to run]
3. [Step to run]

## Input
- Required: [what]
- Optional: [what]
- Format: [format]

## Output
- Format: [format]
- Includes: [what]
- Delivered: [how]

## How It Works
[Workflow diagram or description]

## Limitations
- Does not: [limitation]
- Requires: [dependency]

## Troubleshooting
- If [problem]: [solution]
- If [problem]: [solution]

## Contact
Owner: [you]
\`\`\``,
        keyInsight: "If you can't document it, you don't understand it. Documentation forces clarity—and enables others to use and improve your agent.",
        tryThis: {
          instruction: "Document your agent:",
          prompt: `Help me create documentation for [AGENT NAME].

Create a complete README following this structure:

# [Agent Name]

## Overview
[Write a clear one-paragraph description]

## Quick Start
[3-5 steps to get started]

## Input Requirements
[What the agent needs]

## Output Format
[What the agent produces]

## How It Works
[Workflow description]

## Examples
[Show input/output example]

## Limitations
[What it doesn't do]

## Troubleshooting
[Common issues and fixes]

## Future Improvements
[What v2 might include]

---

Make this documentation clear enough that someone else could use my agent without asking me questions.`
        }
      },
      {
        id: "6-5",
        title: "Ship It",
        duration: "15 min",
        content: `You've built it. You've tested it. You've documented it. Now ship it.

## What "Shipping" Means

Shipping isn't just having code that works. It's:
- ✅ Using it for real work
- ✅ Committing to keep using it
- ✅ Telling someone about it
- ✅ Being proud of what you made

## The Launch Checklist

### Personal Launch
- [ ] Run on real task
- [ ] Save time on real work
- [ ] Note what worked and what didn't

### Social Launch
- [ ] Tell one colleague
- [ ] Post on LinkedIn/Twitter
- [ ] Add to your portfolio

### Continuous Launch
- [ ] Use it regularly
- [ ] Collect feedback
- [ ] Plan improvements

## The Celebration

You did it. You:
- Understood what AI agents are
- Learned to build workflows
- Added tools, memory, and decisions
- Chose a real business problem
- Made it production-ready
- Built, tested, and documented
- **Shipped a real, powerful AI agent**

You're no longer "interested in AI." You're someone who **builds AI agents**.`,
        keyInsight: "The difference between dreamers and builders is shipping. You just became a builder.",
        example: `**Share Your Win**:

LinkedIn post template:

---
🚀 I just shipped my first AI agent!

Over the past [X weeks/hours], I built [AGENT NAME] - an AI agent that [WHAT IT DOES].

Why I built it:
[THE PROBLEM]

What it does:
[BRIEF DESCRIPTION]

Results so far:
[BENEFIT - time saved, quality improved, etc.]

The coolest part? I'm not an engineer. I built this using Claude Code without writing traditional code.

If you're a PM/operator/[ROLE] curious about building AI agents, happy to share what I learned.

#AI #ProductManagement #BuildInPublic
---`,
        tryThis: {
          instruction: "Ship your agent:",
          prompt: `Help me ship my agent [AGENT NAME]!

**Personal Launch**:
1. What real task will I use it for today?
2. What's my commitment for using it this week?

**Social Launch**:
Help me write a short LinkedIn/Twitter post announcing my agent:
- What I built
- Why it matters
- What I learned
- Invitation for others

**Continuous Launch**:
- How will I collect feedback?
- What metrics will I track?
- What's on the v2 roadmap?

**Celebration**:
- What am I most proud of?
- What was the hardest part?
- What would I tell someone starting this journey?

Let's finalize my launch plan and celebrate! 🎉`
        }
      }
    ]
  },

  // ===== MODULE 7: FINAL CHALLENGE - LINKEDIN CONTENT AGENT =====
  {
    moduleId: 7,
    steps: [
      {
        id: "7-1",
        title: "The Challenge Brief",
        duration: "10 min",
        content: `Welcome to your **Final Challenge**. This is where you prove you can build production-grade AI agents.

## Your Mission

Build a **LinkedIn Content Agent** that can:
1. Analyze any creator's LinkedIn posting style
2. Extract their unique "style fingerprint"
3. Generate new posts that authentically sound like them

## Why This Challenge?

This agent tests everything you've learned:
- **Workflow decomposition** (Module 2)
- **Tool usage** for analysis (Module 3)
- **Memory systems** for style patterns (Module 3)
- **Decision logic** for quality (Module 4)
- **Production reliability** (Module 5)
- **Shipping mindset** (Module 6)

## The "Fooled You" Test

Success means: Someone who follows the creator can't tell if they wrote the post or your agent did.

## Rules of Engagement

1. **No hand-holding** — Apply what you've learned
2. **Hints available** — Use them if stuck (but try first!)
3. **Solution revealed** — Only after you submit your attempt
4. **Real output required** — Submit your actual agent work

This is your graduation project. Make it count.`,
        keyInsight: "This challenge synthesizes everything. You're not learning anymore—you're proving you can build.",
        example: `**What Success Looks Like**:

Input: 10 posts from Justin Welsh
Output: 3 new posts that:
- Open with his signature hook style
- Use his distinctive short paragraphs
- Include his type of personal stories
- End with his typical CTA pattern
- "Sound like Justin" to his followers`
      },
      {
        id: "7-2",
        title: "Understanding the Problem",
        duration: "15 min",
        content: `Before building, let's deeply understand what makes LinkedIn content unique and what "style" really means.

## What Makes LinkedIn Content Different?

LinkedIn isn't Twitter or a blog. It has unique characteristics:

**Format Constraints**
- First 2-3 lines visible before "see more"
- Mobile-first reading (short paragraphs)
- Algorithm favors engagement in first hour
- Comments matter more than likes

**Content Patterns**
- Hook → Story → Insight → CTA
- Personal stories outperform generic advice
- Controversial takes drive engagement
- Authenticity beats polish

## What is a "Style Fingerprint"?

A creator's style is the combination of:

**Voice Elements**
- Tone (confident, humble, provocative, supportive)
- Vocabulary (simple vs sophisticated, jargon usage)
- Perspective (first-person stories, third-person observations)

**Structural Elements**
- Paragraph length and rhythm
- Use of line breaks for emphasis
- List vs prose preference
- Hook patterns (question, bold statement, story opener)

**Formatting Elements**
- Emoji usage (which ones, frequency, placement)
- Capitalization style
- CTA approach (ask, invite, challenge)

## Your Analysis Framework

To extract a style fingerprint, examine:
1. **10 posts minimum** (more = better pattern recognition)
2. **Mix of content types** (stories, tips, opinions)
3. **High-performers** (what resonates with their audience)`,
        keyInsight: "Style isn't just words—it's the complete pattern of how someone communicates. Your agent needs to capture ALL dimensions.",
        tryThis: {
          instruction: "Pick a LinkedIn creator and analyze 3 of their posts using this framework:",
          prompt: `I want to analyze a LinkedIn creator's style. Here are 3 of their posts:

[POST 1]
[Paste here]

[POST 2]
[Paste here]

[POST 3]
[Paste here]

Analyze these posts across:

**VOICE ANALYSIS**
- Overall tone (1-2 words):
- Confidence level (1-10):
- Signature phrases I notice:
- Words they use often:
- Words they seem to avoid:

**STRUCTURE ANALYSIS**
- Average paragraph length:
- How do they open? (hook pattern):
- How do they close? (CTA pattern):
- Do they use lists or prose?
- Line break frequency:

**FORMAT ANALYSIS**
- Emoji usage (which, how many, where):
- Capitalization style:
- Any unique formatting quirks:

Give me a preliminary "style fingerprint" for this creator.`
        }
      },
      {
        id: "7-3",
        title: "Hint 1: Start with Style Extraction",
        duration: "15 min",
        content: `🔑 **HINT 1**: The foundation of your agent is the style extraction module.

## The Style Extraction Approach

Don't try to build everything at once. Start with ONE focused capability: extracting a creator's style from their posts.

## Key Components to Extract

### 1. Hook Patterns (Most Important)
The first line determines if anyone reads the rest. Categorize their hooks:
- **Question hooks**: "Ever wonder why..."
- **Bold statement hooks**: "Hot take: ..."
- **Story hooks**: "Last week, I..."
- **Data hooks**: "78% of professionals..."
- **Contrarian hooks**: "Everyone says X. They're wrong."

### 2. Paragraph Rhythm
- How many words per paragraph?
- How many paragraphs total?
- Do they use single-line emphasis?
- Pattern: short-short-medium-short?

### 3. Signature Elements
- Phrases they repeat across posts
- Topics they return to
- Personal stories they reference
- Their "character" (mentor, rebel, friend, expert)

## Building the Extractor

Your style extraction prompt should:
1. Take raw posts as input
2. Output a structured "fingerprint"
3. Be specific enough to guide generation
4. Capture both obvious and subtle patterns`,
        keyInsight: "The quality of your generated content is directly proportional to the quality of your style extraction. Spend 40% of your time here.",
        example: `**Style Fingerprint Output Format**:

\`\`\`
CREATOR STYLE FINGERPRINT: [Name]

VOICE
- Tone: Confident but approachable
- Signature phrases: "Here's the thing", "Let me explain", "The truth is"
- Vocabulary level: Conversational, avoids jargon
- Perspective: First-person stories with universal lessons

STRUCTURE  
- Hook style: 70% bold statements, 30% questions
- Paragraph rhythm: 1-2 sentences, rarely more
- Post length: 150-200 words average
- CTA style: Soft ask ("Thoughts?" "What would you add?")

FORMAT
- Emojis: Minimal (1-2 per post), placed at transitions
- Line breaks: Heavy use for emphasis
- Lists: Rarely, prefers flowing prose

THEMES
- Recurring topics: Career transitions, learning in public
- Story types: Personal failures turned lessons
- Audience: Mid-career professionals seeking growth
\`\`\``,
        tryThis: {
          instruction: "Build your style extraction prompt:",
          prompt: `Create a style extraction system for LinkedIn creators.

When I give you 5-10 LinkedIn posts from a creator, analyze them and produce a STYLE FINGERPRINT document with these sections:

## VOICE ANALYSIS
- Primary tone:
- Secondary tone:
- Confidence level (1-10):
- Formality level (1-10):
- Signature phrases (list 5-10):
- Vocabulary patterns:
- Perspective style:

## STRUCTURE ANALYSIS
- Hook patterns used (with frequency %):
- Average paragraph length:
- Paragraph rhythm pattern:
- Post length range:
- Transition phrases:
- CTA patterns (with frequency %):

## FORMAT ANALYSIS
- Emoji usage (which, frequency, placement):
- Line break style:
- List vs prose preference:
- Capitalization quirks:
- Any unique formatting:

## CONTENT THEMES
- Primary topics:
- Story types they tell:
- Opinions they express:
- Audience they speak to:

---

Now analyze these posts from [CREATOR]:

[PASTE POSTS HERE]`
        }
      },
      {
        id: "7-4",
        title: "Hint 2: Content Generation Strategy",
        duration: "15 min",
        content: `🔑 **HINT 2**: Generation isn't just "write like them"—it's systematic application of the fingerprint.

## The Generation Framework

Once you have a style fingerprint, generation follows a formula:

### Step 1: Topic Selection
- What should this post be about?
- Is it in the creator's typical topic range?
- If not, how would they approach an unfamiliar topic?

### Step 2: Hook Generation
- Use their documented hook patterns
- Match their opening energy
- First line MUST stop the scroll

### Step 3: Body Construction
- Apply their paragraph rhythm exactly
- Use their signature phrases naturally
- Include their type of examples/stories
- Match their vocabulary level

### Step 4: CTA Crafting
- Use their documented closing patterns
- Match their engagement ask style

## The Generation Prompt Structure

\`\`\`
STYLE FINGERPRINT: [Paste extracted fingerprint]

TOPIC: [What the post should be about]

INSTRUCTIONS:
Generate a LinkedIn post that:
1. Opens with a hook in their style: [specific pattern]
2. Uses their paragraph rhythm: [specific pattern]  
3. Includes signature phrases: [list]
4. Matches their tone: [description]
5. Ends with their CTA style: [pattern]
6. Uses emojis like they do: [rules]
7. Total length: [their range]
\`\`\`

## Common Generation Mistakes

❌ **Too generic**: "Write a motivational post" → No style application
❌ **Over-mimicking**: Using ALL signature phrases in one post
❌ **Wrong length**: Generating 500 words when they write 150
❌ **Tone drift**: Starting in their voice, ending in yours`,
        keyInsight: "Generation is paint-by-numbers, not freestyle. Every element should map to something in the fingerprint.",
        example: `**Generation Prompt Example**:

\`\`\`
Using this style fingerprint:
[Fingerprint for "Alex Martinez"]
- Hooks: 60% bold statements, 40% personal story openers
- Paragraphs: 1-2 sentences, heavy line breaks
- Phrases: "Real talk:", "The game has changed", "Stop doing X, start doing Y"
- Tone: Direct, slightly provocative, mentor energy
- CTAs: Challenge-style ("Try this for a week and report back")
- Emojis: 🎯 and 💡 only, at section transitions
- Length: 120-180 words

Generate a post about: "Why most product roadmaps fail"

Requirements:
- Open with a bold statement hook
- Use "Real talk:" somewhere naturally
- 5-7 paragraphs, 1-2 sentences each
- End with a challenge CTA
- Include 🎯 at one transition
- Keep to 150 words
\`\`\``,
        tryThis: {
          instruction: "Build your generation prompt:",
          prompt: `Create a content generation system that uses a style fingerprint.

STYLE FINGERPRINT:
[Paste your extracted fingerprint here]

GENERATION TASK:
Topic: [Your chosen topic]

Generate a LinkedIn post following these STRICT rules:

1. HOOK (First line):
   - Use pattern: [From fingerprint]
   - Energy level: [From fingerprint]
   - Length: [From fingerprint]

2. BODY:
   - Paragraph count: [From fingerprint]
   - Sentence per paragraph: [From fingerprint]
   - Must include phrases: [2-3 from fingerprint]
   - Tone throughout: [From fingerprint]

3. CTA (Closing):
   - Style: [From fingerprint]
   - Engagement ask: [From fingerprint]

4. FORMATTING:
   - Emojis: [Rules from fingerprint]
   - Line breaks: [Pattern from fingerprint]
   - Total length: [Range from fingerprint]

Generate the post now. Then explain which fingerprint elements you applied.`
        }
      },
      {
        id: "7-5",
        title: "Hint 3: Quality Validation System",
        duration: "15 min",
        content: `🔑 **HINT 3**: Every generated post needs validation before it's "done."

## Why Validation Matters

Even good generation drifts. Without validation:
- Posts get progressively more generic
- Signature elements disappear
- Length creeps outside the range
- The "voice" fades

## The Validation Checklist

Create a systematic check against the fingerprint:

### Voice Validation
- [ ] Tone matches (run a tone check)
- [ ] At least 2 signature phrases included
- [ ] Vocabulary level appropriate
- [ ] No out-of-character words

### Structure Validation
- [ ] Hook follows documented pattern
- [ ] Paragraph count in range
- [ ] Paragraph length in range
- [ ] CTA matches their style

### Format Validation
- [ ] Emoji count correct
- [ ] Emoji placement correct
- [ ] Line break pattern matches
- [ ] Total word count in range

### Authenticity Validation
- [ ] Would a follower recognize this as theirs?
- [ ] Does it feel like their other posts?
- [ ] Any jarring elements?

## Implementing Validation

Two approaches:

**Approach 1: Self-Validation Prompt**
Add to your generation prompt:
"After generating, validate against these criteria: [checklist]. If any fail, revise and try again."

**Approach 2: Separate Validation Step**
Generate → Pass to validation prompt → Get pass/fail + reasons → Revise if needed`,
        keyInsight: "Validation isn't optional—it's what separates 'AI content' from 'content that sounds like a specific human.'",
        example: `**Validation Prompt**:

\`\`\`
VALIDATION TASK

STYLE FINGERPRINT:
[Paste fingerprint]

GENERATED POST:
[Paste generated post]

Validate this post against the fingerprint:

VOICE CHECK:
- Tone match? [Yes/No + evidence]
- Signature phrases present? [List which ones]
- Vocabulary appropriate? [Yes/No + issues]

STRUCTURE CHECK:
- Hook pattern matches? [Yes/No + which pattern]
- Paragraph count: [Number] — In range? [Yes/No]
- CTA style matches? [Yes/No + evidence]

FORMAT CHECK:
- Word count: [Number] — In range? [Yes/No]
- Emoji usage correct? [Yes/No + issues]
- Line breaks match pattern? [Yes/No]

AUTHENTICITY CHECK:
- Would followers recognize this? [1-10 + reasoning]
- Jarring elements? [List any]

OVERALL VERDICT: [PASS / NEEDS REVISION]

If NEEDS REVISION, specify:
- What to fix:
- How to fix it:
\`\`\``,
        tryThis: {
          instruction: "Create your validation system:",
          prompt: `Build a validation prompt for your LinkedIn Content Agent.

Take this generated post:
[Paste a post you generated]

And this style fingerprint:
[Paste your fingerprint]

Run a comprehensive validation:

## VOICE VALIDATION
Check tone, phrases, vocabulary. Does it SOUND like them?

## STRUCTURE VALIDATION  
Check hook, paragraphs, CTA. Does it FLOW like them?

## FORMAT VALIDATION
Check length, emojis, breaks. Does it LOOK like them?

## AUTHENTICITY SCORE
On a scale of 1-10, how likely would a follower be fooled?

## REVISION NEEDED?
If score < 8, what specific changes would improve it?

Provide your validation report.`
        }
      },
      {
        id: "7-6",
        title: "Build Your Complete Agent",
        duration: "60 min",
        content: `Now it's time to assemble everything into your complete LinkedIn Content Agent.

## The Complete System

Your agent should have these components working together:

### Component 1: Style Extractor
**Input**: 5-10 sample posts
**Output**: Structured style fingerprint
**Quality**: Captures voice, structure, format, themes

### Component 2: Content Generator  
**Input**: Style fingerprint + topic
**Output**: Draft LinkedIn post
**Quality**: Applies fingerprint systematically

### Component 3: Quality Validator
**Input**: Generated post + fingerprint
**Output**: Pass/fail + revision guidance
**Quality**: Catches style drift

### Component 4: Revision Loop
**Input**: Failed validation + feedback
**Output**: Improved post
**Quality**: Iterates until pass

## Assembly Instructions

1. **Run Style Extractor** on sample posts
2. **Save the fingerprint** (this is your "memory")
3. **Call Generator** with fingerprint + topic
4. **Run Validator** on output
5. **If pass**: Output final post
6. **If fail**: Loop back with revision guidance

## Your Task

Build each component, then chain them together. Test the full flow with at least 2 different creators to ensure it generalizes.

## What to Submit

When you've built your agent, submit:
1. Your style extraction prompt
2. Your generation prompt
3. Your validation prompt
4. Example output (3 generated posts)
5. Brief documentation (how to use it)`,
        keyInsight: "A complete agent is more than working parts—it's working parts that work TOGETHER reliably.",
        tryThis: {
          instruction: "Assemble your complete agent. Run this full workflow:",
          prompt: `LINKEDIN CONTENT AGENT - FULL WORKFLOW

## STEP 1: STYLE EXTRACTION

Analyze these posts from [CREATOR NAME]:

[Paste 5-10 posts]

Extract a comprehensive STYLE FINGERPRINT covering:
- Voice (tone, phrases, vocabulary)
- Structure (hooks, paragraphs, CTAs)
- Format (emojis, line breaks, length)
- Themes (topics, story types, audience)

---

## STEP 2: GENERATION

Using the fingerprint above, generate a post about:
TOPIC: [Your chosen topic]

Apply every element of the fingerprint systematically.

---

## STEP 3: VALIDATION

Validate the generated post against the fingerprint.
- Voice match: ?
- Structure match: ?
- Format match: ?
- Authenticity score: ?/10

---

## STEP 4: REVISION (if needed)

If validation score < 8, revise and re-validate.

---

## FINAL OUTPUT

Present:
1. The style fingerprint
2. The generated post
3. The validation results
4. Confidence that this would fool followers: ?/10`
        }
      },
      {
        id: "7-7",
        title: "Submit & View Solution",
        duration: "15 min",
        content: `## Submission Time

You've built your LinkedIn Content Agent. Now submit your work to unlock the reference solution.

### What to Submit

Share your complete agent:

1. **Style Extraction Prompt**
   - The prompt you use to analyze creator posts
   
2. **Generation Prompt**  
   - The prompt that creates new posts from a fingerprint
   
3. **Validation Prompt**
   - The prompt that checks quality against the fingerprint
   
4. **Sample Output**
   - The fingerprint you extracted
   - 3 generated posts
   - Validation results for each

5. **Reflection**
   - What worked well?
   - What was hardest?
   - What would you improve in v2?

### Grading Criteria

Your agent will be evaluated on:
- **Extraction depth**: Does the fingerprint capture the creator's full style?
- **Generation quality**: Do outputs apply the fingerprint systematically?
- **Validation rigor**: Does it catch style drift effectively?
- **Overall authenticity**: Would followers be fooled?

### After Submission

Once you submit, you'll unlock:
- ✅ Reference solution (complete working agent)
- ✅ Explanation of key decisions
- ✅ Common mistakes to avoid
- ✅ Ideas for extending your agent

---

## 🎉 Congratulations!

By completing this challenge, you've proven you can:
- Build complex, multi-component AI agents
- Solve real-world problems with AI
- Ship production-quality work
- Apply systematic thinking to AI development

**You are now an AI Agent Builder.**

Share your work! Post about this achievement on LinkedIn (using your own voice, or... your agent's extraction of your voice 😉).`,
        keyInsight: "Submitting isn't the end—it's the beginning of your journey as an AI agent builder. This is your first portfolio piece.",
        example: `**Reference Solution Preview**

After submission, you'll see a complete working solution including:

**Optimized Style Extractor**
- Multi-pass analysis for deeper extraction
- Weighted importance for different elements
- Examples embedded for better pattern recognition

**Smart Generator**
- Template-based generation with variability
- Automatic phrase insertion
- Length calibration system

**Strict Validator**
- Quantitative scoring rubric
- Automatic revision triggers
- Confidence calibration

**Bonus: Advanced Features**
- Topic suggestion based on trends
- A/B variant generation
- Performance prediction

The reference solution represents what a senior AI builder would create. Compare it to yours to identify growth areas.`
      }
    ]
  }
];

// Helper function to get tutorial by module ID
export function getTutorialByModuleId(moduleId: number): TutorialStep[] {
  const tutorial = moduleTutorials.find(t => t.moduleId === moduleId);
  return tutorial?.steps || [];
}
