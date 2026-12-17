export const WHAT_WE_BUILD_CARDS = [
  {
    id: "ai-copilots",
    icon: "sparkles",
    iconBoxClass:
      "bg-purple-50 border-purple-200/80 text-brand-violet dark:bg-purple-500/15 dark:border-purple-500/30 dark:text-purple-300",
    title: "AI Applications & Copilots",
    description:
      "Private RAG assistants trained on your enterprise docs, automated invoice OCR pipelines, and WhatsApp/web AI agents.",
    previewType: "chat",
    preview: {
      prompt: "Summarize Q4 vendor contracts & SLA risks?",
      reply: "✓ 42 contracts parsed. 3 renewals due in 14 days.",
    },
    tags: ["Python RAG", "Gemini / OpenAI"],
  },
  {
    id: "flutter-apps",
    icon: "smartphone",
    iconBoxClass:
      "bg-rose-50 border-rose-200/80 text-brand-coral dark:bg-rose-500/15 dark:border-rose-500/30 dark:text-rose-300",
    title: "Flutter iOS & Android Apps",
    description:
      "60fps cross-platform consumer and field-force apps with offline local sync, biometric login, UPI/Stripe payments, and store publishing.",
    previewType: "status",
    preview: {
      title: "Pharma360 Field App",
      subtitle: "Offline SQLite Sync · Biometric SSO",
      badge: "4.9★ Live",
      badgeClass:
        "bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300",
    },
    tags: ["Flutter", "iOS & Android"],
  },
  {
    id: "web-saas",
    icon: "globe",
    iconBoxClass:
      "bg-indigo-50 border-indigo-200/80 text-brand-navy dark:bg-indigo-500/15 dark:border-indigo-500/30 dark:text-indigo-300",
    title: "Web Applications & SaaS",
    description:
      "Multi-tenant SaaS products, customer portals, and executive analytics dashboards built with React, Next.js, and Node.js.",
    previewType: "kpis",
    preview: [
      { value: "99.9%", label: "Uptime", valueClass: "text-brand-ink dark:text-white" },
      { value: "RBAC", label: "Multi-Tenant", valueClass: "text-brand-violet dark:text-purple-300" },
      { value: "<0.8s", label: "Page Load", valueClass: "text-emerald-600 dark:text-emerald-400" },
    ],
    tags: ["Next.js", "PostgreSQL"],
  },
  {
    id: "medical-crm",
    icon: "activity",
    iconBoxClass:
      "bg-emerald-50 border-emerald-200/80 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300",
    title: "Medical CRM & RCM Analytics",
    description:
      "HIPAA-aligned patient engagement CRM, EMR/HL7 integration, automated claims scrubbing, and clinic/hospital revenue BI.",
    previewType: "bar",
    preview: {
      left: "OP/IP · Lab · Claims Scrubbing",
      right: "+38% Faster RCM",
      rightClass: "text-emerald-700 dark:text-emerald-400",
    },
    tags: ["HL7 / FHIR", "Power BI"],
  },
  {
    id: "sharepoint-m365",
    icon: "layout-grid",
    iconBoxClass:
      "bg-sky-50 border-sky-200/80 text-sky-700 dark:bg-sky-500/15 dark:border-sky-500/30 dark:text-sky-300",
    title: "SharePoint SPFx & M365 Hub",
    description:
      "Modern employee intranet portals, custom SPFx React web parts, Entra ID SSO, and automated Power Automate approval flows.",
    previewType: "bar",
    preview: {
      left: "Microsoft Graph + Teams Sync",
      right: "3x Adoption",
      rightClass: "text-brand-violet dark:text-purple-300",
    },
    tags: ["SPFx React", "Power Platform"],
  },
  {
    id: "custom-erp",
    icon: "layers",
    iconBoxClass:
      "bg-amber-50 border-amber-200/80 text-amber-700 dark:bg-amber-500/15 dark:border-amber-500/30 dark:text-amber-300",
    title: "Custom ERP & eCommerce",
    description:
      "Bespoke inventory, HR/payroll, and headless D2C eCommerce stores with UPI/Stripe payments, GST invoicing, and WhatsApp alerts.",
    previewType: "bar",
    preview: {
      left: "Inventory · Billing · Checkout",
      right: "100% IP Yours",
      rightClass: "text-brand-coral",
    },
    tags: ["Node / .NET", "Stripe & UPI"],
  },
];

