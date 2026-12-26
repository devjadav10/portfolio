export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  title: string;
  subtitle: string;
  slug: string;
  liveLink: string | null;
  github: string | null;
  reportLink?: string | null;
  reportLabel?: string | null;
  description: string;
  image: string | null;
  timeline: string;
  tools: string[];
  metrics?: ProjectMetric[];
  content: string;
}

export const projects: Project[] = [
  {
    title: "Zime.ai",
    subtitle: "Zime Live Coach, CRM Preview & Sync Pipelines",
    slug: "zime-ai-infrastructure",
    liveLink: null,
    github: null,
    reportLink: "/impact",
    reportLabel: "View Q3–Q4 Impact Report",
    description:
      "Owning Zime Live Coach, self-serve CRM Update Preview, and core sync pipelines across 21 CRMs (Salesforce, HubSpot, Attio).",
    image: "/images/Zime.webp",
    timeline: "July 2026 - Present",
    tools: ["Next.js", "Node.js", "Java", "TypeScript", "AWS SQS", "PostgreSQL", "Docker", "Recall.ai"],
    metrics: [
      { value: "99.0%", label: "CRM Sync Health" },
      { value: "15,190", label: "Deals Synced / 1 Day" },
      { value: "-99%", label: "Queue Cost Cut" },
    ],
    content:
      "Took over Zime Live Coach, a bot-free real-time call coaching app powered by CRM context, from an internal POC. Improved performance, UI/UX, and client-ready workflows to ship production rollouts to 2 clients with 274 calls logged since October. Also built a self-serve CRM Update Preview feature for admins and sales reps, adding pre-flight config validation and in-app visibility into CRM writebacks to replace a manual script-based CS workflow.\n\nAutomated CRM deal-stage rename propagation across historical deals and calls, replacing an 11-day manual cleanup workflow (1,782 records) with same-day automated syncing that updated 15,190 deals in 1 day. Stabilized core sync and writeback pipelines across 21 CRMs (20+ customer orgs on Salesforce, HubSpot, and Attio), scaling ingestion from 1.07M to 1.33M records (+15% daily call volume) while cutting missed CRM updates from 1,085 to 79 (89.5% to 99.0% health) and lifting delivery from 12 to 29 features per quarter.\n\nOn the infrastructure side, migrated sync messaging queues from RabbitMQ to AWS SQS for a 99% queue cost reduction, and built a call-ingestion POC that supported negotiating a 40% vendor discount with Recall.ai.",
  },
  {
    title: "KFintech XAlt",
    subtitle: "Financial Platforms & HNI Investor Systems",
    slug: "kfintech-xalt",
    liveLink: null,
    github: null,
    description:
      "Full-stack financial modules handling critical fund flows and millions of transactions for hundreds of thousands of HNI investors.",
    image: "/images/Xalt.png",
    timeline: "January 2024 - July 2026",
    tools: ["ReactJS", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Docker", "AWS", "Git"],
    metrics: [
      { value: "-83%", label: "Initial Load Time" },
      { value: "-55%", label: "Bug Turnaround" },
      { value: "Millions", label: "HNI Transactions" },
    ],
    content:
      "Built full-stack components across Investor and Client Onboarding and core HNI financial platforms, shipping modules that process millions of transactions for hundreds of thousands of investors. Implemented fund decimal logic and payment tracking via Credit Marking while working closely with Product, BA, and QA teams.\n\nCut initial application load time by 83% through performance profiling, frontend component optimization, and deep code refactoring. Resolved critical SIT/UAT bugs to reduce bug turnaround time by 55%, improved test coverage across the platform, and mentored junior developers and interns through onboarding and PR reviews.",
  },
  {
    title: "Roommit",
    subtitle: "Flat & Flatmate Matching Platform",
    slug: "roommit-platform",
    liveLink: "https://roommit.com",
    github: null,
    description:
      "Startup web platform helping users find compatible flatmates through real-time swipe-based matching.",
    image: "/images/roommit.png",
    timeline: "August 2025 - January 2026",
    tools: ["Next.js", "TypeScript", "WebSockets", "Tailwind CSS", "Python", "PostgreSQL", "AWS", "Git"],
    metrics: [
      { value: "Real-time", label: "WebSocket Matching" },
      { value: "0 to 1", label: "Frontend Ownership" },
      { value: "Python", label: "Matching Engine" },
    ],
    content:
      "Directed frontend development from ideation to launch, building a reusable component architecture in Next.js and Tailwind CSS. Implemented real-time swipe and matching interactions using WebSockets.\n\nCollaborated on backend architecture and matching algorithms in Python, covering APIs, hosting, and end-to-end system flow. Mentored interns during early development and set up frontend standards for long-term maintainability.",
  },
  {
    title: "Autonomous Job Hunter",
    subtitle: "AI Workflow Automation & Integration",
    slug: "ai-job-agent",
    liveLink: null,
    github: null,
    description:
      "A self-hosted AI automation pipeline that evaluates job postings against my resume, scores them for fit, and pushes real-time alerts to my phone.",
    image: "/images/job-hunter.webp",
    timeline: "2026",
    tools: ["n8n", "LLM APIs", "Webhooks", "Next.js", "REST APIs", "Automation"],
    metrics: [
      { value: "n8n", label: "Pipeline Orchestration" },
      { value: "LLM", label: "JD Fit Scoring" },
      { value: "Instant", label: "Webhook Alerts" },
    ],
    content:
      "Built a custom automation pipeline to engineer myself out of the manual job hunt. Using n8n, I designed a workflow that ingests new job postings, feeds the data to an LLM alongside my resume and private context, and scores each role against SDE2 engineering criteria.\n\nWhen a posting crosses the match threshold, the workflow uses webhooks to push a real-time notification to my phone with targeted resume suggestions for that JD.",
  },
];
