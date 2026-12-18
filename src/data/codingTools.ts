export type ToolCategory =
  | 'all-in-one'
  | 'browser-builder'
  | 'no-code-builder'
  | 'agent-editor';

export type UserGoal =
  | 'any'
  | 'quick-scripts'
  | 'full-web-app'
  | 'existing-repo';

export type BudgetTier =
  | 'any'
  | 'free-only'
  | 'under-500-inr'
  | 'up-to-2000-inr';

export type SetupPreference =
  | 'any'
  | 'browser'
  | 'vscode-ide'
  | 'terminal-cli';

export type AppTypePreference =
  | 'any'
  | 'website'
  | 'mobile-app'
  | 'internal-dashboard';

export type TechComfortPreference =
  | 'any'
  | 'zero-code'
  | 'editable-code-github';

export type PlanPreference = 'any' | 'free' | 'paid';

export interface CodingTool {
  id: string;
  name: string;
  formerName?: string;
  provider: string;
  category: ToolCategory;
  categoryLabel: string;
  summary: string;
  bestFor: string;
  setups: Array<'browser' | 'vscode-ide' | 'terminal-cli' | 'cloud'>;
  setupLabel: string;
  goals: Array<'quick-scripts' | 'full-web-app' | 'existing-repo'>;
  appTypes: Array<'website' | 'mobile-app' | 'internal-dashboard'>;
  techComfort: 'zero-code' | 'editable-code-github' | 'both';
  autoDbAuthDeploy: string;
  githubExport: string;
  hasFreeTier: boolean;
  freeTierSummary: string;
  inrStartingPrice: number | null;
  inrDisplayPrice: string;
  usdDisplayPrice: string;
  budgetFit: Array<'free-only' | 'under-500-inr' | 'up-to-2000-inr'>;
  repoDepth:
    | 'Single-file & snippets'
    | 'Visual no-code app'
    | 'Full generated app'
    | 'Multi-file codebase'
    | 'Full repo + autonomous tasks';
  modelFlexibility: 'Single vendor' | 'Multi-model built-in' | 'Open / BYO key';
  highlights: string[];
  ecosystemNote?: string;
  officialUrl: string;
}

export interface ReferenceSource {
  id: string;
  title: string;
  publisher: string;
  url: string;
  topic: string;
}

export const CATEGORY_OPTIONS: Array<{id: 'all' | ToolCategory; label: string}> = [
  {id: 'all', label: 'All Tools'},
  {id: 'browser-builder', label: 'Prompt-to-App Builders'},
  {id: 'no-code-builder', label: 'No-Code Business Apps'},
  {id: 'all-in-one', label: 'All-in-One AI Apps'},
  {id: 'agent-editor', label: 'Local IDE & CLI Agents'},
];

export const GOAL_OPTIONS: Array<{id: UserGoal; label: string; hint: string}> = [
  {
    id: 'any',
    label: 'Any Goal',
    hint: 'Show all coding workflows',
  },
  {
    id: 'quick-scripts',
    label: 'Quick Scripts & Homework',
    hint: 'Snippets, explanations, debugging, rapid UI tests',
  },
  {
    id: 'full-web-app',
    label: 'Full Web App',
    hint: 'Prompt-to-app generation, preview, and deploy',
  },
  {
    id: 'existing-repo',
    label: 'Existing Repo & Codebase',
    hint: 'Multi-file edits, PRs, CLI & IDE engineering',
  },
];

export const BUDGET_OPTIONS: Array<{id: BudgetTier; label: string; hint: string}> = [
  {
    id: 'any',
    label: 'Any Budget',
    hint: 'Free, INR/USD plans, and usage-based',
  },
  {
    id: 'free-only',
    label: 'Free Tier Only',
    hint: '₹0 upfront, starter quotas or BYO free APIs',
  },
  {
    id: 'under-500-inr',
    label: 'Under ₹500 / mo',
    hint: 'Entry paid plans like ChatGPT Go (₹399/mo)',
  },
  {
    id: 'up-to-2000-inr',
    label: 'Up to ₹2,000 / mo (~$25)',
    hint: 'Pro plans like AI Pro (₹1,950), Plus (₹1,999), $16–$25 builders',
  },
];

export const SETUP_OPTIONS: Array<{id: SetupPreference; label: string; hint: string}> = [
  {
    id: 'any',
    label: 'Any Setup',
    hint: 'Browser, editor, or terminal',
  },
  {
    id: 'browser',
    label: 'Browser Only',
    hint: 'Zero local install or setup',
  },
  {
    id: 'vscode-ide',
    label: 'VS Code / Editor',
    hint: 'Inline completions, composer, IDE agents',
  },
  {
    id: 'terminal-cli',
    label: 'Terminal (CLI)',
    hint: 'Command-line autonomous coding agents',
  },
];

export const APP_TYPE_OPTIONS: Array<{
  id: AppTypePreference;
  label: string;
  hint: string;
}> = [
  {
    id: 'any',
    label: 'Any App Type',
    hint: 'Websites, mobile apps, and dashboards',
  },
  {
    id: 'website',
    label: 'Website & Web App',
    hint: 'Landing pages, SaaS frontends, Next.js or React apps',
  },
  {
    id: 'mobile-app',
    label: 'Mobile App',
    hint: 'Responsive web-to-mobile & app-store wrappers',
  },
  {
    id: 'internal-dashboard',
    label: 'Internal Dashboard',
    hint: 'Client portals, CRUD tools, team permissions & databases',
  },
];

