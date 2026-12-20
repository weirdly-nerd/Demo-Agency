export type ServiceItem = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  overview: string;
  problems: string[];
  capabilities: string[];
  deliverables: string[];
  technologies: string[];
  visual: "browser" | "mobile" | "dashboard" | "architecture" | "saas";
  tone: "marker" | "sky" | "grass" | "tangerine" | "grape";
};

export type WorkItem = {
  slug: string;
  title: string;
  industry: string;
  category: "Websites" | "Applications" | "Dashboards" | "SaaS" | "Experimental";
  status: string;
  description: string;
  challenge: string;
  objectives: string[];
  approach: string;
  stack: string[];
  outcome: string;
};

export type InsightItem = {
  slug: string;
  category: "Engineering" | "Design" | "Technology" | "Artificial Intelligence" | "Business";
  title: string;
  description: string;
  readingTime: string;
  date: string;
  author: string;
  sections: { heading: string; body: string }[];
};

export const BRAND = {
  name: "The Brand Concept",
  tagline: "Turning ideas into digital experiences worth remembering.",
  closing: "Thoughtfully imagined. Intentionally built.",
  statement: "Think beyond ordinary. Build beyond expectations.",
  email: "hello@thebrandconcept.studio",
  availability: "Accepting new projects — Q1",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

export const PILLARS = [
  {
    num: "01",
    title: "STRATEGY",
    body: "Understanding the problem before building the solution.",
  },
  {
    num: "02",
    title: "DESIGN",
    body: "Creating intuitive and visually distinctive experiences.",
  },
  {
    num: "03",
    title: "ENGINEERING",
    body: "Turning concepts into reliable, scalable products.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "web-development",
    number: "01",
    title: "Website Development",
    shortTitle: "Websites",
    description:
      "Digital experiences that communicate your brand, engage your audience, and convert visitors.",
    overview:
      "We design and engineer fast, accessible, editorial-grade web experiences built around your business goals and brand voice.",
    problems: [
      "Generic templates that fail to differentiate your brand",
      "Slow, bloated frontends that hurt search visibility and engagement",
      "Disconnected content workflows that make updates painful",
    ],
    capabilities: [
      "Business Websites",
      "Landing Pages",
      "E-commerce",
      "Interactive Websites",
      "Web Applications",
    ],
    deliverables: [
      "Design system & component library",
      "Responsive production codebase (Next.js / TypeScript)",
      "Technical SEO, metadata & sitemap setup",
      "Analytics, CMS wiring & deployment handoff",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    visual: "browser",
    tone: "marker",
  },
  {
    slug: "app-development",
    number: "02",
    title: "Application Development",
    shortTitle: "Apps",
    description:
      "Mobile experiences designed around your users and engineered for real-world performance.",
    overview:
      "From first MVP to cross-platform production releases, we craft mobile applications that feel tactile, responsive, and dependable.",
    problems: [
      "Clunky mobile flows that drive early user drop-off",
      "Fragmented iOS and Android codebases slowing down iteration",
      "Unreliable offline handling and slow screen transitions",
    ],
    capabilities: [
      "Android Applications",
      "iOS Applications",
      "Cross-platform Applications",
      "MVP Development",
      "Application Redesign",
    ],
    deliverables: [
      "Interactive prototypes & user flow maps",
      "Cross-platform Flutter or React Native app",
      "API integration, auth & push notifications",
      "App Store & Play Store release readiness",
    ],
    technologies: ["Flutter", "React Native", "Firebase", "TypeScript", "REST / GraphQL"],
    visual: "mobile",
    tone: "sky",
  },
  {
    slug: "dashboard-development",
    number: "03",
    title: "Dashboard Development",
    shortTitle: "Dashboards",
    description:
      "Transform complex information into intuitive interfaces that help businesses make better decisions.",
    overview:
      "We turn scattered spreadsheets and dense operational logs into clear, real-time command centers tailored to your team's workflow.",
    problems: [
      "Teams losing hours manually exporting and reconciling spreadsheets",
      "Overcrowded reporting UIs that hide critical signals",
      "Missing role-based visibility across operations and leadership",
    ],
    capabilities: [
      "Admin Dashboards",
      "Analytics Dashboards",
      "Management Systems",
      "Reporting Interfaces",
      "Business Intelligence",
    ],
    deliverables: [
      "Information architecture & KPI hierarchy",
      "Interactive charting & filterable tables",
      "Role-based access & audit logging",
      "Automated data pipelines & export tools",
    ],
    technologies: ["React", "Next.js", "PostgreSQL", "TypeScript", "Tailwind CSS"],
    visual: "dashboard",
    tone: "grass",
  },
  {
    slug: "custom-software",
    number: "04",
    title: "Custom Software Engineering",
    shortTitle: "Custom Software",
    description:
      "Purpose-built software that automates workflows, connects systems, and solves unique business problems.",
    overview:
      "When off-the-shelf tools hit their ceiling, we architect maintainable custom software, APIs, and AI-enabled automation pipelines.",
    problems: [
      "Manual repetitive tasks draining engineering and ops capacity",
      "Legacy tools that refuse to talk to modern cloud APIs",
      "Brittle scripts with zero observability or testing",
    ],
    capabilities: [
      "Backend Engineering",
      "API Development",
      "SaaS Platforms",
      "AI Integrations",
      "Business Automation",
      "System Integrations",
    ],
    deliverables: [
      "System architecture & database schema",
      "Type-safe APIs & webhook integrations",
      "LLM / RAG workflow automation modules",
      "CI/CD pipeline, tests & runbook docs",
    ],
    technologies: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Cloudflare"],
    visual: "architecture",
    tone: "tangerine",
  },
  {
    slug: "saas-development",
    number: "05",
    title: "SaaS Product Development",
    shortTitle: "SaaS",
    description:
      "End-to-end multi-tenant SaaS products engineered from concept through subscription launch.",
    overview:
      "We partner with founders and product teams to ship multi-tenant platforms with clean onboarding, billing, observability, and room to scale.",
    problems: [
      "Long MVP cycles delaying real customer feedback",
      "Multi-tenant auth and billing complexity slowing product teams",
      "Inconsistent UI patterns across growing feature surfaces",
    ],
    capabilities: [
      "Product Discovery & Scoping",
      "Multi-Tenant Architecture",
      "Subscription Billing Integration",
      "Design Systems & Onboarding",
      "Performance & Scaling",
    ],
    deliverables: [
      "Full-stack SaaS foundation with auth & RBAC",
      "Subscription billing & customer portal",
      "Admin console & usage analytics hooks",
      "Cloud deployment & monitoring setup",
    ],
    technologies: ["Next.js", "Supabase", "PostgreSQL", "Vercel", "Cloudflare"],
    visual: "saas",
    tone: "grape",
  },
];

export const PRINCIPLES = [
  {
    num: "01",
    title: "PURPOSE BEFORE PIXELS",
    body: "Every project starts with understanding the actual business problem.",
  },
  {
    num: "02",
    title: "DESIGN WITH INTENTION",
    body: "We create experiences that balance aesthetics and usability.",
  },
  {
    num: "03",
    title: "ENGINEERING THAT SCALES",
    body: "We prioritize maintainability, performance, and reliable architecture.",
  },
  {
    num: "04",
    title: "OWNERSHIP THROUGH EXECUTION",
    body: "We take responsibility from discovery to deployment.",
  },
];

export const PROCESS_STAGES = [
  {
    num: "01",
    title: "DISCOVER",
    description: "Understand the business, requirements, and objectives.",
    deliverables: ["Stakeholder interviews", "Problem framing brief", "Feasibility notes"],
  },
  {
    num: "02",
    title: "STRATEGIZE",
    description: "Define scope, architecture, and execution roadmap.",
    deliverables: ["Technical architecture", "Milestone roadmap", "Risk & scope matrix"],
  },
  {
    num: "03",
    title: "DESIGN",
    description: "Build wireframes, prototypes, and interface systems.",
    deliverables: ["Wireframes & flows", "Design token system", "Interactive prototype"],
  },
  {
    num: "04",
    title: "DEVELOP",
    description: "Engineer, integrate, and test the product.",
    deliverables: ["Production codebase", "API & data integrations", "QA & performance checks"],
  },
  {
    num: "05",
    title: "DELIVER",
    description: "Deploy, optimize, and prepare the product for real-world usage.",
    deliverables: ["Production launch", "SEO & monitoring setup", "Documentation & handoff"],
  },
];

export const TECH_ECOSYSTEM = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "Flutter", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "TypeScript", "PostgreSQL", "Firebase"],
  },
  {
    category: "Infrastructure",
    items: ["Cloudflare", "Supabase", "Docker", "Vercel"],
  },
  {
    category: "AI & Automation",
    items: ["LLM Integrations", "AI Agents", "RAG Systems", "Workflow Automation"],
  },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    slug: "paper-press-editorial",
    title: "Paper Press Editorial System",
    industry: "Publishing / Creative Studio",
    category: "Websites",
    status: "Experimental Concept",
    description:
      "A tactile scroll-printed digital monograph exploring deterministic ink typography and editorial pacing on the web.",
    challenge:
      "Modern agency portfolios often blur into identical dark-mode grids. The goal was to design a reading experience that feels physically produced.",
    objectives: [
      "Pair editorial hierarchy with accessible semantic HTML",
      "Keep motion calm, scroll-driven, and reduced-motion safe",
      "Support light and dark themes cleanly from one token layer",
    ],
    approach:
      "Built on a shared design token sheet, container-responsive sections, and a fixed thermal-printer viewport shell that reveals content smoothly on scroll.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Looseleaf UI"],
    outcome: "Concept prototype demonstrating physical scroll storytelling and token-driven theming.",
  },
  {
    slug: "ops-ledger-command",
    title: "OpsLedger BI Console",
    industry: "Operations / Analytics",
    category: "Dashboards",
    status: "Experimental Concept",
    description:
      "An executive reporting interface designed to turn dense operational tables into calm, scannable daily summaries.",
    challenge:
      "Operational leads needed a single view highlighting status shifts, funnel drop-offs, and priority queues without spreadsheet exports.",
    objectives: [
      "Establish clear typographic hierarchy for numeric telemetry",
      "Keep chart palettes legible in both light and dark modes",
      "Design reusable data table and stat-card patterns",
    ],
    approach:
      "Structured around Looseleaf's analytics dashboard block with crisp tabular figures, clean separation rules, and focused drill-down paths.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Looseleaf Charts"],
    outcome: "Reference dashboard blueprint ready to wire to live PostgreSQL or Supabase data sources.",
  },
  {
    slug: "fieldnote-companion",
    title: "Fieldnote Mobile Companion",
    industry: "Productivity",
    category: "Applications",
    status: "Experimental Concept",
    description:
      "A distraction-free mobile capture concept for founders and product teams reviewing tasks, sprints, and launch notes on the go.",
    challenge:
      "Most mobile productivity apps overwhelm small teams with nested menus instead of putting today's priorities one thumb-tap away.",
    objectives: [
      "Prioritize single-handed navigation and readable typography",
      "Design forgiving offline capture states",
      "Unify web and mobile design tokens",
    ],
    approach:
      "Mapped the core capture, triage, and review loop into clean mobile views anchored by generous whitespace and clear action states.",
    stack: ["Flutter", "TypeScript", "Firebase", "Design Tokens"],
    outcome: "Interactive concept flow illustrating cross-platform product thinking.",
  },
  {
    slug: "relay-automation-core",
    title: "Relay SaaS Workflow Hub",
    industry: "B2B SaaS / Automation",
    category: "SaaS",
    status: "Experimental Concept",
    description:
      "A modular SaaS workspace concept uniting client onboarding, LLM-assisted triage, and structured webhook orchestration.",
    challenge:
      "Small service agencies juggle inquiries across email, chat, and spreadsheets before a project even starts.",
    objectives: [
      "Centralize inquiry validation and lead lifecycle states",
      "Create transparent status progression from New to Won",
      "Keep architecture clean for future billing and auth integrations",
    ],
    approach:
      "Designed a clean modular state workflow separating public intake forms from the internal /studio management interface.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Cloudflare", "AI Integrations"],
    outcome: "Architectural SaaS blueprint aligning intake UX with internal agency operations.",
  },
];

