import {
  Award,
  BarChart3,
  CalendarCheck,
  FileEdit,
  Globe,
  Headphones,
  Layers,
  LayoutGrid,
  MessageSquareText,
  Search,
  Settings,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";

export const ABOUT_PRINCIPLES = [
  {
    title: "A Team, Not Just a Vendor",
    description:
      "Collaborative delivery with the right people and skills around your project.",
    icon: Users,
    iconWrapClass: "bg-[#F1EBFF] text-[#7846D2]",
  },
  {
    title: "Clear, Connected Communication",
    description:
      "Open conversations, visible progress and shared ownership at every stage.",
    icon: MessageSquareText,
    iconWrapClass: "bg-[#FCEBFA] text-[#C044A5]",
  },
  {
    title: "Solutions That Can Grow",
    description:
      "Thoughtful engineering designed around your goals today and tomorrow.",
    icon: Layers,
    iconWrapClass: "bg-[#EAF7F4] text-[#159B83]",
  },
];

export const CULTURE_PILLARS = [
  {
    title: "Remote Collaboration",
    description: "A flexible, coordinated way of working",
    icon: Users,
  },
  {
    title: "Clear Communication",
    description: "Regular updates and transparent progress",
    icon: MessageSquareText,
  },
  {
    title: "On-Time Delivery",
    description: "Agreed milestones and a structured workflow",
    icon: CalendarCheck,
  },
  {
    title: "Quality Assurance",
    description: "Careful testing and performance checks",
    icon: Award,
  },
  {
    title: "Ongoing Support",
    description: "Project support and continued guidance",
    icon: Headphones,
  },
];

export const CAREER_RIBBON_TOP = [
  { text: "WE ARE HIRING · INDORE & REMOTE" },
  {
    text: "FULL-STACK REACT & NODE.JS ENGINEER",
    role: "Full-Stack React & Node.js Engineer",
    roleId: "fullstack-web-developer",
  },
  {
    text: "FLUTTER MOBILE DEVELOPER",
    role: "Flutter Mobile App Developer",
    roleId: "junior-flutter-developer",
  },
  { text: "BUILD WITH TECHQUITOES" },
  {
    text: "AI & PYTHON AUTOMATION ENGINEER",
    role: "AI & Python Automation Engineer",
    roleId: "ai-automation-engineer",
  },
  { text: "FAST-PACED PRODUCT TEAMS" },
];

export const CAREER_RIBBON_BOTTOM = [
  { text: "CAREERS @TECHQUITOES" },
  {
    text: "OPEN POSITIONS — APPLY NOW",
    role: "Open Positions — Apply Today",
    target: "/careers#jobs-section",
  },
  {
    text: "SHAREPOINT SPFX & M365 DEVELOPER",
    role: "SharePoint SPFx & M365 Developer",
  },
  {
    text: "UI/UX PRODUCT DESIGNER",
    role: "UI/UX Product Designer",
    roleId: "ui-ux-web-designer",
  },
  { text: "SHIP REAL PRODUCTS FROM DAY ONE" },
  {
    text: "INTERNSHIPS & IMMEDIATE JOINERS WELCOME",
    role: "Software Engineering Internships",
  },
];

export const CORE_SERVICES_DATA = [
  {
    id: "ai-automation",
    title: "AI Agents & Workflow Automation",
    icon: Sparkles,
    badge: "GENERATIVE AI & RAG",
    headline: "Production AI Copilots, OCR & Intelligent Process Automation",
    summary:
      "Deploy private LLM assistants, document intelligence pipelines, and automated multi-system workflows that cut manual operational overhead by up to 65%.",
    deliverables: [
      "Custom RAG Knowledge Assistants on Private Enterprise Data",
      "Automated Invoice, KYC & Contract OCR Extraction Pipelines",
      "Power Automate, n8n & Python FastAPI Event Orchestration",
      "Role-Based Guardrails, Audit Logs & Azure OpenAI / Gemini Integration",
    ],
    stack: ["Python FastAPI", "Azure OpenAI", "Gemini", "LangChain", "pgvector"],
    timeline: "4 – 8 Weeks",
  },
  {
    id: "flutter-mobile",
    title: "Flutter iOS & Android Apps",
    icon: Smartphone,
    badge: "CROSS-PLATFORM MOBILE",
    headline: "60fps Native-Grade Mobile Apps from a Single Clean Codebase",
    summary:
      "We design, engineer, and publish consumer and enterprise field-force apps on Apple App Store and Google Play with offline sync and biometric security.",
    deliverables: [
      "Pixel-Accurate UI/UX Prototyping & Interactive Design Systems",
      "Offline-First Local Storage, Real-Time Sync & Push Notifications",
      "Payment Gateways (Stripe / Razorpay), Maps & Hardware SDKs",
      "End-to-End App Store & Play Store Compliance & Release Management",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Node.js", "REST / GraphQL"],
    timeline: "6 – 10 Weeks",
  },
  {
    id: "web-saas",
    title: "Web Platforms & SaaS Products",
    icon: Globe,
    badge: "FULL-STACK WEB & SAAS",
    headline: "Scalable Multi-Tenant Web Applications & High-Converting Portals",
    summary:
      "From investor-ready SaaS MVPs to high-traffic customer portals and eCommerce engines built for speed, SEO, and modular growth.",
    deliverables: [
      "Multi-Tenant Architecture with RBAC, SSO & Subscription Billing",
      "Executive Analytics Dashboards & Real-Time Data Visualizations",
      "Headless eCommerce Storefronts & Custom ERP Integrations",
      "Automated CI/CD, Cloud Hosting & 99.9% Uptime Monitoring",
    ],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    timeline: "5 – 10 Weeks",
  },
  {
    id: "sharepoint-m365",
    title: "SharePoint Intranet & M365",
    icon: LayoutGrid,
    badge: "MICROSOFT 365 MODERNIZATION",
    headline: "Modern Digital Workplaces, SPFx Web Parts & Power Platform",
    summary:
      "Transform legacy SharePoint portals into branded, mobile-ready employee hubs integrated seamlessly with Microsoft Teams and Power BI.",
    deliverables: [
      "Custom SharePoint Framework (SPFx) React Web Parts & Extensions",
      "Departmental Intranet Hubs, Policy Portals & Document Management",
      "Power Apps & Power Automate Leave, CapEx & Procurement Workflows",
      "Microsoft Graph API & Entra ID (Azure AD) Zero-Trust Security",
    ],
    stack: ["SPFx", "React", "Microsoft Graph", "Power Automate", "Entra ID"],
    timeline: "3 – 6 Weeks",
  },
  {
    id: "custom-bi",
    title: "Custom Enterprise Software & BI",
    icon: BarChart3,
    badge: "ERP, CRM & EXECUTIVE BI",
    headline: "Bespoke Operations Software & Real-Time Executive Dashboards",
    summary:
      "Replace fragile spreadsheets and disconnected legacy tools with unified custom software tailored to your exact domain workflows.",
    deliverables: [
      "Custom CRM, Inventory, Logistics & Field Operations Portals",
      "Automated ETL Data Warehouses & Power BI / Custom KPI Suites",
      "Legacy Database Migration & Third-Party API Modernization",
      "Dedicated SLA Maintenance, Security Patching & Feature Pods",
    ],
    stack: [".NET / Node.js", "PostgreSQL", "Power BI", "Docker", "AWS / Azure"],
    timeline: "6 – 12 Weeks",
  },
];

export const DNA_PILLARS = [
  {
    num: "01",
    badge: "01 · PROVEN TRACK RECORD",
    title: "Experience",
    desc: "We have a proven track record of delivering high-impact enterprise systems, mobile platforms, and cloud portals across global markets.",
    metric: "30+ Production Launches · 100K+ Users",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85",
  },
  {
    num: "02",
    badge: "02 · ARCHITECTURAL DEPTH",
    title: "Expertise",
    desc: "We combine deep engineering craft across web, mobile, AI, and enterprise Microsoft ecosystems to solve complex business workflows cleanly.",
    metric: "Senior-Led Pods · 10+ Flutter Apps",
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=85",
  },
  {
    num: "03",
    badge: "03 · INTELLIGENT AUTOMATION",
    title: "Innovation",
    desc: "We embed practical AI copilots, automated OCR pipelines, and smart workflows directly into everyday operations to save time and scale output.",
    metric: "Up to 65% Manual Work Cut",
    img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=85",
  },
  {
    num: "04",
    badge: "04 · MODERN ENGINEERING",
    title: "Technology",
    desc: "We build on resilient cloud-native stacks with clean architecture, security governance, and 100% client IP ownership from day one.",
    metric: "99.9% Uptime SLA · Full IP Ownership",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85",
  },
];

export const FALLBACK_PORTFOLIO_PROJECTS = [
  {
    id: "docuSenseAi",
    category: "AI & Automation",
    featured: true,
    title: "DocuSense AI & OCR Engine",
    metric: "99.4% OCR Accuracy · 70% Faster Processing",
    summary:
      "Automated invoice, purchase order, and compliance document extraction platform with human-in-the-loop verification and ERP webhook sync.",
    challenge:
      "Finance teams spent 18+ hours weekly manually keying multi-format vendor PDFs into their ERP.",
    solution:
      "Engineered a Python FastAPI + Vision LLM pipeline with confidence scoring and one-click SAP/Zoho export.",
    stack: ["Python FastAPI", "Vision LLM", "React", "PostgreSQL"],
    screens: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=700&q=80",
    ],
  },
  {
    id: "pharma360",
    category: "Mobile Apps",
    featured: true,
    title: "Pharma360 Field & Executive BI App",
    metric: "12,000+ Field Reps · Offline Sync",
    summary:
      "Cross-platform Flutter mobile app and executive analytics portal for pharmaceutical field sales, e-detailing, and territory KPI tracking.",
    challenge:
      "Medical representatives needed instant offline access to product visual aids and order capture in low-signal clinics.",
    solution:
      "Built an offline-first Flutter iOS/Android app with encrypted local SQLite sync and live Power BI regional dashboards.",
    stack: ["Flutter", "Dart", "Node.js", "Power BI"],
    screens: [
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=700&q=80",
    ],
  },
  {
    id: "sharepointHub",
    category: "Enterprise & PMO",
    featured: true,
    title: "M365 Digital Workplace & SPFx Hub",
    metric: "8,500+ Employees · 3x Intranet Adoption",
    summary:
      "Modern SharePoint Online intranet with custom SPFx React web parts, automated HR/IT service requests, and Microsoft Teams integration.",
    challenge:
      "Distributed regional teams struggled with fragmented legacy file shares and slow email-based approvals.",
    solution:
      "Delivered a unified SPFx intranet hub with Entra ID single sign-on, policy acknowledgements, and Power Automate workflows.",
    stack: ["SharePoint SPFx", "React", "Microsoft Graph", "Power Automate"],
    screens: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=80",
    ],
  },
  {
    id: "autoFlowHr",
    category: "Web & eCommerce",
    featured: false,
    title: "AutoFlow HR, Attendance & Payroll SaaS",
    metric: "45+ SMB Clients · Zero Payroll Delays",
    summary:
      "Multi-tenant cloud HR and geo-fenced attendance platform with automated statutory payroll runs and employee self-service.",
    challenge:
      "Growing mid-market businesses needed automated shift rosters, biometric sync, and compliant payslip generation.",
    solution:
      "Engineered a multi-tenant Next.js + Node.js SaaS platform with role-based permissions and one-click bank payout files.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    screens: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=700&q=80",
    ],
  },
  {
    id: "pmoCommand",
    category: "Enterprise & PMO",
    featured: false,
    title: "Executive PMO & CapEx Command Center",
    metric: "$40M+ Portfolio Tracked Live",
    summary:
      "Real-time capital project governance portal tracking milestone health, vendor SLAs, budget burn rates, and automated risk alerts.",
    challenge:
      "Leadership lacked consolidated visibility across 60+ concurrent infrastructure and IT transformation projects.",
    solution:
      "Built a real-time PMO command suite with automated RAG status rollups and board-ready PDF/Excel exports.",
    stack: ["React", "TypeScript", "Python", "Azure SQL"],
    screens: [
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=80",
    ],
  },
  {
    id: "swiftCartOmni",
    category: "Web & eCommerce",
    featured: false,
    title: "SwiftCart D2C Headless Commerce & App",
    metric: "+38% Checkout Conversion",
    summary:
      "Sub-second D2C eCommerce storefront paired with a Flutter loyalty shopping app, live inventory sync, and automated WhatsApp order alerts.",
    challenge:
      "High mobile cart abandonment due to slow legacy storefront load times and fragmented warehouse stock.",
    solution:
      "Launched a headless Next.js storefront + Flutter app with instant search, Razorpay/Stripe express checkout, and live courier tracking.",
    stack: ["Next.js", "Flutter", "Stripe", "Redis"],
    screens: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=700&q=80",
    ],
  },
];

