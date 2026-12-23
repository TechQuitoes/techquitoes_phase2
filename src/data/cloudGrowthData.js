import {
  Activity,
  BarChart3,
  Cloud,
  GitBranch,
  Globe,
  Megaphone,
  Search,
  Smartphone,
  Sparkles,
} from "lucide-react";

export const CLOUD_HERO_SLIDES = [
  {
    key: "all",
    label: "Cloud, CI/CD & Digital Marketing",
    badge: "Services 3 · Cloud Hosting · CI/CD Pipelines · SEO & Growth",
    titleLine1: "Cloud, CI/CD & Digital Marketing",
    titleAccent: "Host, Ship Automatically & Scale Demand",
    desc: "Complete infrastructure and growth operations under one roof — AWS/GCP/Azure cloud hosting, zero-downtime CI/CD pipelines, technical SEO, paid acquisition, CRM automation, and revenue analytics.",
    card: {
      domain: "ops.cloud + growth.tq",
      status: "99.99% SLA Ready",
      eyebrow: "Cloud, DevOps & Acquisition",
      title: "Automated Releases & Demand",
      timelineLabel: "Setup / Sprint",
      timelineValue: "1–3 Weeks",
      metrics: [
        { val: "99.9%", label: "Uptime Target", cls: "text-[#1E1B4B]" },
        { val: "CI/CD", label: "Auto Deploy", cls: "text-[#7C3AED]" },
        { val: "ROI", label: "Tracked Leads", cls: "text-emerald-600" },
      ],
      checklist: [
        "AWS, GCP, Azure, Docker & Auto-Scaling",
        "GitHub Actions / GitLab CI/CD & Rollbacks",
        "SEO, Google/Meta Ads, GA4 & CRM Funnels",
      ],
      cta: "Book Cloud & Growth Consultation",
    },
  },
  {
    key: "cloud",
    label: "Cloud Hosting",
    badge: "AWS · GCP · Azure · Managed VPC & CDN",
    titleLine1: "Cloud-Based Hosting",
    titleAccent: "Resilient, Fast & Cost-Optimised",
    desc: "Production cloud hosting with auto-scaling, edge CDN, automated snapshots, zero-trust IAM, and FinOps cost optimisation.",
    card: {
      domain: "vpc.aws-ap-south.tq",
      status: "Auto-Scaling Active",
      eyebrow: "Managed Cloud Infrastructure",
      title: "Zero Single Points of Failure",
      timelineLabel: "Migration",
      timelineValue: "1–2 Weeks",
      metrics: [
        { val: "-30%", label: "Cloud Spend", cls: "text-[#1E1B4B]" },
        { val: "CDN", label: "Global Edge", cls: "text-[#7C3AED]" },
        { val: "24/7", label: "Monitoring", cls: "text-emerald-600" },
      ],
      checklist: [
        "Multi-AZ Compute, Managed DB & Object Storage",
        "Automated Daily Backups & Disaster Recovery",
        "SSL, WAF, DDoS Shield & Cost Alerts",
      ],
      cta: "Request Cloud Hosting Review",
    },
  },
  {
    key: "cicd",
    label: "CI/CD Pipelines",
    badge: "GitHub Actions · Docker · Zero-Downtime",
    titleLine1: "Automated CI/CD Pipelines",
    titleAccent: "Ship Code Safely Every Day",
    desc: "Automated build, lint, test, and container deployment pipelines for web, API, SaaS, and mobile releases with instant rollback safety.",
    card: {
      domain: "pipeline.github-actions.tq",
      status: "Build #412 Passed",
      eyebrow: "DevOps Release Automation",
      title: "Preview Deploys & Instant Rollback",
      timelineLabel: "Setup Time",
      timelineValue: "3–7 Days",
      metrics: [
        { val: "0s", label: "Downtime", cls: "text-[#1E1B4B]" },
        { val: "PR", label: "Auto Previews", cls: "text-[#7C3AED]" },
        { val: "1-Click", label: "Rollback", cls: "text-emerald-600" },
      ],
      checklist: [
        "Automated Unit, Lint & Security Checks",
        "Staging, QA & Production Environment Gates",
        "Slack / Teams Release & Incident Alerts",
      ],
      cta: "Automate Your Release Pipeline",
    },
  },
  {
    key: "seo",
    label: "SEO & Content",
    badge: "Technical SEO · Schema · Search Console",
    titleLine1: "Technical SEO & Growth Content",
    titleAccent: "Compounding Organic Traffic",
    desc: "Search-engine architecture, Core Web Vitals tuning, structured schema, local & global landing pages, and authority content that converts.",
    card: {
      domain: "search.analytics.tq",
      status: "Index Healthy",
      eyebrow: "Organic Acquisition Engine",
      title: "Rank for High-Intent Buyers",
      timelineLabel: "Audit & Fix",
      timelineValue: "1–2 Weeks",
      metrics: [
        { val: "95+", label: "CWV Score", cls: "text-[#1E1B4B]" },
        { val: "JSON-LD", label: "Rich Schema", cls: "text-[#7C3AED]" },
        { val: "3x", label: "Lead Scope", cls: "text-emerald-600" },
      ],
      checklist: [
        "Crawl, Indexation, Canonicals & Sitemaps",
        "Service & Location Landing Page Clusters",
        "Search Console + GA4 Conversion Tracking",
      ],
      cta: "Get SEO & Speed Audit",
    },
  },
  {
    key: "ads",
    label: "Paid Ads & Funnels",
    badge: "Google Ads · Meta · LinkedIn · CRO",
    titleLine1: "Performance Marketing & CRO",
    titleAccent: "Turn Ad Spend Into Pipeline",
    desc: "Full-funnel paid acquisition paired with dedicated landing pages, A/B testing, CRM attribution, and WhatsApp/email follow-up automation.",
    card: {
      domain: "ads.attribution.tq",
      status: "ROAS Tracked",
      eyebrow: "Demand Generation & CRO",
      title: "Lower CPA, Higher Qualified Leads",
      timelineLabel: "Launch Sprint",
      timelineValue: "1–2 Weeks",
      metrics: [
        { val: "A/B", label: "LP Testing", cls: "text-[#1E1B4B]" },
        { val: "CRM", label: "Lead Sync", cls: "text-[#7C3AED]" },
        { val: "WA", label: "Instant Reply", cls: "text-emerald-600" },
      ],
      checklist: [
        "Google Search, Meta & LinkedIn Campaign Ops",
        "Server-Side Pixel & Conversion API Setup",
        "Weekly CPA, CPL & Pipeline Reporting",
      ],
      cta: "Launch a Growth Campaign",
    },
  },
];