export const INSIGHTS: InsightItem[] = [
  {
    slug: "purpose-before-pixels",
    category: "Design",
    title: "Purpose Before Pixels: Why Strategy Saves Engineering Time",
    description:
      "How a concise discovery phase prevents expensive rewrites, aligns stakeholders, and leads to calmer interfaces.",
    readingTime: "4 min read",
    date: "Dec 2026",
    author: "The Brand Concept",
    sections: [
      {
        heading: "Start with the real constraint",
        body: "Most software projects drift not because of poor coding, but because the team solved a surface symptom instead of the underlying workflow bottleneck. Spending the first week writing clear problem statements, user goals, and non-goals pays back throughout delivery.",
      },
      {
        heading: "Interfaces are decisions made visible",
        body: "Every button, tab, and navigation link adds cognitive weight. When design follows strategy, empty space becomes an asset and the remaining controls feel obvious without needing tooltips or tours.",
      },
      {
        heading: "Document before scaling",
        body: "A lightweight token sheet and component contract lets designers and engineers work from the same vocabulary, cutting review cycles and keeping dark and light themes consistent.",
      },
    ],
  },
  {
    slug: "token-driven-design-systems",
    category: "Engineering",
    title: "Building Maintainable Interfaces With Token-Driven Systems",
    description:
      "Practical patterns for sharing colors, spacing, typography, and motion tokens across web apps and internal dashboards.",
    readingTime: "5 min read",
    date: "Dec 2026",
    author: "The Brand Concept",
    sections: [
      {
        heading: "Centralize decisions once",
        body: "Hardcoded hex colors and arbitrary paddings multiply fast across multi-page sites. Semantic tokens such as --background, --foreground, --accent, and --border let you evolve an entire product from one file.",
      },
      {
        heading: "Respect accessibility and motion",
        body: "Good systems bake contrast checks, focus rings, keyboard navigation, and prefers-reduced-motion handling directly into the primitive components so every new page inherits them automatically.",
      },
    ],
  },
  {
    slug: "practical-ai-workflows",
    category: "Artificial Intelligence",
    title: "Practical AI Integrations That Actually Help Teams",
    description:
      "Moving past novelty chat widgets toward reliable classification, RAG retrieval, and structured workflow automation.",
    readingTime: "6 min read",
    date: "Dec 2026",
    author: "The Brand Concept",
    sections: [
      {
        heading: "Automate the boring glue work",
        body: "The highest-leverage AI integrations rarely shout for attention. They summarize incoming project briefs, categorize support threads, draft structured follow-ups, and connect documents with search.",
      },
      {
        heading: "Keep humans in the loop",
        body: "Every automated action should have clear auditability, fallback states when an API times out, and a simple path for a team member to review or override the output.",
      },
    ],
  },
];