export const PROCESS_STEPS_DATA = [
  {
    num: "01",
    title: "Discovery",
    desc: "Understand your goals, audience, and requirements.",
    icon: Search,
    badgeClass: "bg-amber-400/20 text-amber-500",
    numClass: "text-amber-500",
    hoverBorder: "hover:border-amber-300/70",
  },
  {
    num: "02",
    title: "Strategy",
    desc: "Create a tailored plan with the right technology and growth approach.",
    icon: FileEdit,
    badgeClass: "bg-teal-500/15 text-teal-600",
    numClass: "text-teal-600",
    hoverBorder: "hover:border-teal-300/70",
  },
  {
    num: "03",
    title: "Build",
    desc: "Design, develop, and set up your solution with care and attention to detail.",
    icon: Layers,
    badgeClass: "bg-emerald-500/15 text-emerald-600",
    numClass: "text-emerald-600",
    hoverBorder: "hover:border-emerald-300/70",
  },
  {
    num: "04",
    title: "Optimize",
    desc: "Test, refine, and improve performance, usability, and results.",
    icon: Settings,
    badgeClass: "bg-amber-400/20 text-amber-500",
    numClass: "text-amber-500",
    hoverBorder: "hover:border-amber-300/70",
  },
  {
    num: "05",
    title: "Grow",
    desc: "Launch with confidence and keep improving through ongoing support.",
    icon: BarChart3,
    badgeClass: "bg-amber-400/20 text-amber-500",
    numClass: "text-amber-500",
    hoverBorder: "hover:border-amber-300/70",
  },
];

