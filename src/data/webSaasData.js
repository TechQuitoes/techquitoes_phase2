import {
  Briefcase,
  Building2,
  Code2,
  Globe,
  GraduationCap,
  Headphones,
  HeartHandshake,
  Hotel,
  LayoutDashboard,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Stethoscope,
  Store,
} from "lucide-react";

export const HERO_SLIDES = [
  {
    key: "all",
    label: "Website, E-Commerce, CMS & SaaS",
    badge: "All-in-One Package · Website · E-Commerce · CMS · SaaS",
    titleLine1: "Website, E-Commerce, CMS & SaaS",
    titleAccent: "Built as One Growth Engine",
    desc: "Stop juggling separate vendors. We design and engineer fast marketing websites, high-converting e-commerce stores, flexible CMS platforms, and multi-tenant SaaS products under one roof — ready to rank on Google and scale with your revenue.",
    card: {
      domain: "yourbusiness.com",
      status: "SEO + Mobile Ready",
      eyebrow: "Complete Web + SaaS Package",
      title: "Launch, Sell & Scale From Day One",
      timelineLabel: "MVP / Launch",
      timelineValue: "2–6 Weeks",
      metrics: [
        { val: "95+", label: "Speed Score", cls: "text-[#1E1B4B]" },
        { val: "4-in-1", label: "Unified Stack", cls: "text-[#7C3AED]" },
        { val: "6 Mos", label: "Free Support", cls: "text-emerald-600" },
      ],
      checklist: [
        "SEO Website + Easy CMS Admin Control",
        "E-Commerce Checkout (UPI, Razorpay & Stripe)",
        "SaaS Subscriptions, RBAC & 100% Code Ownership",
      ],
      cta: "Request Free Demo & Price Quote",
    },
  },
  {
    key: "websites",
    label: "Website Development",
    badge: "Digital Solutions · Websites & Landing Pages",
    titleLine1: "Website Design & Development",
    titleAccent: "Built to Bring Customers",
    desc: "Fast, mobile-first, SEO-optimised websites for growing businesses in Indore, across India, and 140+ countries — designed to rank on Google and turn visitors into WhatsApp & direct enquiries.",
    card: {
      domain: "studio.yourbrand.com",
      status: "Core Web Vitals A+",
      eyebrow: "Commercial Business Website",
      title: "Turn Search Traffic Into Enquiries",
      timelineLabel: "Turnaround",
      timelineValue: "7–14 Days",
      metrics: [
        { val: "98/100", label: "SEO Ready", cls: "text-[#1E1B4B]" },
        { val: "1-Tap", label: "WhatsApp Lead", cls: "text-[#7C3AED]" },
        { val: "100%", label: "Mobile-First", cls: "text-emerald-600" },
      ],
      checklist: [
        "Responsive UI/UX + Fast Page Load Speed",
        "On-Page SEO, Sitemap & Schema Markup",
        "Admin Panel to Edit Text & Photos Easily",
      ],
      cta: "Get Website Demo & Quote",
    },
  },
  {
    key: "ecommerce",
    label: "E-Commerce Stores",
    badge: "Digital Solutions · Online Stores & Checkout",
    titleLine1: "E-Commerce Store Development",
    titleAccent: "Optimised for Higher Sales",
    desc: "High-converting D2C and B2B storefronts with product catalogs, inventory sync, coupons, UPI/Razorpay/Stripe payments, and automated WhatsApp order alerts.",
    card: {
      domain: "shop.yourbrand.com",
      status: "Checkout Optimised",
      eyebrow: "D2C & B2B Online Store",
      title: "Sell Online With Instant Payments",
      timelineLabel: "Go Live",
      timelineValue: "3–5 Weeks",
      metrics: [
        { val: "UPI", label: "Razorpay / Stripe", cls: "text-[#1E1B4B]" },
        { val: "+38%", label: "Conv. Focus", cls: "text-[#7C3AED]" },
        { val: "Live", label: "Inventory Sync", cls: "text-emerald-600" },
      ],
      checklist: [
        "Smart Cart, Coupons & GST/Tax Invoices",
        "Automated WhatsApp & Email Order Alerts",
        "Shipping APIs & Stock Management Dashboard",
      ],
      cta: "Launch Your Online Store",
    },
  },
  {
    key: "cms",
    label: "CMS & Content Systems",
    badge: "Digital Solutions · WordPress & Headless CMS",
    titleLine1: "Flexible CMS Development",
    titleAccent: "Update Anything in Minutes",
    desc: "Custom WordPress, Strapi, Sanity, and custom-coded CMS admin panels so your marketing team can publish pages, blogs, pricing, and media effortlessly without developers.",
    card: {
      domain: "cms.yourbrand.com",
      status: "No-Code Publishing",
      eyebrow: "Headless & Editorial CMS",
      title: "Control Pages, Blogs & Media Live",
      timelineLabel: "Setup Time",
      timelineValue: "2–3 Weeks",
      metrics: [
        { val: "0 Code", label: "To Publish", cls: "text-[#1E1B4B]" },
        { val: "RBAC", label: "Team Roles", cls: "text-[#7C3AED]" },
        { val: "API", label: "Omnichannel", cls: "text-emerald-600" },
      ],
      checklist: [
        "WordPress, Strapi, Sanity or Custom Admin",
        "Multi-Language Content & SEO Meta Controls",
        "Scheduled Publishing & Media Optimisation",
      ],
      cta: "Book a Live CMS Walkthrough",
    },
  },
  {
    key: "saas",
    label: "SaaS Platforms",
    badge: "Digital Solutions · Multi-Tenant Cloud SaaS",
    titleLine1: "SaaS Platform Development",
    titleAccent: "Engineered to Scale",
    desc: "End-to-end SaaS products featuring multi-tenant architecture, user roles (RBAC), subscription billing, analytics dashboards, APIs, and 100% source code ownership.",
    card: {
      domain: "app.yourproduct.io",
      status: "Cloud-Native SaaS",
      eyebrow: "Multi-Tenant Product Build",
      title: "Recurring Revenue Architecture",
      timelineLabel: "MVP Launch",
      timelineValue: "4–8 Weeks",
      metrics: [
        { val: "99.9%", label: "Cloud Uptime", cls: "text-[#1E1B4B]" },
        { val: "SSO", label: "Auth & RBAC", cls: "text-[#7C3AED]" },
        { val: "100%", label: "IP Ownership", cls: "text-emerald-600" },
      ],
      checklist: [
        "Stripe / Razorpay Subscription Billing & Tiers",
        "Customer Dashboards, Analytics & Webhooks",
        "Scalable Next.js, Node.js & Cloud Deployment",
      ],
      cta: "Estimate Your SaaS MVP",
    },
  },
];