export const ENGAGEMENT_MODELS = [
  {
    name: "Fixed-Scope Project",
    subtitle: "Clear brief, defined milestones, ship ready.",
    points: [
      "Defined discovery & architecture spec",
      "Transparent milestone delivery schedule",
      "Full source code & documentation handoff",
    ],
    cta: "Scope a project",
  },
  {
    name: "Product Partnership",
    subtitle: "Dedicated design + engineering iteration.",
    points: [
      "Ongoing design system & feature sprints",
      "Direct communication with builders",
      "Architecture & performance stewardship",
    ],
    cta: "Start a partnership",
  },
  {
    name: "Ongoing Maintenance",
    subtitle: "Keep your product fast, secure, and evolving.",
    points: [
      "Dependency, SEO & security updates",
      "Bug fixes & incremental UX polish",
      "Analytics & uptime check-ins",
    ],
    cta: "Talk maintenance",
  },
];

export const FAQS = [
  {
    q: "How do we start a project with The Brand Concept?",
    a: "Send us a short brief through the contact page describing your idea, goals, and rough timeline. We review every inquiry and respond with a suggested next step.",
  },
  {
    q: "Do you handle both design and engineering?",
    a: "Yes. We pair strategy, UI/UX design systems, frontend engineering, backend APIs, and deployment so your product ships with one cohesive vision.",
  },
  {
    q: "Can you redesign an existing website or app?",
    a: "Yes. We audit the current experience, keep what works, establish a clean token-based design system, and rebuild or incrementally migrate the product.",
  },
  {
    q: "Do you work with startups and established businesses?",
    a: "Yes. From early MVPs and brand launches to internal BI dashboards and custom workflow automation, we tailor the engagement model to the stage of your team.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes clean handoff documentation. If you want ongoing updates, new features, or technical care, we offer maintenance partnerships.",
  },
];
