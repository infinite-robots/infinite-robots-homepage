import type { LucideIcon } from "lucide-react";
import {
  AudioLines,
  Bot,
  Building2,
  Cable,
  Code,
  Cpu,
  Database,
  Eye,
  FileSearch,
  FlaskConical,
  Gauge,
  Landmark,
  Lock,
  Radar,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  SquareTerminal,
  Truck,
  Workflow,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  description: string[];
  lists: Array<{ heading: string; items: string[] }>;
};

export const SERVICES: Service[] = [
  {
    id: "agentic-development",
    title: "Agentic Development",
    icon: Bot,
    summary:
      "Production AI agents that plug into your existing stack, run multi-step workflows end to end, and hand off to your team when judgment matters.",
    description: [
      "We build AI agents that work directly inside the tools you already rely on: your CRM, ERP, inbox, document stores, and internal APIs. These aren't demos or chat wrappers. They plan, call tools, and finish real work.",
      "Every agent ships with scoped permissions, human approval where it counts, and a full trace of what it did and why.",
    ],
    lists: [
      {
        heading: "Best for",
        items: [
          "Teams buried in repetitive, multi-step work across several systems",
          "Products adding agentic features customers need to trust",
          "Operations scaling output without scaling headcount",
          "Leaders looking for a senior engineering partner, not a chatbot vendor",
        ],
      },
      {
        heading: "Examples",
        items: [
          "Inbox and ticket triage with drafted replies and routing",
          "Document intake turning statements, contracts, and forms into structured data",
          "Quote, proposal, and report generation from scattered sources",
          "CRM hygiene, enrichment, and follow-up agents",
          "Multi-agent pipelines with built-in review and approval steps",
        ],
      },
    ],
  },
  {
    id: "harness-engineering",
    title: "Harness Engineering",
    icon: Workflow,
    summary:
      "The model is the engine; the harness is everything around it. We engineer the tools, context, evals, guardrails, and observability that make agents dependable.",
    description: [
      "Most AI projects don't stall because the model is weak. They stall because nothing around it is engineered: tools are flaky, context goes stale, nothing is measured, and nobody can see why something failed.",
      "Harness engineering builds that surrounding system so your agents stay accurate, safe, affordable, and easy to debug as models and requirements evolve.",
    ],
    lists: [
      {
        heading: "Best for",
        items: [
          "AI prototypes that look great in demos but wobble in production",
          "Agents that hallucinate, loop, or cost more than expected",
          "Teams that require auditability and clear permissions around AI",
          "Organizations that want to swap or upgrade models without regressions",
        ],
      },
      {
        heading: "What's Included",
        items: [
          "Tool and MCP server design with least-privilege access",
          "Context engineering: retrieval, memory, and prompt architecture",
          "Eval suites that gate every prompt edit and model upgrade",
          "Guardrails, prompt-injection defenses, and approval workflows",
          "Tracing, cost and latency monitoring, and smart model routing",
        ],
      },
    ],
  },
  {
    id: "ai-integrations",
    title: "AI Integrations & MCP",
    icon: Cable,
    summary:
      "Connect models to your data and systems securely with MCP servers, document search, and AI features built right into the software your team already uses.",
    description: [
      "Your own data and systems are what make AI actually useful to your business. We connect them safely so models can search your knowledge, read your records, and act through clean, well-defined interfaces.",
      "We build on open standards like the Model Context Protocol, so the same integrations work across assistants, agents, and whichever model leads next year.",
    ],
    lists: [
      {
        heading: "Best for",
        items: [
          "Companies whose knowledge lives across PDFs, wikis, drives, and inboxes",
          "Teams wanting Claude, ChatGPT, or Copilot connected to internal systems",
          "SaaS products exposing their platform to customers' AI agents",
        ],
      },
      {
        heading: "What's Included",
        items: [
          "Custom MCP servers and agent-facing APIs",
          "Retrieval (RAG) over documents, databases, and tickets",
          "Internal copilots and assistants with role-based access controls",
          "Data pipelines, cleanup, and sync for AI-ready data",
          "Private and self-hosted model deployments when data can't leave your network",
        ],
      },
    ],
  },
  {
    id: "ai-engineering-enablement",
    title: "AI-Native Engineering",
    icon: SquareTerminal,
    summary:
      "Help your developers ship faster with coding agents. We set up agent-ready repos, workflows, and review loops, then pair with your team until it sticks.",
    description: [
      "Coding agents like Cursor, Claude Code, and Codex change how software gets built. The teams seeing real leverage have invested in the foundation: clear context, conventions, tooling, and safe review loops.",
      "We bring the playbook we use on our own projects and tailor it to your codebase and engineering team.",
    ],
    lists: [
      {
        heading: "Best for",
        items: [
          "Engineering teams trying AI tools without seeing measurable speedups",
          "Leaders who need AI-assisted coding to stay secure and reviewable",
          "Legacy codebases that need modernization, tests, or documentation",
        ],
      },
      {
        heading: "What's Included",
        items: [
          "Agent-ready repos with clear rules, skills, AGENTS.md, and project context",
          "MCP tooling connected to your internal systems and docs",
          "Background agents, automated code review, and eval-gated CI",
          "Security and governance policies for AI-generated code",
          "Hands-on pairing and practical training for your developers",
        ],
      },
    ],
  },
  {
    id: "custom-software",
    title: "AI-Powered Apps & Software",
    icon: Code,
    summary:
      "Custom web platforms, mobile apps, and internal tools with AI designed in from day one, built to last for years rather than get rebuilt next quarter.",
    description: [
      "Sometimes the right move is a new product or internal tool, using AI where it genuinely helps and skipping it where plain software works better. We handle architecture, UX, and delivery end to end.",
      "Native or cross-platform, cloud or on-prem, shaped around your team's real constraints.",
    ],
    lists: [
      {
        heading: "Best for",
        items: [
          "Customer-facing products with AI capabilities at the core",
          "Internal tools and dashboards for office or field teams",
          "Replacing brittle spreadsheets and manual workflows with real software",
        ],
      },
      {
        heading: "What's Included",
        items: [
          "Product strategy and UX design",
          "System architecture and cloud infrastructure",
          "Web, iOS, and Android builds with automated testing",
          "Ongoing maintenance, updates, and support plans",
        ],
      },
    ],
  },
  {
    id: "aeo",
    title: "AEO & AI-Era Growth",
    icon: Radar,
    summary:
      "Search is shifting into ChatGPT, Claude, Gemini, and Perplexity. We make sure AI assistants, and the agents acting for your customers, can find, cite, and choose you.",
    description: [
      "Your customers are asking AI assistants who to hire and what to buy, and more of them are using agents to compare options and take action. If those systems can't read and trust your site, you won't be in the answer.",
      "AEO (agent engine optimization) is SEO for the agent era: an agent-ready website, clear answer-ready content, structured data, and campaigns measured by how often AI recommends you.",
    ],
    lists: [
      {
        heading: "Best for",
        items: [
          "Businesses seeing search traffic flatten as AI answers take over",
          "Brands that want to be the direct recommendation, not a link on page two",
          "Companies getting ready for customers who research and buy through agents",
        ],
      },
      {
        heading: "What's Included",
        items: [
          "AI visibility audit across major assistants and answer engines",
          "Agent-ready website with structured data, llms.txt, and fast crawlable pages",
          "Answer-ready content, positioning, and brand messaging",
          "Agent-facing actions via MCP servers and APIs for quotes, booking, and orders",
          "AI-assisted content and campaigns tracked by share of AI answers",
        ],
      },
    ],
  },
];