export const CLOUD_PILLARS = [
  {
    title: "Cloud Hosting & Architecture",
    desc: "Managed AWS, Google Cloud, Azure, and VPS setups with VPC isolation, CDN caching, automated backups, and cost-optimised scaling.",
    icon: Cloud,
    iconBoxClass: "bg-purple-100 text-[#7C3AED]",
  },
  {
    title: "Automated CI/CD Pipelines",
    desc: "GitHub Actions, GitLab CI, and Docker pipelines with automated tests, staging previews, zero-downtime deploys, and instant rollbacks.",
    icon: GitBranch,
    iconBoxClass: "bg-fuchsia-100 text-[#C026D3]",
  },
  {
    title: "SEO & Organic Growth",
    desc: "Technical SEO, Core Web Vitals tuning, schema markup, local & global keyword strategy, content hubs, and Search Console growth.",
    icon: Search,
    iconBoxClass: "bg-indigo-100 text-indigo-700",
  },
  {
    title: "Performance Ads & Funnels",
    desc: "Google Search, Meta/LinkedIn campaigns, high-converting landing pages, A/B testing, and cost-per-lead optimisation.",
    icon: Megaphone,
    iconBoxClass: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "Observability & Security",
    desc: "24/7 uptime alerts, WAF/SSL protection, log aggregation, error tracking, and compliance-ready access governance.",
    icon: Activity,
    iconBoxClass: "bg-amber-100 text-amber-700",
  },
  {
    title: "Analytics, CRM & Retention",
    desc: "GA4, server-side tracking, CRM lead routing, WhatsApp/email lifecycle automation, and executive revenue dashboards.",
    icon: BarChart3,
    iconBoxClass: "bg-rose-100 text-[#F43F5E]",
  },
];