export const WHATS_INCLUDED_ITEMS = [
  {
    title: "Mobile-First & Fast Loading",
    desc: "Designed for phones first with optimised images, clean code, and strong Core Web Vitals scores on any network.",
    icon: Smartphone,
    iconBoxClass: "bg-purple-100 text-[#7C3AED]",
  },
  {
    title: "SEO & Growth Setup",
    desc: "Page titles, meta descriptions, XML sitemap, schema markup, and Google Search Console setup from day one.",
    icon: Search,
    iconBoxClass: "bg-fuchsia-100 text-[#C026D3]",
  },
  {
    title: "E-Commerce & Billing Ready",
    desc: "Product catalogs, carts, inventory sync, and recurring SaaS subscriptions with UPI, Razorpay, and Stripe.",
    icon: ShoppingCart,
    iconBoxClass: "bg-indigo-100 text-indigo-700",
  },
  {
    title: "Headless CMS & Admin Panel",
    desc: "Update landing pages, blogs, pricing plans, products, and media yourself without calling a developer.",
    icon: LayoutDashboard,
    iconBoxClass: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "SaaS Auth, RBAC & Dashboards",
    desc: "Multi-tenant architecture, user roles, SSO login, analytics dashboards, and automated email/WhatsApp alerts.",
    icon: ShieldCheck,
    iconBoxClass: "bg-amber-100 text-amber-700",
  },
  {
    title: "6 Months Free Support",
    desc: "Free bug fixes, security checks, and minor updates for 6 months after launch so you stay worry-free.",
    icon: Headphones,
    iconBoxClass: "bg-rose-100 text-[#F43F5E]",
  },
];

export const TECH_STACK_CHIPS = [
  "React",
  "Next.js",
  "Flutter",
  "Laravel",
  "WordPress",
  "Node.js",
  "SharePoint SPFx",
];

export const INDUSTRY_ITEMS = [
  {
    label: "Shops, Retail & Showrooms",
    icon: Store,
    iconBoxClass: "bg-purple-50 text-[#7C3AED]",
  },
  {
    label: "Hotels, Resorts & Homestays",
    icon: Hotel,
    iconBoxClass: "bg-fuchsia-50 text-[#C026D3]",
  },
  {
    label: "Schools, Colleges & EdTech",
    icon: GraduationCap,
    iconBoxClass: "bg-indigo-50 text-indigo-700",
  },
  {
    label: "Hospitals, Clinics & Pharma",
    icon: Stethoscope,
    iconBoxClass: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "Builders & Real Estate",
    icon: Building2,
    iconBoxClass: "bg-amber-50 text-amber-700",
  },
  {
    label: "E-Commerce & D2C Brands",
    icon: ShoppingBag,
    iconBoxClass: "bg-rose-50 text-[#F43F5E]",
  },
  {
    label: "Professionals & Consultants",
    icon: Briefcase,
    iconBoxClass: "bg-cyan-50 text-cyan-700",
  },
  {
    label: "Trusts, Foundations & NGOs",
    icon: HeartHandshake,
    iconBoxClass: "bg-purple-50 text-[#7C3AED]",
  },
];

