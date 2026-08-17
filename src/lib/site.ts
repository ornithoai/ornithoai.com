/**
 * Single source of truth for company details, services and product copy.
 * Everything here is lifted from the official ORNITHOAI brand collateral.
 */

export const site = {
  name: "ORNITHOAI",
  legalName: "ORNITHOAI Soft Tech Private Limited",
  tagline: "Turning Innovative Ideas Into Digital Success",
  description:
    "ORNITHOAI Soft Tech Pvt Ltd is a Hyderabad-based AI product studio. We build web and mobile applications with AI built in, add AI to software you already run, and host and support the result on Azure.",
  url: "https://www.ornithoai.com",
  email: "info@ornithoai.com",
  phone: "+91 89789 64747",
  phoneHref: "+918978964747",
  address: {
    line1: "2nd Floor, 7-895/A, Subhash Nagar",
    line2: "IDA Jeedimetla",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500055",
    country: "India",
  },
} as const;

export const addressLines = [
  site.address.line1,
  site.address.line2,
  `${site.address.city}, ${site.address.state} ${site.address.postalCode}`,
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/ai-solutions", label: "AI Solutions" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/**
 * The three shapes an engagement takes. This is the first thing a visitor
 * should be able to place themselves in.
 */
export const engagements = [
  {
    title: "Add AI to what you already run",
    icon: "plug",
    blurb:
      "You have a working product. We layer AI into it — an assistant over your data, document extraction, smart search, automated triage — without a rewrite and without downtime.",
    points: [
      "Audit of your current stack and data",
      "AI features shipped behind your existing login",
      "Integrates with the database and APIs you already have",
      "Rollout behind feature flags, so you can switch it off",
    ],
  },
  {
    title: "Build it new, AI-native",
    icon: "rocket",
    blurb:
      "A web app, a mobile app, or both — designed from the first sketch around what AI makes possible, not bolted on afterwards.",
    points: [
      "Web apps in Next.js and React",
      "Android and iOS from a single codebase",
      "AI agents and automation in the core flows",
      "Design, build, launch and app-store release",
    ],
  },
  {
    title: "Run and support it",
    icon: "cloud",
    blurb:
      "Hosting, domains, deployments and monitoring on Azure — so the thing we build keeps running and keeps improving after launch.",
    points: [
      "Azure hosting, domains and SSL",
      "CI/CD from your GitHub repository",
      "Monitoring, backups and disaster recovery",
      "24×7 support for live systems",
    ],
  },
] as const;

/** What we actually build with AI, in plain terms. */
export const aiCapabilities = [
  {
    title: "AI agents",
    icon: "workflow",
    blurb:
      "Software that does the work rather than just answering: reads the ticket, checks the system, drafts the reply, updates the record — with a human approving anything that matters.",
  },
  {
    title: "Multi-agent workflows",
    icon: "ai",
    blurb:
      "Several specialised agents working a process end to end, each handling the step it is good at and handing off to the next.",
  },
  {
    title: "Chat over your own data",
    icon: "database",
    blurb:
      "Retrieval-augmented generation across your documents, policies and records, so answers cite your material instead of guessing.",
  },
  {
    title: "Document & image understanding",
    icon: "exam",
    blurb:
      "Pull structured fields out of invoices, forms, IDs and scans. OCR, classification and validation, wired into your existing workflow.",
  },
  {
    title: "Predictive models",
    icon: "model",
    blurb:
      "Classic ML where classic ML wins — demand forecasting, churn and risk scoring, anomaly detection — trained on your own history.",
  },
  {
    title: "Speech & voice",
    icon: "phone",
    blurb:
      "Transcription, call summaries and voice interfaces, including Indian-language support where the models allow it.",
  },
  {
    title: "Evaluation & guardrails",
    icon: "shield",
    blurb:
      "Test sets, output scoring and human review built in from the start, because an AI feature you cannot measure is one you cannot trust.",
  },
  {
    title: "Private & on-premise AI",
    icon: "fees",
    blurb:
      "Open-weight models self-hosted on your own infrastructure when data cannot leave your network for regulatory reasons.",
  },
] as const;

/**
 * Model families we build on. Deliberately listed as families rather than
 * version numbers — specific versions date fast on a marketing page, and the
 * right one is chosen per project on cost, latency and privacy.
 */
export const aiModels = [
  {
    name: "Claude",
    vendor: "Anthropic",
    use: "Long-context reasoning, agentic workflows and code generation",
  },
  {
    name: "GPT",
    vendor: "OpenAI",
    use: "General reasoning, tool calling and structured output",
  },
  {
    name: "Gemini",
    vendor: "Google",
    use: "Multimodal work across text, image and video",
  },
  {
    name: "Llama",
    vendor: "Meta",
    use: "Open-weight, self-hosted deployments where data must stay in your network",
  },
  {
    name: "Mistral",
    vendor: "Mistral AI",
    use: "Efficient open-weight models for cost-sensitive, high-volume tasks",
  },
  {
    name: "Whisper",
    vendor: "OpenAI",
    use: "Speech-to-text and transcription",
  },
  {
    name: "Embedding models",
    vendor: "Multiple",
    use: "Semantic search and retrieval over your own content",
  },
  {
    name: "Diffusion models",
    vendor: "Stability, others",
    use: "Image generation and editing inside product workflows",
  },
] as const;

/**
 * The stack, grouped the way an evaluating client reads it. Each entry carries
 * its brand colour and a link to the official docs — a visitor checking whether
 * we are current can click straight through.
 */
export const techStack = [
  {
    group: "Frontend",
    icon: "code",
    items: [
      { name: "Next.js", url: "https://nextjs.org/", color: "#FFFFFF" },
      { name: "React", url: "https://react.dev/", color: "#61DAFB" },
      { name: "TypeScript", url: "https://www.typescriptlang.org/", color: "#3178C6" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com/", color: "#06B6D4" },
    ],
  },
  {
    group: "Mobile",
    icon: "mobile",
    items: [
      { name: "React Native", url: "https://reactnative.dev/", color: "#61DAFB" },
      { name: "Android", url: "https://developer.android.com/", color: "#3DDC84" },
      { name: "iOS", url: "https://developer.apple.com/ios/", color: "#FFFFFF" },
    ],
  },
  {
    group: "Backend",
    icon: "workflow",
    items: [
      { name: "Python", url: "https://www.python.org/", color: "#3776AB" },
      { name: "FastAPI", url: "https://fastapi.tiangolo.com/", color: "#009688" },
      { name: "Node.js", url: "https://nodejs.org/en", color: "#68A063" },
      { name: "REST APIs", color: "#94A3B8" },
    ],
  },
  {
    group: "Data",
    icon: "database",
    items: [
      { name: "PostgreSQL", url: "https://www.postgresql.org/", color: "#4169E1" },
      { name: "pgvector", url: "https://github.com/pgvector/pgvector", color: "#4169E1" },
      { name: "Redis", url: "https://redis.io/", color: "#DC382D" },
      { name: "Blob storage", color: "#0078D4" },
    ],
  },
  {
    group: "Cloud & DevOps",
    icon: "cloud",
    items: [
      { name: "Microsoft Azure", url: "https://azure.microsoft.com/", color: "#0078D4" },
      { name: "Docker", url: "https://www.docker.com/", color: "#2496ED" },
      { name: "GitHub Actions", url: "https://github.com/features/actions", color: "#FFFFFF" },
      { name: "CI/CD pipelines", color: "#94A3B8" },
    ],
  },
  {
    group: "AI tooling",
    icon: "model",
    items: [
      { name: "Model APIs", color: "#22D3EE" },
      { name: "RAG pipelines", color: "#2F6BFF" },
      { name: "Vector search", color: "#8B2FE8" },
      { name: "Evaluation harnesses", color: "#FFC93C" },
    ],
  },
] as const;

/**
 * Products we ship as our own software, as opposed to client work.
 * `external` is the live product site a visitor can go and explore.
 */
export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  external: string;
  status: "live" | "coming-soon";
  icon: string;
};

export const products: Product[] = [
  {
    slug: "heyschoolai",
    name: "HeySchoolAI",
    category: "AI school management",
    tagline: "Run your entire school. Then just ask.",
    summary:
      "Students, staff, attendance, fees, exams, timetable and transport in one platform — with a Copilot that answers questions about your school in plain English.",
    external: "https://qa.heyschoolai.com/",
    status: "live",
    icon: "school",
  },
];

/** Headline numbers shown on the HeySchoolAI product page. */
export const heySchoolStats = [
  { value: "25", label: "Connected modules" },
  { value: "9", label: "Places AI does the work" },
  { value: "8", label: "Roles, scoped precisely" },
  { value: "1", label: "Login for the whole school" },
];

export const heySchoolBadges = [
  "Multi-tenant",
  "Tenant-isolated",
  "Built for Indian schools",
  "CBSE & State boards",
];

/** Where the AI actually does work, rather than just answering. */
export const heySchoolAiFeatures = [
  {
    title: "AI question papers",
    icon: "exam",
    blurb:
      "Upload your syllabus and get a blueprint-balanced paper back — sections, marks and a citation on every question.",
  },
  {
    title: "Morning briefing",
    icon: "clock",
    blurb:
      "What needs attention today, surfaced before you ask: attendance dips, fee follow-ups, open issues.",
  },
  {
    title: "AI data migration",
    icon: "database",
    blurb:
      "Photograph an old paper register and the AI maps it into the right fields, with a preview before anything is saved.",
  },
  {
    title: "Auto timetable",
    icon: "workflow",
    blurb:
      "Conflict-free timetables generated across teacher assignments and rooms — then adjustable by hand.",
  },
];

/** The Copilot, and the guarantees around it. */
export const heySchoolCopilot = {
  title: "Ask your school anything",
  blurb:
    "It reads your live records — attendance, fees, marks, timetable — and answers instantly. No menus, no exports.",
  guarantees: [
    { label: "Grounded", detail: "answers come from your own data" },
    { label: "Scoped", detail: "tenant and role aware" },
    { label: "Safe", detail: "read-only" },
  ],
  examples: [
    "Show me Class 8's attendance for today.",
    "Who teaches Science in Class 7?",
    "Which classes have fees pending above ₹50,000?",
    "Show me Mrs. Nair's timetable for Monday.",
    "Generate a 40-mark Science paper for Class 7.",
  ],
};

/** All 25 modules, grouped the way the product presents them. */
export const heySchoolModuleGroups = [
  {
    group: "People & Admissions",
    icon: "parent",
    modules: [
      { name: "Enquiries", detail: "Tracked to admission" },
      { name: "Students", detail: "360° profile per child" },
      { name: "Teachers & Staff", detail: "Directory and payroll master" },
      { name: "Roles & Access", detail: "Eight scoped roles" },
    ],
  },
  {
    group: "Academics & Teaching",
    icon: "school",
    modules: [
      { name: "Academics hub", detail: "Calendar, classes, subjects" },
      { name: "Timetable", detail: "Conflict-free, auto-generated" },
      { name: "Syllabus Library", detail: "Curriculum structured once" },
      { name: "Syllabus Tracking", detail: "How much is actually taught" },
      { name: "Teacher Workspace", detail: "Schedule, marks, homework" },
    ],
  },
  {
    group: "Attendance & Identity",
    icon: "attendance",
    modules: [
      { name: "Attendance", detail: "Marked once, everywhere" },
      { name: "Identity & ID Cards", detail: "Design, issue, verify" },
      { name: "Scan Station", detail: "Any phone is a gate scanner" },
      { name: "Card Ordering", detail: "Print orders end to end · coming soon" },
    ],
  },
  {
    group: "Examinations",
    icon: "exam",
    modules: [
      { name: "Examination Centre", detail: "Datesheet to hall ticket" },
      { name: "Marks & Report Cards", detail: "Entered once, generated" },
      { name: "AI Question Papers", detail: "From your own syllabus" },
    ],
  },
  {
    group: "Finance & Operations",
    icon: "fees",
    modules: [
      { name: "Finance & Accounts", detail: "Twelve modules, one ledger" },
      { name: "Inventory", detail: "Stock in, stock out" },
      { name: "Approvals", detail: "One inbox for decisions" },
      { name: "Transport", detail: "Buses and routes, live" },
    ],
  },
  {
    group: "Leadership & AI",
    icon: "ai",
    modules: [
      { name: "Command Centre", detail: "The school on one screen" },
      { name: "Ask AI", detail: "Answers from live data" },
      { name: "Group Cockpit", detail: "Every branch, side by side" },
      { name: "Data Import", detail: "AI brings your old data" },
      { name: "Parent App", detail: "The school in a pocket" },
    ],
  },
];

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  detail: string;
  points: string[];
  icon: string;
};