export const WORLD_CONTINENT_POLYGONS = [
  "M 42 74 L 74 60 L 114 54 L 154 44 L 198 42 L 238 48 L 266 64 L 244 82 L 218 88 L 236 106 L 268 118 L 278 132 L 248 148 L 230 168 L 222 184 L 212 168 L 194 174 L 180 198 L 196 218 L 204 226 L 190 226 L 166 206 L 146 182 L 136 154 L 116 124 L 84 98 L 44 90 Z",
  "M 158 26 L 198 20 L 236 24 L 252 38 L 214 40 L 172 38 Z",
  "M 272 22 L 346 16 L 364 38 L 342 72 L 304 82 L 282 62 Z",
  "M 218 194 L 246 196 L 248 204 L 218 202 Z",
  "M 216 226 L 254 224 L 296 246 L 326 272 L 318 308 L 292 342 L 272 374 L 256 402 L 244 396 L 244 348 L 236 302 L 214 268 L 208 242 Z",
  "M 356 66 L 378 64 L 380 76 L 358 78 Z",
  "M 372 104 L 386 98 L 392 122 L 374 126 Z",
  "M 362 112 L 370 110 L 370 122 L 362 122 Z",
  "M 404 92 L 424 56 L 456 50 L 468 74 L 452 94 L 432 96 L 418 104 Z",
  "M 382 146 L 396 124 L 424 112 L 464 106 L 484 122 L 480 148 L 462 158 L 446 150 L 436 162 L 426 150 L 404 156 L 382 154 Z",
  "M 382 170 L 428 166 L 466 174 L 486 202 L 508 214 L 494 244 L 482 284 L 464 334 L 444 344 L 432 312 L 424 264 L 396 238 L 372 222 L 372 192 Z",
  "M 498 294 L 512 290 L 508 326 L 496 322 Z",
  "M 476 174 L 512 172 L 532 196 L 514 218 L 484 206 Z",
  "M 468 62 L 544 48 L 638 52 L 728 66 L 764 84 L 736 108 L 704 126 L 682 156 L 656 184 L 626 196 L 594 188 L 564 176 L 522 172 L 484 154 L 474 114 Z",
  "M 548 176 L 584 178 L 594 202 L 572 238 L 558 236 L 544 200 Z",
  "M 596 188 L 628 194 L 636 226 L 618 248 L 606 238 L 602 212 Z",
  "M 702 128 L 718 122 L 714 156 L 698 162 Z",
  "M 596 254 L 618 268 L 614 278 L 592 262 Z",
  "M 622 278 L 654 282 L 654 290 L 622 286 Z",
  "M 632 252 L 656 250 L 658 272 L 634 274 Z",
  "M 664 256 L 684 260 L 682 278 L 664 274 Z",
  "M 666 216 L 680 216 L 682 242 L 668 242 Z",
  "M 692 268 L 724 274 L 722 288 L 692 282 Z",
  "M 642 304 L 688 298 L 724 316 L 732 348 L 706 372 L 668 368 L 640 348 L 636 324 Z",
  "M 748 368 L 764 362 L 756 394 L 742 390 Z",
];