export const CLOUD_DELIVERABLES = [
  "AWS, GCP, Azure & Kubernetes hosting",
  "GitHub Actions, Docker & CI/CD pipelines",
  "Technical SEO, schema & content growth",
  "Google, Meta & LinkedIn paid campaigns",
  "CRO landing pages & A/B funnel testing",
  "SharePoint SPFx, M365 & Power Platform",
  "Automated QA, load testing & SSL/WAF",
  "CRM, WhatsApp automation & BI reporting",
];

export const CLOUD_PROCESS_STEPS = [
  {
    num: "01",
    title: "Infra & Growth Audit",
    desc: "We review cloud spend, latency, SEO gaps, and conversion funnels.",
  },
  {
    num: "02",
    title: "Blueprint & SLA",
    desc: "Clear architecture, pipeline diagram, KPI targets, and fixed retainer/project pricing.",
  },
  {
    num: "03",
    title: "Automate & Launch",
    desc: "Deploy CI/CD, cloud environments, tracking pixels, and campaign experiments.",
  },
  {
    num: "04",
    title: "Scale & Optimise",
    desc: "Continuous uptime monitoring, cost tuning, CRO sprints, and weekly reports.",
  },
];

export const CLOUD_FAQS = [
  {
    q: "Can you migrate our existing website or SaaS to AWS/GCP/Azure with zero downtime?",
    a: "Yes. We run parallel staging environments, DNS cutover planning, database replication, and instant rollback checks so your users experience no outage.",
  },
  {
    q: "Do you set up CI/CD for both web apps and Flutter mobile releases?",
    a: "Yes. We configure GitHub Actions/GitLab CI for web/API containers and automated build/signing workflows for Android and iOS.",
  },
  {
    q: "How do engineering and digital marketing work together at techquitoes?",
    a: "Because both sit in the same ecosystem, technical SEO fixes, landing page A/B tests, server-side tracking, and CRM lead routing ship in hours instead of waiting on external agencies.",
  },
  {
    q: "Is there anything missing from your Digital Solutions ecosystem?",
    a: "Covering Web/E-Commerce/CMS/SaaS (Page 1), Flutter Mobile/APIs/GPS/Offline Shops (Page 2), Cloud/CI/CD/SEO/Paid Ads/Analytics (Page 3), SharePoint/M365, and AI Agents gives you end-to-end coverage without vendor fragmentation.",
  },
];

export const CLOUD_ECOSYSTEM_LINKS = [
  {
    key: "web-saas",
    title: "Page 1: Web, E-Commerce, CMS & SaaS",
    desc: "Marketing sites, online stores, headless CMS, and multi-tenant SaaS platforms.",
    ctaLabel: "Open Page 1",
    icon: Globe,
    iconBoxClass: "bg-purple-100 text-[#7C3AED]",
    targetPath: "/web-saas-development",
  },
  {
    key: "mobile-apps",
    title: "Page 2: Flutter Mobile Apps & APIs",
    desc: "Android + iOS apps, REST APIs, payments, GPS maps, offline shops & AI.",
    ctaLabel: "Open Page 2",
    icon: Smartphone,
    iconBoxClass: "bg-fuchsia-100 text-[#C026D3]",
    targetPath: "/mobile-app-development",
  },
  {
    key: "ai-division",
    title: "AI Solutions & Agents Division",
    desc: "Autonomous AI agents, RAG pipelines, chatbots, and enterprise AI workflows.",
    ctaLabel: "Explore AI Division",
    icon: Sparkles,
    iconBoxClass: "bg-indigo-100 text-indigo-700",
    homeSection: { id: "what-we-build", audience: "startup" },
  },
];