export const services: Service[] = [
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    blurb: "AI agents, retrieval and automation — built new or added to what you already run.",
    detail:
      "The core of what we do. AI agents that complete multi-step work, assistants that answer from your own documents, and models that read the invoices and forms your team currently keys in by hand. We build it into a new product or retrofit it into your existing one.",
    points: [
      "AI agents and multi-agent workflows",
      "Chat and search over your own data (RAG)",
      "Document, image and speech understanding",
      "Predictive models, evaluation and guardrails",
    ],
    icon: "ai",
  },
  {
    slug: "application-development",
    title: "Application Development",
    blurb: "Web and mobile applications — designed, built, hosted and supported.",
    detail:
      "Customer portals, internal dashboards and mobile apps, built in Next.js, React Native and Python. We take it from wireframe to app store, host it on Azure with deployments straight from your GitHub repository, and stay on afterwards to keep it running.",
    points: [
      "Web apps in Next.js, React and TypeScript",
      "Android and iOS from one React Native codebase",
      "UI/UX design, from wireframes to a design system",
      "Azure hosting, domains, CI/CD and 24×7 support",
    ],
    icon: "code",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    blurb: "Result-driven marketing to boost visibility, leads and growth.",
    detail:
      "Campaigns measured against pipeline, not impressions — SEO, paid and social working together, with reporting that ties spend back to revenue.",
    points: [
      "SEO and content strategy",
      "Paid search and social campaigns",
      "Marketing automation and email",
      "Analytics dashboards and attribution",
    ],
    icon: "megaphone",
  },
];