export const REGIONAL_CHIPS = [
  "Indore",
  "Bhopal",
  "Mumbai",
  "Bengaluru",
  "Delhi NCR",
  "United States",
  "United Kingdom",
  "Europe",
  "UAE & GCC",
  "APAC",
];

export const SUPPORT_COMMITMENTS = [
  {
    title: "Based in Indore — on-site & remote visits available",
    desc: "Work directly with our core engineering team.",
  },
  {
    title: "Onboarding & training in English & Hindi",
    desc: "Simple video walkthroughs for your internal team.",
  },
  {
    title: "Support by phone, Slack & WhatsApp",
    desc: "Mon–Sat, 9:30 AM – 7:30 PM IST + global overlap slots.",
  },
  {
    title: "Free demo & consultation before you decide",
    desc: "Zero obligation — clear scope and fixed estimate first.",
  },
];

export const DELIVERABLES_CHECKLIST = [
  "Business & SaaS marketing websites",
  "E-commerce stores with UPI / Stripe payments",
  "Headless CMS (WordPress, Strapi, Sanity)",
  "Multi-tenant SaaS portals & subscriptions",
  "Custom admin panels, RBAC & analytics",
  "Landing pages, SEO & Search Console setup",
  "Domain, cloud hosting & business email setup",
  "Ongoing maintenance, SLA & upgrades",
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Free Consultation",
    desc: "We understand your business, goals, and challenges. No cost — just a genuine conversation about what you need.",
  },
  {
    num: "02",
    title: "Clear Proposal",
    desc: "Detailed scope, fixed timeline, and transparent pricing. No hidden charges. Milestone-based payments.",
  },
  {
    num: "03",
    title: "Build & Review",
    desc: "We build in agile sprints and share live staging progress. You review, give feedback, and we refine.",
  },
  {
    num: "04",
    title: "Launch & Support",
    desc: "We deploy, train your team, and stay as long-term partners, with 6 months of free bug-fix support.",
  },
];

export const WEB_SAAS_FAQS = [
  {
    q: "Can you combine a marketing website, e-commerce store, CMS, and SaaS in one platform?",
    a: "Yes. We architect unified platforms where your SEO marketing site, headless CMS blog/pages, UPI/Stripe e-commerce checkout, and multi-tenant SaaS dashboard share one cohesive brand system and codebase.",
  },
  {
    q: "How long does it take to launch?",
    a: "A business website or CMS setup typically launches in 7–14 days. Full e-commerce stores go live in 3–5 weeks, and custom SaaS MVPs ship in 4–8 weeks with weekly live staging previews.",
  },
  {
    q: "Do I get full source code and IP ownership?",
    a: "100%. You receive full ownership of the Git repository, design assets, cloud setup, and database schema upon milestone completion—with no vendor lock-in.",
  },
  {
    q: "Can I update text, prices, photos, and blogs myself?",
    a: "Yes. Every project includes an intuitive admin panel or headless CMS (WordPress, Strapi, Sanity, or custom) so your team can edit content without calling a developer.",
  },
  {
    q: "Is post-launch support included?",
    a: "Every build comes with 6 months of free bug-fix and minor update support, plus phone, Slack, and WhatsApp assistance.",
  },
];

export const RELATED_SOLUTIONS = [
  {
    key: "mobile",
    title: "Mobile App Development",
    desc: "Android and iOS apps built with Flutter, published cleanly on both stores.",
    icon: Smartphone,
    iconBoxClass: "bg-purple-100 text-[#7C3AED]",
    targetPath: "/mobile-app-development",
  },
  {
    key: "saas",
    title: "Web Applications",
    desc: "Portals, CRMs, executive dashboards, and multi-tenant SaaS platforms.",
    icon: Globe,
    iconBoxClass: "bg-fuchsia-100 text-[#C026D3]",
    switchSlideKey: "saas",
  },
  {
    key: "all",
    title: "Custom Software",
    desc: "Built around your exact workflow, with 100% full source code ownership.",
    icon: Code2,
    iconBoxClass: "bg-indigo-100 text-indigo-700",
    switchSlideKey: "all",
  },
];