export const TECH_COMFORT_OPTIONS: Array<{
  id: TechComfortPreference;
  label: string;
  hint: string;
}> = [
  {
    id: 'any',
    label: 'Any Comfort Level',
    hint: 'Visual no-code or full source code',
  },
  {
    id: 'zero-code',
    label: 'Zero Code (Visual Editor)',
    hint: 'Edit visually with databases & auth without touching code',
  },
  {
    id: 'editable-code-github',
    label: 'Editable Source Code & GitHub',
    hint: 'Clean React/Next.js codebases with GitHub export & IDE sync',
  },
];

export const PLAN_PREFERENCE_OPTIONS: Array<{
  id: PlanPreference;
  label: string;
  hint: string;
}> = [
  {
    id: 'any',
    label: 'Free or Paid',
    hint: 'Compare both starter and pro plans',
  },
  {
    id: 'free',
    label: 'Free Tier First',
    hint: 'Start building immediately at $0 / ₹0',
  },
  {
    id: 'paid',
    label: 'Paid Pro Plan (~$16–$25/mo)',
    hint: 'Higher limits, custom domains, & full export',
  },
];

export const CODING_TOOLS: CodingTool[] = [
  {
    id: 'lovable',
    name: 'Lovable',
    provider: 'Lovable',
    category: 'browser-builder',
    categoryLabel: 'Prompt-to-App Builder',
    summary:
      'Turns chat prompts into polished React web apps, connects seamlessly with Supabase for databases and authentication, and exports cleanly to GitHub.',
    bestFor: 'Polished web apps & UI with React, Supabase & GitHub export',
    setups: ['browser'],
    setupLabel: 'Browser Only',
    goals: ['full-web-app'],
    appTypes: ['website', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Supabase DB & Auth + live deploy',
    githubExport: 'Two-way GitHub sync & React code',
    hasFreeTier: true,
    freeTierSummary: 'Free daily message quota',
    inrStartingPrice: 2100,
    inrDisplayPrice: 'Free / ~₹2,100 / mo (~$25)',
    usdDisplayPrice: 'Free tier; ~$25/mo',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full generated app',
    modelFlexibility: 'Multi-model built-in',
    highlights: [
      'Generates clean, editable React + Tailwind source code from chat prompts',
      'Native Supabase integration for databases, authentication, and row-level rules',
      'Exports directly to GitHub so engineers can extend the app in any IDE',
    ],
    officialUrl: 'https://lovable.dev',
  },
  {
    id: 'bolt-new',
    name: 'Bolt.new',
    provider: 'StackBlitz',
    category: 'browser-builder',
    categoryLabel: 'Prompt-to-App Builder',
    summary:
      'Runs a full Node.js development environment inside your browser with instant hosting, package installs, and database setup for rapid full-stack prototypes.',
    bestFor: 'Fast full-stack prototypes inside a live browser dev environment',
    setups: ['browser'],
    setupLabel: 'Browser Dev Container',
    goals: ['full-web-app', 'quick-scripts'],
    appTypes: ['website', 'internal-dashboard', 'mobile-app'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Browser runtime + instant hosting & DB',
    githubExport: 'Download project & GitHub/Netlify deploy',
    hasFreeTier: true,
    freeTierSummary: 'Free token starter quota',
    inrStartingPrice: 2100,
    inrDisplayPrice: 'Free / ~₹2,100 / mo (~$25)',
    usdDisplayPrice: 'Free tier; ~$25/mo',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full generated app',
    modelFlexibility: 'Multi-model built-in',
    highlights: [
      'Full StackBlitz WebContainers environment runs npm, Vite, and servers in-browser',
      'Supports instant one-click cloud hosting and database integrations',
      'Inspect and edit every generated file live in the browser editor',
    ],
    officialUrl: 'https://bolt.new',
  },
  {
    id: 'replit-agent',
    name: 'Replit Agent',
    provider: 'Replit',
    category: 'browser-builder',
    categoryLabel: 'Prompt-to-App Builder',
    summary:
      'Plans the app, writes frontend and backend code, configures authentication and databases, and deploys a live hosted link in one unified workspace.',
    bestFor: 'Complete coding, authentication & hosting in one workspace',
    setups: ['browser', 'cloud'],
    setupLabel: 'Browser Workspace & Cloud',
    goals: ['full-web-app', 'quick-scripts'],
    appTypes: ['website', 'internal-dashboard', 'mobile-app'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Built-in Postgres, Auth & live hosting',
    githubExport: 'GitHub push/pull + live Replit IDE',
    hasFreeTier: true,
    freeTierSummary: 'Free starter workspace with limited agent runs',
    inrStartingPrice: 1700,
    inrDisplayPrice: 'Free / ~₹1,700 / mo (~$20)',
    usdDisplayPrice: 'Free tier; ~$20/mo',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full generated app',
    modelFlexibility: 'Multi-model built-in',
    highlights: [
      'Creates an execution plan, builds frontend/backend code, and wires Replit Auth & DB',
      'Zero local setup—write, debug, and publish a live production URL automatically',
      'Full access to underlying code, shell, and GitHub repositories',
    ],
    officialUrl: 'https://replit.com',
  },
  {
    id: 'base44',
    name: 'Base44',
    provider: 'Base44',
    category: 'browser-builder',
    categoryLabel: 'Prompt-to-App Builder',
    summary:
      'Ready-to-launch prompt-to-app builder featuring built-in database tables, user management, GitHub export, and wrappers for mobile app stores.',
    bestFor: 'Ready-to-launch web & mobile apps with built-in DB and user management',
    setups: ['browser', 'cloud'],
    setupLabel: 'Browser & Mobile Wrappers',
    goals: ['full-web-app'],
    appTypes: ['mobile-app', 'website', 'internal-dashboard'],
    techComfort: 'both',
    autoDbAuthDeploy: 'Built-in DB, User Management & instant deploy',
    githubExport: 'GitHub export + mobile store wrappers',
    hasFreeTier: true,
    freeTierSummary: 'Free starter plan available',
    inrStartingPrice: 1350,
    inrDisplayPrice: 'Free / ~₹1,350 / mo (~$16)',
    usdDisplayPrice: 'Free tier; ~$16/mo',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full generated app',
    modelFlexibility: 'Multi-model built-in',
    highlights: [
      'Includes out-of-the-box database schema, authentication, and user roles',
      'Supports GitHub source export alongside wrappers targeting mobile app stores',
      'Lowest paid starting tier (~$16/mo) among top full-stack prompt-to-app builders',
    ],
    officialUrl: 'https://base44.com',
  },
  {
    id: 'emergent',
    name: 'Emergent',
    provider: 'Emergent',
    category: 'browser-builder',
    categoryLabel: 'Prompt-to-App Builder',
    summary:
      'Uses multiple coordinated AI agents to architect, build, and test frontend, backend, and database logic together for complex full-stack MVPs.',
    bestFor: 'Complex full-stack MVPs built by coordinated multi-agent workflows',
    setups: ['browser', 'cloud'],
    setupLabel: 'Browser Only',
    goals: ['full-web-app'],
    appTypes: ['website', 'internal-dashboard', 'mobile-app'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Multi-agent backend, DB, auth & deploy',
    githubExport: 'GitHub export & full codebase access',
    hasFreeTier: true,
    freeTierSummary: 'Free starter credits available',
    inrStartingPrice: 1700,
    inrDisplayPrice: 'Free / ~₹1,700 / mo (~$20)',
    usdDisplayPrice: 'Free tier; ~$20/mo',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full generated app',
    modelFlexibility: 'Multi-model built-in',
    highlights: [
      'Coordinates specialized agents for UI, API routes, database schema, and automated testing',
      'Turns complex MVP specs into deployed full-stack web apps in the browser',
      'Publishes industry comparisons across editor, terminal, and browser agents',
    ],
    officialUrl: 'https://emergent.sh',
  },
  {
    id: 'v0-vercel',
    name: 'v0 by Vercel',
    provider: 'Vercel',
    category: 'browser-builder',
    categoryLabel: 'Prompt-to-App Builder',
    summary:
      'Specialized frontend and Next.js agent that generates React/Tailwind/shadcn UI components and deploys full Next.js interfaces directly to Vercel.',
    bestFor: 'Next.js interfaces, UI components & instant Vercel deployment',
    setups: ['browser', 'cloud'],
    setupLabel: 'Browser & Vercel Cloud',
    goals: ['full-web-app', 'quick-scripts'],
    appTypes: ['website', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'One-click Vercel deploy + Marketplace DBs',
    githubExport: 'Clean Next.js / React code & GitHub sync',
    hasFreeTier: true,
    freeTierSummary: 'Free monthly credits for UI generation',
    inrStartingPrice: 1700,
    inrDisplayPrice: 'Free / ~₹1,700 / mo (~$20)',
    usdDisplayPrice: 'Free tier; ~$20/mo',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full generated app',
    modelFlexibility: 'Single vendor',
    highlights: [
      'Go-to agent for production-ready Next.js, Tailwind CSS, and React UI components',
      'Direct one-click deployment pipeline to Vercel with preview URLs',
      'Clean component copy/export for existing Next.js repositories',
    ],
    officialUrl: 'https://v0.dev',
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    provider: 'Google',
    category: 'browser-builder',
    categoryLabel: 'Prompt-to-App Builder',
    summary:
      'Fast browser prototyping and interactive front-end experimentation workspace powered by Gemini models with instant preview and export.',
    bestFor: 'Free-tier browser prototyping, front-end builds & Gemini apps',
    setups: ['browser'],
    setupLabel: 'Browser Only',
    goals: ['full-web-app', 'quick-scripts'],
    appTypes: ['website', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Live browser preview + Cloud Run / GitHub',
    githubExport: 'Full source download & GitHub push',
    hasFreeTier: true,
    freeTierSummary: 'Generous free browser prototyping tier',
    inrStartingPrice: 0,
    inrDisplayPrice: 'Free tier / Pay-as-you-go API',
    usdDisplayPrice: 'Free tier; Pay-as-you-go',
    budgetFit: ['free-only', 'under-500-inr', 'up-to-2000-inr'],
    repoDepth: 'Full generated app',
    modelFlexibility: 'Single vendor',
    highlights: [
      'Zero setup required to test prompts, build UI prototypes, and export clean code',
      'Strong free tier for students, quick scripts, and front-end experiments',
      'Direct path from browser prototype to Gemini API or Cloud deployment',
    ],
    officialUrl: 'https://aistudio.google.com',
  },
  {
    id: 'codepen',
    name: 'CodePen',
    provider: 'CodePen',
    category: 'browser-builder',
    categoryLabel: 'Prompt-to-App Builder',
    summary:
      'Classic instant browser sandbox for fast front-end HTML, CSS, and JavaScript experiments, UI snippets, and shareable demos.',
    bestFor: 'Quick front-end experiments, homework snippets & CSS/JS sandboxes',
    setups: ['browser'],
    setupLabel: 'Browser Only',
    goals: ['quick-scripts'],
    appTypes: ['website'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Instant Pen preview (no DB/auth)',
    githubExport: 'Export zip / embeddable HTML/CSS/JS',
    hasFreeTier: true,
    freeTierSummary: 'Unlimited public Pens on Free tier',
    inrStartingPrice: 0,
    inrDisplayPrice: 'Free / ~₹680+ / mo (Pro)',
    usdDisplayPrice: 'Free tier; ~$8/mo',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Single-file & snippets',
    modelFlexibility: 'Single vendor',
    highlights: [
      'Instant live HTML/CSS/JS rendering with zero build config',
      'Ideal companion when testing snippets generated by ChatGPT, Gemini, or Claude',
      'Massive community library of front-end patterns to fork and test',
    ],
    officialUrl: 'https://codepen.io',
  },
  {
    id: 'softr',
    name: 'Softr',
    provider: 'Softr',
    category: 'no-code-builder',
    categoryLabel: 'No-Code Business App',
    summary:
      'Prompt-driven no-code platform for generating client portals, internal dashboards, and business tools with databases and granular user permissions.',
    bestFor: 'Internal dashboards, client portals & zero-code business apps',
    setups: ['browser'],
    setupLabel: 'Browser Visual Studio',
    goals: ['full-web-app'],
    appTypes: ['internal-dashboard', 'website'],
    techComfort: 'zero-code',
    autoDbAuthDeploy: 'Built-in permissions, Airtable/SQL DB & host',
    githubExport: 'No source export (visual no-code editing)',
    hasFreeTier: true,
    freeTierSummary: 'Free tier for 1 published app & basic users',
    inrStartingPrice: 4100,
    inrDisplayPrice: 'Free / ~₹4,100+ / mo (~$49)',
    usdDisplayPrice: 'Free tier; ~$49/mo',
    budgetFit: ['free-only'],
    repoDepth: 'Visual no-code app',
    modelFlexibility: 'Single vendor',
    highlights: [
      'Generate internal tools and portals from prompts, then edit visually without code',
      'Connects cleanly to Airtable, Google Sheets, HubSpot, and SQL data sources',
      'Role-based user permissions and login portals configured out of the box',
    ],
    officialUrl: 'https://www.softr.io',
  },
  {
    id: 'bubble',
    name: 'Bubble',
    provider: 'Bubble',
    category: 'no-code-builder',
    categoryLabel: 'No-Code Business App',
    summary:
      'Visual full-stack no-code platform with AI app generation for building custom SaaS workflows, databases, and mobile/web interfaces without touching code.',
    bestFor: 'Custom no-code web & mobile apps with visual workflow logic',
    setups: ['browser'],
    setupLabel: 'Browser Visual Editor',
    goals: ['full-web-app'],
    appTypes: ['internal-dashboard', 'website', 'mobile-app'],
    techComfort: 'zero-code',
    autoDbAuthDeploy: 'Integrated DB, Auth, workflows & hosting',
    githubExport: 'No source export (visual no-code platform)',
    hasFreeTier: true,
    freeTierSummary: 'Free build & sandbox mode',
    inrStartingPrice: 2450,
    inrDisplayPrice: 'Free / ~₹2,450+ / mo (~$29)',
    usdDisplayPrice: 'Free tier; ~$29/mo',
    budgetFit: ['free-only'],
    repoDepth: 'Visual no-code app',
    modelFlexibility: 'Single vendor',
    highlights: [
      'AI generator scaffolds database tables, pages, and workflows from a prompt',
      'Visual drag-and-drop logic editor without maintaining React or backend code',
      'Supports user accounts, privacy rules, and native mobile app builder workflows',
    ],
    officialUrl: 'https://bubble.io',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT (with ChatGPT Work)',
    provider: 'OpenAI',
    category: 'all-in-one',
    categoryLabel: 'All-in-One AI App',
    summary:
      'Versatile prompt-to-code assistant with agentic workflows like ChatGPT Work for quick scripts, explanations, debugging, and desktop tasks.',
    bestFor: 'Quick scripts, debugging explanations & budget INR entry tiers',
    setups: ['browser', 'cloud'],
    setupLabel: 'Browser, Desktop & Cloud',
    goals: ['quick-scripts', 'full-web-app'],
    appTypes: ['website', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Code & Canvas snippets (manual/Codex deploy)',
    githubExport: 'Copy code or connect via OpenAI Codex',
    hasFreeTier: true,
    freeTierSummary: 'Free tier with usage caps',
    inrStartingPrice: 399,
    inrDisplayPrice: '₹399 – ₹1,999 / mo',
    usdDisplayPrice: 'Free; ~$20/mo (Plus)',
    budgetFit: ['free-only', 'under-500-inr', 'up-to-2000-inr'],
    repoDepth: 'Multi-file codebase',
    modelFlexibility: 'Single vendor',
    highlights: [
      'India plans reported at Go ₹399/mo and Plus ₹1,999/mo (with desktop/agent limits)',
      'Strong for fast scripts, stack-trace debugging, and step-by-step explanations',
      'Connects cleanly with OpenAI Codex for deeper IDE, GitHub, and cloud workflows',
    ],
    ecosystemNote:
      'Includes access pathways to agentic ChatGPT Work and Codex features on paid plans.',
    officialUrl: 'https://chatgpt.com',
  },
  {
    id: 'gemini-antigravity',
    name: 'Gemini & Google Antigravity',
    provider: 'Google',
    category: 'all-in-one',
    categoryLabel: 'All-in-One AI App',
    summary:
      'Multimodal prompt-to-code (including UI screenshots and diagrams) paired with Google Antigravity for local IDE and cloud agentic coding.',
    bestFor: 'Multimodal UI-to-code & local/cloud agentic coding',
    setups: ['browser', 'vscode-ide', 'cloud'],
    setupLabel: 'Browser, Local IDE & Cloud',
    goals: ['quick-scripts', 'full-web-app', 'existing-repo'],
    appTypes: ['website', 'mobile-app', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'IDE/Cloud agent tasks across local repos',
    githubExport: 'Direct local repo & GitHub workflows',
    hasFreeTier: true,
    freeTierSummary: 'Free Gemini access in browser & Antigravity preview',
    inrStartingPrice: 1950,
    inrDisplayPrice: 'Free / ~₹1,950 / mo (AI Pro)',
    usdDisplayPrice: 'Free; ~$20/mo (AI Pro)',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full repo + autonomous tasks',
    modelFlexibility: 'Single vendor',
    highlights: [
      'Handles multimodal inputs including architecture diagrams and UI screenshots',
      'Antigravity brings Google’s agentic coding push into Gemini AI Pro (~₹1,950/mo)',
      'Works directly across existing local files and multi-step engineering plans',
    ],
    ecosystemNote:
      'Google phased out new Gemini Code Assist Standard/Enterprise subscriptions in October 2026 in favor of Gemini AI Pro & Antigravity.',
    officialUrl: 'https://gemini.google.com',
  },
  {
    id: 'claude-code',
    name: 'Claude & Claude Code',
    provider: 'Anthropic',
    category: 'all-in-one',
    categoryLabel: 'All-in-One AI App',
    summary:
      'Widely favored for reading large codebases, executing multi-file edits, and running disciplined local terminal or IDE engineering tasks.',
    bestFor: 'Deep codebase comprehension, multi-file refactors & CLI engineering',
    setups: ['browser', 'terminal-cli', 'vscode-ide'],
    setupLabel: 'Browser, Terminal & Local IDE',
    goals: ['existing-repo', 'full-web-app', 'quick-scripts'],
    appTypes: ['website', 'mobile-app', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Local repo agent + CLI test & deploy',
    githubExport: 'Native git commits, PRs & local files',
    hasFreeTier: true,
    freeTierSummary: 'Free browser chat; Claude Code requires paid plan or API',
    inrStartingPrice: 1700,
    inrDisplayPrice: 'Free / ~₹1,700+ / mo (Pro/API)',
    usdDisplayPrice: 'Free; $20/mo (Pro) or API',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full repo + autonomous tasks',
    modelFlexibility: 'Single vendor',
    highlights: [
      'Top choice among engineers for navigating large, unfamiliar repositories',
      'Claude Code runs directly in the terminal and pairs with VS Code / JetBrains',
      'Excels at coordinated multi-file edits, tests, and architectural reasoning',
    ],
    officialUrl: 'https://claude.ai',
  },
  {
    id: 'openai-codex',
    name: 'OpenAI Codex',
    provider: 'OpenAI',
    category: 'agent-editor',
    categoryLabel: 'Local IDE & CLI Agent',
    summary:
      'Dedicated coding agent built for delegating multi-step engineering tasks seamlessly across CLI, IDE, GitHub, and cloud workflows.',
    bestFor: 'Delegating background PRs, bug fixes & multi-step repo tasks',
    setups: ['terminal-cli', 'vscode-ide', 'cloud'],
    setupLabel: 'CLI, IDE, GitHub & Cloud',
    goals: ['existing-repo', 'full-web-app'],
    appTypes: ['website', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Sandboxed cloud & local repo execution',
    githubExport: 'Direct GitHub PR creation & branch sync',
    hasFreeTier: false,
    freeTierSummary: 'Included with ChatGPT Plus / Pro / Team plans',
    inrStartingPrice: 1999,
    inrDisplayPrice: 'Included in Plus (₹1,999 / mo)',
    usdDisplayPrice: 'Included in Plus ($20/mo)',
    budgetFit: ['up-to-2000-inr'],
    repoDepth: 'Full repo + autonomous tasks',
    modelFlexibility: 'Single vendor',
    highlights: [
      'Runs isolated cloud sandboxes alongside local CLI and IDE integrations',
      'Deep GitHub workflow support for delegating refactors and test generation',
      'Included within ChatGPT Plus (₹1,999/mo in India) with usage limits',
    ],
    officialUrl: 'https://chatgpt.com/codex',
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    provider: 'GitHub / Microsoft',
    category: 'agent-editor',
    categoryLabel: 'Local IDE & CLI Agent',
    summary:
      'Deep GitHub and IDE integration combining inline code completions, multi-model chat, and agentic planning workflows.',
    bestFor: 'VS Code / JetBrains daily coding with multi-model choice & GitHub PRs',
    setups: ['vscode-ide', 'terminal-cli', 'cloud'],
    setupLabel: 'VS Code, JetBrains, CLI & GitHub',
    goals: ['existing-repo', 'quick-scripts', 'full-web-app'],
    appTypes: ['website', 'mobile-app', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Local IDE + GitHub Actions & PR agent',
    githubExport: 'Native GitHub repository workflow',
    hasFreeTier: true,
    freeTierSummary: 'Copilot Free tier (monthly completion & chat quota)',
    inrStartingPrice: 850,
    inrDisplayPrice: 'Free / ~₹850 / mo (Pro)',
    usdDisplayPrice: 'Free tier; $10/mo (Pro)',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full repo + autonomous tasks',
    modelFlexibility: 'Multi-model built-in',
    highlights: [
      'Switch between Claude, GPT, and Gemini models inside one IDE subscription',
      'Native GitHub issues, pull-request reviews, and agentic coding mode',
      'Free tier covers everyday autocomplete and light chat for students and solo devs',
    ],
    officialUrl: 'https://github.com/features/copilot',
  },
  {
    id: 'grok-build',
    name: 'Cursor / Grok Build',
    formerName: 'rebranded as Grok Build',
    provider: 'Cursor / xAI',
    category: 'agent-editor',
    categoryLabel: 'Local IDE & CLI Agent',
    summary:
      'Top AI-native local IDE agent for building features across existing files with codebase indexing, multi-file composer edits, and fast tab predictions.',
    bestFor: 'Local IDE multi-file feature building on existing codebases',
    setups: ['vscode-ide'],
    setupLabel: 'Local Desktop IDE',
    goals: ['existing-repo', 'full-web-app'],
    appTypes: ['website', 'mobile-app', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Local repo agent + terminal commands',
    githubExport: 'Full local git & GitHub workflow',
    hasFreeTier: true,
    freeTierSummary: 'Hobby free tier with limited fast completions',
    inrStartingPrice: 1700,
    inrDisplayPrice: 'Free / ~₹1,700+ / mo (Pro)',
    usdDisplayPrice: 'Free tier; ~$20/mo (Pro)',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full repo + autonomous tasks',
    modelFlexibility: 'Multi-model built-in',
    highlights: [
      'Editor-first agentic environment (referred to as Cursor and Grok Build across guides)',
      'Full repository semantic indexing and multi-file diff review inside the IDE',
      'Familiar VS Code extension and keybinding compatibility',
    ],
    ecosystemNote: 'Listed as Grok Build (formerly Cursor) in recent 2026 roundups.',
    officialUrl: 'https://cursor.com',
  },
  {
    id: 'devin-desktop',
    name: 'Devin Desktop / Devin',
    formerName: 'formerly Windsurf',
    provider: 'Cognition',
    category: 'agent-editor',
    categoryLabel: 'Local IDE & CLI Agent',
    summary:
      'Editor- and cloud-focused agentic coding environment uniting local IDE flow with autonomous cloud engineering sessions.',
    bestFor: 'Hybrid local editor + autonomous cloud task execution',
    setups: ['vscode-ide', 'cloud'],
    setupLabel: 'Desktop IDE & Cloud',
    goals: ['existing-repo', 'full-web-app'],
    appTypes: ['website', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Local IDE + cloud agent sandboxes',
    githubExport: 'GitHub PRs & local repository sync',
    hasFreeTier: true,
    freeTierSummary: 'Free desktop tier; cloud agent requires paid credits',
    inrStartingPrice: 1280,
    inrDisplayPrice: 'Free / ~₹1,280+ / mo',
    usdDisplayPrice: 'Free tier; ~$15/mo+',
    budgetFit: ['free-only', 'up-to-2000-inr'],
    repoDepth: 'Full repo + autonomous tasks',
    modelFlexibility: 'Multi-model built-in',
    highlights: [
      'Combines the former Windsurf editor experience with Devin cloud agents',
      'Maintains shared context between interactive IDE edits and background tasks',
      'Strong for migrating legacy modules and automating multi-step bug fixes',
    ],
    ecosystemNote: 'Desktop IDE formerly known as Windsurf.',
    officialUrl: 'https://devin.ai',
  },
  {
    id: 'cline',
    name: 'Cline',
    provider: 'Open Source',
    category: 'agent-editor',
    categoryLabel: 'Local IDE & CLI Agent',
    summary:
      'Popular open-source autonomous coding agent inside VS Code with transparent file diffs, terminal approval, and bring-your-own model keys.',
    bestFor: 'Configurable VS Code agent with full control over models & spend',
    setups: ['vscode-ide'],
    setupLabel: 'VS Code Extension',
    goals: ['existing-repo', 'full-web-app', 'quick-scripts'],
    appTypes: ['website', 'mobile-app', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Local repo edits + approved CLI runs',
    githubExport: 'Standard local git & GitHub workflow',
    hasFreeTier: true,
    freeTierSummary: '100% free open-source extension (BYO API or free models)',
    inrStartingPrice: 0,
    inrDisplayPrice: 'Free extension (Pay-per-API token)',
    usdDisplayPrice: 'Free extension (BYO API)',
    budgetFit: ['free-only', 'under-500-inr', 'up-to-2000-inr'],
    repoDepth: 'Full repo + autonomous tasks',
    modelFlexibility: 'Open / BYO key',
    highlights: [
      'Runs directly inside standard VS Code with step-by-step command approval',
      'Supports OpenRouter, Anthropic, Gemini, OpenAI, and local Ollama models',
      'Zero subscription lock-in—spend ₹0/$0 with free API tiers or pay strictly per token',
    ],
    officialUrl: 'https://cline.bot',
  },
  {
    id: 'opencode-openrouter',
    name: 'OpenCode & OpenRouter',
    provider: 'Open Ecosystem',
    category: 'agent-editor',
    categoryLabel: 'Local IDE & CLI Agent',
    summary:
      'Open terminal coding agent (OpenCode) paired with OpenRouter’s unified gateway for switching seamlessly across top coding models.',
    bestFor: 'Terminal-first engineers wanting open workflows & multi-model routing',
    setups: ['terminal-cli', 'cloud'],
    setupLabel: 'Terminal (CLI) & API Gateway',
    goals: ['existing-repo', 'quick-scripts'],
    appTypes: ['website', 'internal-dashboard'],
    techComfort: 'editable-code-github',
    autoDbAuthDeploy: 'Local CLI repo agent',
    githubExport: 'Standard local git & GitHub workflow',
    hasFreeTier: true,
    freeTierSummary: 'Open-source CLI + free model endpoints on OpenRouter',
    inrStartingPrice: 0,
    inrDisplayPrice: 'Free CLI + Pay-per-token (₹0+)',
    usdDisplayPrice: 'Free CLI (Pay-per-token)',
    budgetFit: ['free-only', 'under-500-inr', 'up-to-2000-inr'],
    repoDepth: 'Full repo + autonomous tasks',
    modelFlexibility: 'Open / BYO key',
    highlights: [
      'Switch between Claude, Gemini, GPT, DeepSeek, and Qwen from one API key',
      'Lightweight terminal UI built for fast git-aware multi-file edits',
      'Ideal for cost-conscious developers testing free and low-cost token budgets',
    ],
    officialUrl: 'https://openrouter.ai/apps/category/coding',
  },
];

export const REFERENCE_SOURCES: ReferenceSource[] = [
  {
    id: 'sitepoint-builders',
    title: 'Best AI App Builders',
    publisher: 'SitePoint',
    url: 'https://www.sitepoint.com/best-ai-app-builders/',
    topic: 'Prompt-to-app builders, v0, Softr & Bubble comparison',
  },
  {
    id: 'appwars-tools',
    title: 'Best AI Tools for Coding',
    publisher: 'Appwars Technologies',
    url: 'https://appwarstechnologies.com/blog/best-ai-tools-for-coding',
    topic: 'Full-stack app agents and local IDE coding tools',
  },
  {
    id: 'codexirra-platforms',
    title: 'Best AI Coding Platforms for Full-Stack Web Apps',
    publisher: 'Codexirra',
    url: 'https://codexirra.com/blogs/best-ai-coding-platforms-full-stack-web-apps',
    topic: 'Lovable, Bolt.new, Replit, Base44 & v0 architecture',
  },
  {
    id: 'hackernoon-2027',
    title: '10 Best AI App Builders',
    publisher: 'HackerNoon',
    url: 'https://hackernoon.com/10-best-ai-app-builders-for-2027',
    topic: 'No-code business app builders & visual editors',
  },
  {
    id: 'harsh-agents',
    title: 'Best AI Coding Agents 2026',
    publisher: 'Harsh Thummar',
    url: 'https://www.harshthummar.in/blog/best-ai-coding-agents-2026',
    topic: 'Google Antigravity, Cursor & Claude Code workflows',
  },
  {
    id: 'emergent-guide',
    title: 'Best AI Coding Agents (Side-by-Side Guide)',
    publisher: 'Emergent',
    url: 'https://emergent.sh/learn/best-ai-coding-agents',
    topic: 'Editor, terminal, and browser picks comparison',
  },
  {
    id: 'masai-agents',
    title: 'Best AI Agents & India Plan Breakdown',
    publisher: 'Masai School',
    url: 'https://www.masaischool.com/blog/best-ai-agents/',
    topic: 'ChatGPT Go/Plus INR pricing & Gemini agent tools',
  },
  {
    id: 'itbrew-tools',
    title: 'The Most Popular AI Coding Tools Right Now',
    publisher: 'IT Brew',
    url: 'https://www.itbrew.com/stories/the-most-popular-ai-coding-tools-right-now',
    topic: '2026 coding agent adoption & October Gemini changes',
  },
  {
    id: 'openrouter-coding',
    title: 'Top Coding Apps & Model Gateways',
    publisher: 'OpenRouter',
    url: 'https://openrouter.ai/apps/category/coding',
    topic: 'OpenCode, Cline, and multi-model routing trends',
  },
];

export interface ToolMatch {
  tool: CodingTool;
  score: number;
  reasons: string[];
  isPerfectMatch: boolean;
}

export function matchTools(
  tools: CodingTool[],
  goal: UserGoal,
  budget: BudgetTier,
  setup: SetupPreference
): ToolMatch[] {
  return tools
    .map((tool) => {
      let score = 0;
      const reasons: string[] = [];

      if (goal !== 'any') {
        if (tool.goals.includes(goal)) {
          score += 40;
          if (tool.goals[0] === goal) score += 10;
          if (goal === 'quick-scripts') {
            reasons.push('Fast turnaround for scripts & explanations');
          } else if (goal === 'full-web-app') {
            reasons.push('Built for end-to-end web app creation');
          } else if (goal === 'existing-repo') {
            reasons.push('Strong multi-file & repository context');
          }
        } else {
          score -= 25;
        }
      }

      if (budget !== 'any') {
        if (tool.budgetFit.includes(budget)) {
          score += 35;
          if (budget === 'free-only' && tool.hasFreeTier) {
            reasons.push(tool.freeTierSummary);
          } else if (budget === 'under-500-inr') {
            reasons.push(`Fits under ₹500/mo (${tool.inrDisplayPrice})`);
          } else if (budget === 'up-to-2000-inr') {
            reasons.push(`Within Pro tier range (${tool.usdDisplayPrice})`);
          }
        } else {
          score -= 30;
        }
      }

      if (setup !== 'any') {
        if (tool.setups.includes(setup)) {
          score += 35;
          if (setup === 'browser') {
            reasons.push('Runs directly in browser with zero setup');
          } else if (setup === 'vscode-ide') {
            reasons.push('Native VS Code / desktop IDE workflow');
          } else if (setup === 'terminal-cli') {
            reasons.push('First-class terminal CLI agent support');
          }
        } else {
          score -= 30;
        }
      }

      if (reasons.length === 0) {
        reasons.push(tool.bestFor);
      }

      const activeCriteria =
        (goal !== 'any' ? 1 : 0) +
        (budget !== 'any' ? 1 : 0) +
        (setup !== 'any' ? 1 : 0);

      const matchesGoal = goal === 'any' || tool.goals.includes(goal);
      const matchesBudget = budget === 'any' || tool.budgetFit.includes(budget);
      const matchesSetup = setup === 'any' || tool.setups.includes(setup);

      return {
        tool,
        score,
        reasons,
        isPerfectMatch:
          activeCriteria > 0 && matchesGoal && matchesBudget && matchesSetup,
      };
    })
    .sort((a, b) => {
      if (a.isPerfectMatch !== b.isPerfectMatch) {
        return a.isPerfectMatch ? -1 : 1;
      }
      return b.score - a.score;
    });
}

export function matchAppBuilders(
  tools: CodingTool[],
  appType: AppTypePreference,
  techComfort: TechComfortPreference,
  planPref: PlanPreference
): ToolMatch[] {
  return tools
    .map((tool) => {
      let score = 0;
      const reasons: string[] = [];

      // Prioritize true prompt-to-app & no-code app builders slightly when browsing app types
      if (tool.category === 'browser-builder' || tool.category === 'no-code-builder') {
        score += 12;
      }

      if (appType !== 'any') {
        if (tool.appTypes.includes(appType)) {
          score += 40;
          if (tool.appTypes[0] === appType) score += 10;
          if (appType === 'website') {
            reasons.push('Strong fit for websites & full-stack web apps');
          } else if (appType === 'mobile-app') {
            reasons.push('Supports mobile-ready apps or app-store wrappers');
          } else if (appType === 'internal-dashboard') {
            reasons.push('Built-in database, auth & permissions for dashboards');
          }
        } else {
          score -= 30;
        }
      }

      if (techComfort !== 'any') {
        const matchesComfort =
          tool.techComfort === 'both' || tool.techComfort === techComfort;
        if (matchesComfort) {
          score += 40;
          if (techComfort === 'zero-code') {
            reasons.push('Visual editing without touching source code');
          } else {
            reasons.push(tool.githubExport);
          }
        } else {
          score -= 35;
        }
      }

      if (planPref !== 'any') {
        if (planPref === 'free') {
          if (tool.hasFreeTier) {
            score += 30;
            reasons.push(tool.freeTierSummary);
          } else {
            score -= 35;
          }
        } else if (planPref === 'paid') {
          score += 20;
          reasons.push(`Paid tier: ${tool.usdDisplayPrice}`);
        }
      }

      if (reasons.length === 0) {
        reasons.push(tool.bestFor);
      }

      const activeCriteria =
        (appType !== 'any' ? 1 : 0) +
        (techComfort !== 'any' ? 1 : 0) +
        (planPref !== 'any' ? 1 : 0);

      const matchesAppType =
        appType === 'any' || tool.appTypes.includes(appType);
      const matchesComfort =
        techComfort === 'any' ||
        tool.techComfort === 'both' ||
        tool.techComfort === techComfort;
      const matchesPlan =
        planPref === 'any' || (planPref === 'free' ? tool.hasFreeTier : true);

      return {
        tool,
        score,
        reasons,
        isPerfectMatch:
          activeCriteria > 0 && matchesAppType && matchesComfort && matchesPlan,
      };
    })
    .sort((a, b) => {
      if (a.isPerfectMatch !== b.isPerfectMatch) {
        return a.isPerfectMatch ? -1 : 1;
      }
      return b.score - a.score;
    });
}