export type Industry = {
  title: string;
  icon: LucideIcon;
  summary: string;
  examples: string[];
};

export const INDUSTRIES: Industry[] = [
  {
    title: "Fintech & Financial Services",
    icon: Landmark,
    summary:
      "Agents that move fast without breaking compliance, with every decision traced and every action permissioned.",
    examples: [
      "KYC and onboarding document review",
      "Transaction and reconciliation exception handling",
      "Analyst research and reporting copilots",
    ],
  },
  {
    title: "Real Estate & PropTech",
    icon: Building2,
    summary:
      "From lead to lease to close, agents that keep deals moving and get repetitive paperwork out of your team's way.",
    examples: [
      "Lead qualification and follow-up agents",
      "Lease, title, and disclosure abstraction",
      "Listing, comps, and market analysis generation",
    ],
  },
  {
    title: "Semiconductors & Advanced Materials",
    icon: Cpu,
    summary:
      "AI for the fab and the lab: thin-film growth, molecular beam epitaxy (MBE), metrology, and dense process data made searchable and actionable.",
    examples: [
      "Run-log and sensor analysis for MBE and CVD growth",
      "Recipe search and process knowledge assistants",
      "Metrology and characterization data pipelines",
    ],
  },
  {
    title: "Scientific R&D & Labs",
    icon: FlaskConical,
    summary:
      "Give researchers more time for experiments and less time wrangling paperwork, literature, and messy lab data.",
    examples: [
      "Literature and patent research agents",
      "Electronic lab notebook and LIMS integrations",
      "Experiment summaries and report drafting",
    ],
  },
  {
    title: "Legal & Professional Services",
    icon: Scale,
    summary:
      "Document-heavy work handled faster and more consistently, while senior experts review the calls that matter.",
    examples: [
      "Contract review and clause extraction",
      "Client intake and matter triage",
      "Proposal, engagement letter, and report drafting",
    ],
  },
  {
    title: "Logistics & Operations",
    icon: Truck,
    summary:
      "Agents that monitor queues, chase down exceptions, and loop your team in whenever human judgment is needed.",
    examples: [
      "Order, invoice, and bill-of-lading processing",
      "Exception monitoring and vendor follow-up",
      "Scheduling and dispatch assistance",
    ],
  },
];