export const INDUSTRY_SOLUTIONS = [
  {
    id: "healthcare",
    tab: "Healthcare & Clinics",
    num: "01",
    headline: "One patient record across OP, IP, lab, pharmacy & RCM billing",
    pain: "Sound familiar? Disconnected clinic software, manual claims follow-up, and slow patient report delivery.",
    bullets: [
      "Patient registration, UHID & digital prescriptions",
      "Automated insurance / RCM claims scrubbing",
      "WhatsApp lab reports & appointment reminders",
      "Multi-branch hospital & clinic revenue BI",
    ],
    ctaLabel: "Book Healthcare Demo",
    uiTitle: "Clinical CRM & RCM Summary",
    uiStat: "+38% Faster Claims · HIPAA Aligned",
  },
  {
    id: "saas",
    tab: "SaaS & Tech Startups",
    num: "02",
    headline: "Launch investor-ready SaaS MVPs & AI copilots in 4–6 weeks",
    pain: "Sound familiar? Slow agency timelines, bloated retainers, and codebases you cannot easily scale.",
    bullets: [
      "Multi-tenant React / Next.js architecture with SSO",
      "Private RAG AI assistants & LLM workflow agents",
      "Stripe subscription billing & usage telemetry",
      "100% Git source code & Figma design system handover",
    ],
    ctaLabel: "Discuss Startup MVP",
    uiTitle: "SaaS Launch Architecture",
    uiStat: "4–6 Week MVP · 100% IP Ownership",
  },
  {
    id: "retail",
    tab: "Retail & eCommerce",
    num: "03",
    headline: "Fast headless stores & Flutter shopping apps with live stock sync",
    pain: "Sound familiar? Slow mobile checkout, stock mismatches across branches, and high cart abandonment.",
    bullets: [
      "Sub-second Next.js storefront & Flutter loyalty app",
      "UPI, cards & one-click express checkout",
      "Real-time warehouse & multi-branch stock sync",
      "Automated WhatsApp order & delivery updates",
    ],
    ctaLabel: "Book Commerce Demo",
    uiTitle: "Omnichannel Store Engine",
    uiStat: "+38% Checkout Conversion",
  },
  {
    id: "enterprise",
    tab: "Enterprise & M365",
    num: "04",
    headline: "Modernize SharePoint intranets & automate internal approvals",
    pain: "Sound familiar? Legacy file shares, email bottlenecks, and scattered Excel trackers across departments.",
    bullets: [
      "Custom SharePoint SPFx React intranet portals",
      "Power Automate leave, CapEx & procurement flows",
      "Entra ID (Azure AD) single sign-on security",
      "Executive PMO & Power BI live dashboards",
    ],
    ctaLabel: "Book M365 Consultation",
    uiTitle: "Digital Workplace Hub",
    uiStat: "3x Employee Intranet Adoption",
  },
  {
    id: "custom",
    tab: "Something Unique",
    num: "05",
    headline: "Your custom workflow, engineered cleanly from scratch",
    pain: "Sound familiar? Off-the-shelf software that only fits 60% of how your team actually operates.",
    bullets: [
      "Bespoke web, mobile & AI workflow architecture",
      "Milestone-based payments as we deliver",
      "Weekly staging demos with dedicated architect",
      "6-month bug-free post-launch guarantee",
    ],
    ctaLabel: "Share My Idea",
    uiTitle: "Custom Engineering Pod",
    uiStat: "Mutual NDA · 24hr Proposal",
  },
];