export const GLOBAL_MAP_HUBS = [
  { x: 146, y: 144, r: 4.2, halo: 15, primary: true },
  { x: 214, y: 140, r: 4.5, halo: 16, primary: true },
  { x: 386, y: 118, r: 4.5, halo: 16, primary: true },
  { x: 512, y: 196, r: 3.8, halo: 13, primary: false },
  { x: 568, y: 204, r: 4.8, halo: 18, primary: true },
  { x: 682, y: 158, r: 3.8, halo: 13, primary: false },
  { x: 702, y: 344, r: 4.2, halo: 15, primary: true },
];

export const GLOBAL_MAP_ARCS = [
  { d: "M 146 144 Q 180 118 214 140", delay: "0s" },
  { d: "M 214 140 Q 300 78 386 118", delay: "-0.6s" },
  { d: "M 386 118 Q 454 142 512 196", delay: "-1.2s" },
  { d: "M 512 196 Q 540 192 568 204", delay: "-1.8s" },
  { d: "M 386 118 Q 482 126 568 204", delay: "-0.4s" },
  { d: "M 214 140 Q 395 112 568 204", delay: "-1.5s" },
  { d: "M 568 204 Q 630 162 682 158", delay: "-2.1s" },
  { d: "M 568 204 Q 642 264 702 344", delay: "-0.9s" },
];