export const stats = [
  { value: "100+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "24×7", label: "Support" },
  { value: "20+", label: "ERP Modules" },
];

export const trustBadges = ["Secure & Reliable", "Global Delivery", "24×7 Support"];

/** Headline modules called out on the Smart School ERP collateral. */
export const erpHighlights = [
  { title: "Attendance", blurb: "Biometric and app-based attendance for students and staff.", icon: "attendance" },
  { title: "Examination", blurb: "Exam scheduling, grading, report cards and result publishing.", icon: "exam" },
  { title: "Transport", blurb: "Route planning, vehicle tracking and pickup notifications.", icon: "transport" },
  { title: "Fees", blurb: "Online collection, receipts, dues tracking and reconciliation.", icon: "fees" },
  { title: "Parent App", blurb: "Live updates on attendance, homework, results and fees.", icon: "parent" },
  { title: "Staff App", blurb: "Timetables, leave, payroll and classroom tools in one place.", icon: "staff" },
];

/** The full module list — the "20+ modules" claim, itemised. */
export const erpModules = [
  "Admissions & Enquiry",
  "Student Information",
  "Attendance",
  "Timetable & Scheduling",
  "Examination & Grading",
  "Report Cards",
  "Fee Management",
  "Accounting & Payroll",
  "Transport & GPS Tracking",
  "Hostel Management",
  "Library Management",
  "Inventory & Assets",
  "Homework & Assignments",
  "Online Classes",
  "Study Material",
  "Certificates & ID Cards",
  "SMS, Email & Push Alerts",
  "Parent Portal & App",
  "Staff Portal & App",
  "HR & Leave Management",
  "Visitor & Gate Pass",
  "Analytics & Reports",
];

export const processSteps = [
  {
    title: "Discover",
    blurb: "We map your process, users and constraints before a line of code is written.",
  },
  {
    title: "Design",
    blurb: "Wireframes and prototypes so you can react to the real thing, not a spec document.",
  },
  {
    title: "Build",
    blurb: "Short iterations with working software you can review at the end of each one.",
  },
  {
    title: "Support",
    blurb: "Launch, monitor and improve — with 24×7 support once you're live.",
  },
];

export const values = [
  {
    title: "Industry-focused",
    blurb:
      "We build for how your industry actually operates rather than bending your process to fit generic software.",
  },
  {
    title: "Measurable results",
    blurb:
      "Every engagement is tied to outcomes we can point at — hours saved, reach gained, revenue moved.",
  },
  {
    title: "Built to last",
    blurb:
      "Secure, documented and maintainable systems, so the thing we hand over keeps working long after launch.",
  },
  {
    title: "Always available",
    blurb:
      "An experienced in-house team and 24×7 support, so you are never waiting on a queue when it matters.",
  },
  {
    title: "Straight answers",
    blurb:
      "If AI is the wrong tool, or the timeline you have in mind is not realistic, we say so before you sign — not three months in.",
  },
];