export const READY_PLATFORMS = [
  {
    id: "docuSense",
    badge: "MOST POPULAR · AI & OCR",
    badgeClass:
      "bg-purple-50 border-purple-200 text-brand-violet dark:bg-purple-500/15 dark:border-purple-500/30 dark:text-purple-300",
    rightBadge: "99.4% Field Accuracy",
    rightBadgeClass: "text-emerald-600 dark:text-emerald-400",
    title: "DocuSense AI & Workflow Suite",
    description:
      "Automated invoice/KYC document extraction, private company knowledge RAG chatbot, and one-click ERP/CRM webhook sync.",
    panelTitle: "Live Extraction Queue",
    panelStatus: "Auto-Sync Active",
    panelStatusClass: "text-brand-violet dark:text-purple-300",
    stats: [
      { label: "Docs Today", value: "1,420", valueClass: "text-brand-ink dark:text-white" },
      { label: "Hours Saved", value: "68 hrs", valueClass: "text-emerald-600 dark:text-emerald-400" },
      { label: "Avg Latency", value: "1.8s", valueClass: "text-brand-violet dark:text-purple-300" },
    ],
    rows: [
      {
        label: "INV-2094 · Apex Logistics",
        tag: "Synced to ERP",
        tagClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
      },
      {
        label: "PO-8812 · MedCore Supplies",
        tag: "Verified ✓",
        tagClass: "bg-purple-50 text-brand-violet dark:bg-purple-500/15 dark:text-purple-300",
      },
    ],
    modalProject: {
      title: "DocuSense AI & RAG Suite Architecture",
      category: "AI & DOCUMENT AUTOMATION",
      metric: "99.4% Field Accuracy",
      summary:
        "Built for finance, healthcare, and operations teams that process hundreds of unstructured PDFs, invoices, and compliance documents daily.",
      challenge:
        "Manual data entry from vendor invoices, purchase orders, and KYC PDFs caused delays, human errors, and disconnected knowledge silos.",
      solution:
        "Python FastAPI + Vision LLM extraction with field-level confidence scoring, pgvector semantic RAG with role-based permissions, and direct JSON/REST webhook sync to SAP, Zoho, Salesforce, or SQL databases.",
      stack: ["Python FastAPI", "Vision LLM & OCR", "pgvector RAG", "React Admin", "ERP Webhooks"],
    },
  },
  {
    id: "autoFlow",
    badge: "ENTERPRISE OPERATIONS · SAAS",
    badgeClass:
      "bg-rose-50 border-rose-200 text-brand-coral dark:bg-rose-500/15 dark:border-rose-500/30 dark:text-rose-300",
    rightBadge: "Multi-Branch Cloud",
    rightBadgeClass: "text-brand-navy dark:text-slate-200",
    title: "AutoFlow HR, CRM & PMO Portal",
    description:
      "Unified employee attendance, automated payroll, client CRM pipelines, and live project milestone tracking in one clean web & mobile suite.",
    panelTitle: "Operations & Field Overview",
    panelStatus: "● All Branches Synced",
    panelStatusClass: "text-emerald-600 dark:text-emerald-400",
    stats: [
      { label: "Active Staff", value: "480+", valueClass: "text-brand-ink dark:text-white" },
      { label: "On-Time SLA", value: "98.6%", valueClass: "text-brand-violet dark:text-purple-300" },
      { label: "Alerts", value: "WhatsApp", valueClass: "text-brand-coral" },
    ],
    rows: [
      {
        label: "Monthly Payroll & Compliance Run",
        tag: "1-Click Export",
        tagClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
      },
      {
        label: "Field Force Geo-Check-In (Flutter)",
        tag: "Live GPS Sync",
        tagClass: "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
      },
    ],
    modalProject: {
      title: "AutoFlow HR, CRM & PMO Architecture",
      category: "ENTERPRISE OPERATIONS SAAS",
      metric: "Multi-Branch Cloud",
      summary:
        "A unified cloud workspace replacing disconnected spreadsheets across HR, field sales, and project governance.",
      challenge:
        "Multi-branch teams struggled with scattered attendance trackers, manual payroll runs, and zero real-time visibility into field operations.",
      solution:
        "Next.js admin portal paired with offline-capable Flutter field apps, scheduled WhatsApp & email SLA summaries, multi-tenant RBAC, encrypted PostgreSQL storage, and automated daily backups.",
      stack: ["Next.js", "Flutter", "PostgreSQL", "WhatsApp Cloud API", "Multi-Tenant RBAC"],
    },
  },
];

export const ESTIMATOR_TYPES = [
  { id: "web", label: "Web / SaaS" },
  { id: "mobile", label: "Flutter App" },
  { id: "ai", label: "AI / RAG Bot" },
];

export const ESTIMATOR_TIERS = [
  { id: "mvp", label: "Launch MVP" },
  { id: "growth", label: "Growth Scale" },
  { id: "enterprise", label: "Enterprise" },
];

export const ESTIMATOR_MATRIX = {
  web: {
    mvp: {
      time: "4 – 6 Weeks (3 Sprints)",
      stack: "Next.js + Node.js + PostgreSQL",
      price: "$3,500 – $6,500",
    },
    growth: {
      time: "6 – 9 Weeks (4 Sprints)",
      stack: "Next.js + TypeScript + Stripe + RBAC",
      price: "$7,000 – $14,000",
    },
    enterprise: {
      time: "10 – 14 Weeks (6 Sprints)",
      stack: "Multi-Tenant SaaS + SSO + Power BI",
      price: "$15,000 – $32,000",
    },
  },
  mobile: {
    mvp: {
      time: "5 – 7 Weeks (3 Sprints)",
      stack: "Flutter + Firebase + REST API",
      price: "$4,500 – $8,000",
    },
    growth: {
      time: "8 – 11 Weeks (5 Sprints)",
      stack: "Flutter iOS/Android + Offline Sync + Payments",
      price: "$8,500 – $16,500",
    },
    enterprise: {
      time: "12 – 16 Weeks (7 Sprints)",
      stack: "Flutter Suite + Admin Portal + ERP Sync",
      price: "$18,000 – $35,000",
    },
  },
  ai: {
    mvp: {
      time: "3 – 5 Weeks (2 Sprints)",
      stack: "Python FastAPI + Gemini / OpenAI RAG",
      price: "$3,000 – $5,500",
    },
    growth: {
      time: "5 – 8 Weeks (4 Sprints)",
      stack: "Multi-Agent RAG + OCR + WhatsApp/Web UI",
      price: "$6,500 – $13,500",
    },
    enterprise: {
      time: "8 – 12 Weeks (5 Sprints)",
      stack: "Private VPC LLM + ERP Webhooks + Audit Guardrails",
      price: "$14,000 – $28,000",
    },
  },
};