export const ENTERPRISE_FAQ_ITEMS = [
  {
    q: "Who owns the source code, designs, and AI models after launch?",
    a: "You retain 100% full intellectual property (IP) ownership. All Git repositories, Figma design systems, cloud infrastructure scripts, and custom AI prompts/pipelines are transferred directly to your organization upon milestone completion.",
  },
  {
    q: "Do you sign a Mutual NDA before we share our product idea?",
    a: "Yes, always. We sign a binding Mutual Non-Disclosure Agreement (NDA) prior to our first discovery session so your business logic, data, and roadmap remain strictly protected.",
  },
  {
    q: "How quickly can we launch an MVP or first production release?",
    a: "Focused AI copilots, SharePoint SPFx hubs, and web MVPs typically ship in 3 to 6 weeks. Full cross-platform Flutter apps and multi-tenant SaaS platforms follow 2-week agile sprints with live staging demos every Friday.",
  },
  {
    q: "Can you integrate with our existing ERP, CRM, or Microsoft 365 tenant?",
    a: "Absolutely. We specialize in secure API and webhook integrations with SAP, Zoho, Salesforce, HubSpot, Stripe, Razorpay, and Microsoft Graph / Entra ID (Azure AD).",
  },
  {
    q: "What post-launch support and SLA maintenance do you provide?",
    a: "Every build includes a 30-day hypercare warranty after go-live, followed by flexible monthly SLA plans covering 99.9% uptime monitoring, OS/SDK upgrades, security patches, and continuous feature sprints.",
  },
];