export type Capability = { title: string; icon: LucideIcon; summary: string };

export const CAPABILITIES: Capability[] = [
  {
    title: "Tools & MCP",
    icon: Cable,
    summary: "Well-scoped tools and MCP servers so agents act on real systems.",
  },
  {
    title: "Context & Retrieval",
    icon: Database,
    summary:
      "RAG, memory, and prompt architecture that feed agents the right facts.",
  },
  {
    title: "Evals",
    icon: Gauge,
    summary:
      "Test suites built on your real cases so every change is measured, not guessed.",
  },
  {
    title: "Guardrails",
    icon: ShieldCheck,
    summary:
      "Validation, prompt-injection defenses, and policy checks before any action runs.",
  },
  {
    title: "Human in the Loop",
    icon: SlidersHorizontal,
    summary:
      "Approvals and clean handoffs wherever judgment, money, or customers are involved.",
  },
  {
    title: "Observability",
    icon: Eye,
    summary:
      "Traces, cost, and latency visibility for everything your agents do.",
  },
];

export const SKILLSETS: Capability[] = [
  {
    title: "Document Intelligence",
    icon: FileSearch,
    summary:
      "Accurate extraction and classification from PDFs, scans, statements, and forms.",
  },
  {
    title: "Voice Agents",
    icon: AudioLines,
    summary:
      "Real-time phone and voice assistants for intake, scheduling, and support.",
  },
  {
    title: "Private & Local Models",
    icon: Lock,
    summary:
      "Open-weight and self-hosted models when sensitive data can't leave your network.",
  },
  {
    title: "Fine-Tuning & Model Selection",
    icon: SlidersHorizontal,
    summary:
      "Choosing, tuning, and routing between models for the right mix of cost, speed, and quality.",
  },
  {
    title: "Computer Vision",
    icon: Eye,
    summary:
      "Image and video analysis for inspection, metrology, and field operations.",
  },
  {
    title: "Data Engineering",
    icon: Database,
    summary:
      "Pipelines that turn scattered, messy data into something AI can reliably use.",
  },
];

export const FAQS: Array<{ question: string; answer: string }> = [
  {
    question: "What's the difference between an AI agent and a chatbot?",
    answer:
      "A chatbot answers questions. An agent takes action: it reads your systems, calls tools, works within limits you define, and finishes multi-step tasks like processing a document, updating a record, or drafting a reply, then checks in with a human whenever it should.",
  },
  {
    question: "What is harness engineering?",
    answer:
      "The harness is everything around the model: the tools it can call, the context it sees, the guardrails it follows, the evals that prove it works, and the monitoring that tracks what it did. Harness engineering is building that surrounding system so agents hold up in production, not just in a demo.",
  },
  {
    question: "What is AEO?",
    answer:
      "AEO (agent engine optimization) makes your business easy for AI assistants and agents to find, understand, cite, and act on. It covers structured data, answer-ready content, crawler access, and agent-facing endpoints, measured by how often AI recommends you.",
  },
  {
    question: "Which AI models do you work with?",
    answer:
      "We're model-agnostic. We build with models from Anthropic, OpenAI, and Google, as well as open-weight models that run privately, choosing based on your accuracy, cost, latency, and security needs.",
  },
  {
    question: "Do we need to replace our existing systems?",
    answer:
      "Almost never. Most of our work connects AI to the tools you already use, like your CRM, ERP, document storage, and internal APIs, so your team keeps its workflow while the busywork disappears.",
  },
  {
    question: "How do you keep our data secure?",
    answer:
      "Agents get least-privilege access, sensitive actions require human approval, and every step is logged. When data can't leave your environment, we deploy private or self-hosted models.",
  },
];