export const ESTIMATOR_HIGHLIGHTS = [
  {
    num: "01",
    title: "Transparent Milestone Split:",
    desc: "Pay in 3–4 clear sprint deliverables—never 100% upfront.",
  },
  {
    num: "02",
    title: "Full Source Code Handover:",
    desc: "Private Git repo, Figma files, and cloud deployment owned by you.",
  },
  {
    num: "03",
    title: "6-Month Bug-Free Warranty:",
    desc: "Dedicated engineering support after your go-live date.",
  },
];

export const WHY_COMPARISON_ROWS = [
  {
    criteria: "Payment Model",
    agency: "50–100% payment upfront",
    tq: "Milestone-based — pay as we ship",
    highlight: false,
  },
  {
    criteria: "Time to First Version",
    agency: "3–6 months of waiting",
    tq: "3–6 week working MVPs",
    highlight: false,
  },
  {
    criteria: "Communication",
    agency: "Slow ticket queues",
    tq: "Direct Solution Architect & weekly demos",
    highlight: false,
  },
  {
    criteria: "Post-Launch Warranty",
    agency: "Bug fixes billed extra",
    tq: "6-month bug-free guarantee",
    highlight: true,
  },
  {
    criteria: "Code & IP Ownership",
    agency: "Proprietary vendor lock-in",
    tq: "100% source code & Git handover",
    highlight: false,
  },
];

export const HOW_WE_WORK_STEPS = [
  {
    num: "01",
    badge: "FREE",
    badgeClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    title: "Discovery Consultation",
    desc: "We map your goals, workflows, and user journeys in a focused 30-minute architecture call.",
  },
  {
    num: "02",
    badge: "24 HRS",
    badgeClass: "bg-purple-50 text-brand-violet dark:bg-purple-500/15 dark:text-purple-300",
    title: "Clear Scope & Prototype",
    desc: "Receive a transparent milestone proposal, fixed timeline, and interactive screen wireframes.",
  },
  {
    num: "03",
    badge: "SPRINTS",
    badgeClass: "bg-purple-50 text-brand-violet dark:bg-purple-500/15 dark:text-purple-300",
    title: "Agile Build & Review",
    desc: "We ship working features every week on staging so you test and refine in real time.",
  },
  {
    num: "04",
    badge: "6-MO SLA",
    badgeClass: "bg-rose-50 text-brand-coral dark:bg-rose-500/15 dark:text-rose-300",
    title: "Launch & IP Handover",
    desc: "Production cloud rollout, team training, full source code transfer, and 6-month support.",
  },
];

export const CLIENT_STORIES = [
  {
    badge: "70% faster invoice ops",
    badgeClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    quote:
      "“techquitoes built our AI invoice extraction and ERP sync pipeline in 5 weeks. What used to take our finance team two days now happens automatically.”",
    initials: "RK",
    avatarClass: "bg-purple-100 text-brand-violet dark:bg-purple-500/20 dark:text-purple-300",
    name: "Rajesh Kulkarni",
    role: "VP Operations · Supply Chain Enterprise",
  },
  {
    badge: "12,000+ active field users",
    badgeClass: "bg-purple-50 text-brand-violet dark:bg-purple-500/15 dark:text-purple-300",
    quote:
      "“Their Flutter mobile app works seamlessly even in low-connectivity clinics, and our leadership team gets live territory KPIs every morning.”",
    initials: "SP",
    avatarClass: "bg-rose-100 text-brand-coral dark:bg-rose-500/20 dark:text-rose-300",
    name: "Dr. Sunita Verma",
    role: "Director · Pharma & Healthcare Network",
  },
  {
    badge: "3x intranet adoption",
    badgeClass: "bg-indigo-50 text-brand-navy dark:bg-indigo-500/20 dark:text-indigo-300",
    quote:
      "“From SharePoint SPFx web parts to Power Automate approvals, techquitoes modernized our entire M365 digital workplace on time and on budget.”",
    initials: "AM",
    avatarClass: "bg-indigo-100 text-brand-navy dark:bg-indigo-500/20 dark:text-indigo-300",
    name: "Arjun Mehta",
    role: "Head of IT · Financial Services Group",
  },
];
