import {
  BellRing,
  Bot,
  CalendarCheck,
  CreditCard,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  Navigation,
  Receipt,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Store,
  Users,
  Webhook,
} from "lucide-react";

export const MOBILE_HERO_SLIDES = [
  {
    key: "all",
    label: "All-in-One Flutter Apps",
    badge: "Flutter Android + iOS · REST APIs · Payments · GPS · AI",
    titleLine1: "Flutter Mobile Apps",
    titleAccent: "For Android, iOS & Real Business Ops",
    desc: "One clean Flutter codebase for Google Play and Apple App Store — connected to REST APIs, instant UPI/Stripe payments, live e-commerce stores, real-time GPS & Maps tracking, offline business shops, and AI copilots.",
    card: {
      domain: "app.android + ios.flutter",
      status: "Play & App Store",
      eyebrow: "Single Codebase · Dual Store",
      title: "Ship Android & iOS Together",
      timelineLabel: "MVP Launch",
      timelineValue: "4–8 Weeks",
      metrics: [
        { val: "60fps", label: "Native Feel", cls: "text-[#1E1B4B]" },
        { val: "1 Code", label: "iOS + Android", cls: "text-[#7C3AED]" },
        { val: "6 Mos", label: "Free Support", cls: "text-emerald-600" },
      ],
      checklist: [
        "Secure REST API, GraphQL & Webhook Sync",
        "UPI, Razorpay, Stripe & Live Store Checkout",
        "Live GPS Maps, Offline Sync & AI Assistants",
      ],
      cta: "Request Free App Demo & Estimate",
    },
  },
  {
    key: "apis",
    label: "REST APIs & Backend",
    badge: "API Integration · Node.js · Laravel · FastAPI",
    titleLine1: "REST API & Backend Sync",
    titleAccent: "Fast, Secure & Offline-Ready",
    desc: "We connect your Flutter app seamlessly to existing websites, ERPs, CRMs, or custom cloud APIs with JWT authentication, encrypted caching, and automatic offline-to-online sync.",
    card: {
      domain: "api.yourplatform.com/v1",
      status: "TLS + JWT Secured",
      eyebrow: "Connected Mobile Architecture",
      title: "Real-Time Data With Zero Lag",
      timelineLabel: "API Setup",
      timelineValue: "1–3 Weeks",
      metrics: [
        { val: "REST", label: "GraphQL / WS", cls: "text-[#1E1B4B]" },
        { val: "Offline", label: "Local Cache", cls: "text-[#7C3AED]" },
        { val: "99.9%", label: "API Uptime", cls: "text-emerald-600" },
      ],
      checklist: [
        "Connects to Existing Web, ERP & CRM APIs",
        "JWT Token Refresh & Biometric App Lock",
        "Offline Queue Sync When Signal Returns",
      ],
      cta: "Discuss Your API Integration",
    },
  },
  {
    key: "payments",
    label: "Payments & Live Stores",
    badge: "E-Commerce · UPI · Razorpay · Stripe · POS",
    titleLine1: "Payments & Live Stores",
    titleAccent: "Sell Online & In-Shop Seamlessly",
    desc: "Launch high-converting mobile storefronts and offline retail shop apps with live inventory sync, GST invoices, coupons, subscriptions, and instant UPI/card checkout.",
    card: {
      domain: "store.yourbrand.app",
      status: "Instant Checkout",
      eyebrow: "Live Store & Retail Shop",
      title: "One-Tap Payments & Order Sync",
      timelineLabel: "Go Live",
      timelineValue: "4–6 Weeks",
      metrics: [
        { val: "UPI", label: "Razorpay / Stripe", cls: "text-[#1E1B4B]" },
        { val: "Live", label: "Stock Sync", cls: "text-[#7C3AED]" },
        { val: "POS", label: "Shop Ready", cls: "text-emerald-600" },
      ],
      checklist: [
        "Cart, Coupons, Wallet & GST PDF Invoices",
        "Automated WhatsApp & Push Order Alerts",
        "Works for Online Store & Offline Shop Desk",
      ],
      cta: "Build Your Mobile Store App",
    },
  },
  {
    key: "gps",
    label: "Live GPS & Maps",
    badge: "Google Maps · Live Tracking · Geofencing",
    titleLine1: "Live GPS, Maps & Field Ops",
    titleAccent: "Track Teams & Deliveries Live",
    desc: "Real-time rider tracking, route optimization, branch locators, ETA notifications, and geofenced staff attendance built smoothly inside Flutter for Android and iOS.",
    card: {
      domain: "maps.tracker.flutter",
      status: "Live Telemetry",
      eyebrow: "Maps & Location Intelligence",
      title: "Real-Time Routes & Geofences",
      timelineLabel: "Module Setup",
      timelineValue: "2–4 Weeks",
      metrics: [
        { val: "Live", label: "GPS Tracking", cls: "text-[#1E1B4B]" },
        { val: "ETA", label: "Smart Routes", cls: "text-[#7C3AED]" },
        { val: "Geo", label: "Check-Ins", cls: "text-emerald-600" },
      ],
      checklist: [
        "Google Maps & Mapbox Live Pin Movement",
        "Delivery Driver App + Customer Tracking",
        "Geofenced Field Sales & Attendance Logs",
      ],
      cta: "Plan Your Tracking App",
    },
  },
  {
    key: "ai",
    label: "AI & Smart Features",
    badge: "AI Assistants · Voice Search · OCR Scanning",
    titleLine1: "AI-Powered Mobile Apps",
    titleAccent: "Smarter Everyday Experiences",
    desc: "Embed conversational AI chat, voice-to-order search, OCR receipt/KYC scanning, and personalized recommendations directly inside your Flutter mobile app.",
    card: {
      domain: "ai.copilot.mobile",
      status: "AI-Native Mobile",
      eyebrow: "Intelligent Mobile UX",
      title: "Automate Support & Data Entry",
      timelineLabel: "AI Module",
      timelineValue: "2–5 Weeks",
      metrics: [
        { val: "OCR", label: "Scan & Extract", cls: "text-[#1E1B4B]" },
        { val: "24/7", label: "AI Assistant", cls: "text-[#7C3AED]" },
        { val: "Voice", label: "Smart Search", cls: "text-emerald-600" },
      ],
      checklist: [
        "In-App AI Support Chat & Smart Triage",
        "Camera OCR for Invoices, IDs & Receipts",
        "Personalized Feeds & Voice Commands",
      ],
      cta: "Add AI to Your Mobile App",
    },
  },
];

export const MOBILE_INTEGRATIONS = [
  {
    title: "REST APIs & Real-Time Sync",
    desc: "Seamless integration with Node.js, Laravel, Python FastAPI, ERP/CRM backends, WebSockets, JWT auth, and automated retry queues.",
    icon: Webhook,
    iconBoxClass: "bg-purple-100 text-[#7C3AED]",
  },
  {
    title: "Payments & Live Stores",
    desc: "One-tap UPI, Razorpay, Stripe, Apple/Google Pay, subscriptions, GST invoices, live stock sync, coupons, and WhatsApp order alerts.",
    icon: CreditCard,
    iconBoxClass: "bg-fuchsia-100 text-[#C026D3]",
  },
  {
    title: "Live GPS, Maps & Geofencing",
    desc: "Google Maps & Mapbox integration for real-time delivery tracking, field-rep routes, branch locators, ETA alerts, and attendance geofencing.",
    icon: MapPin,
    iconBoxClass: "bg-indigo-100 text-indigo-700",
  },
  {
    title: "Online + Offline Business Shops",
    desc: "Offline-first SQLite/Hive storage so retail counters, field sales, and billing apps keep taking orders with zero internet — syncing automatically when online.",
    icon: Store,
    iconBoxClass: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "AI & Smart Capabilities",
    desc: "In-app AI chat assistants, voice-to-order search, OCR receipt/KYC scanning, smart product recommendations, and automated support triage.",
    icon: Sparkles,
    iconBoxClass: "bg-amber-100 text-amber-700",
  },
  {
    title: "Store Launch & 6 Mos Support",
    desc: "Full Google Play & Apple App Store submission, FCM push notifications, crash analytics, biometric login, and 6 months of free bug-fix support.",
    icon: BellRing,
    iconBoxClass: "bg-rose-100 text-[#F43F5E]",
  },
];

export const MOBILE_TECH_STACK = [
  "Flutter",
  "Dart",
  "REST API",
  "Firebase",
  "Google Maps",
  "Razorpay / Stripe",
  "OpenAI / Gemini",
];

export const MOBILE_USE_CASES = [
  {
    label: "D2C & Grocery Delivery Apps",
    icon: ShoppingBag,
    iconBoxClass: "bg-purple-50 text-[#7C3AED]",
  },
  {
    label: "Live Fleet, Rider & GPS Tracking",
    icon: Navigation,
    iconBoxClass: "bg-fuchsia-50 text-[#C026D3]",
  },
  {
    label: "Offline Retail POS & Shop Billing",
    icon: Receipt,
    iconBoxClass: "bg-indigo-50 text-indigo-700",
  },
  {
    label: "Clinic Booking & Telehealth Apps",
    icon: Stethoscope,
    iconBoxClass: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "Field Sales & Pharma e-Detailing",
    icon: Users,
    iconBoxClass: "bg-amber-50 text-amber-700",
  },
  {
    label: "Booking, Salon & Home Services",
    icon: CalendarCheck,
    iconBoxClass: "bg-rose-50 text-[#F43F5E]",
  },
  {
    label: "EdTech, Courses & Quiz Apps",
    icon: GraduationCap,
    iconBoxClass: "bg-cyan-50 text-cyan-700",
  },
  {
    label: "AI Assistants & Voice Apps",
    icon: Bot,
    iconBoxClass: "bg-purple-50 text-[#7C3AED]",
  },
];

export const MOBILE_REGIONAL_CHIPS = [
  "Indore",
  "Bhopal",
  "Mumbai",
  "Bengaluru",
  "Delhi NCR",
  "United States",
  "United Kingdom",
  "UAE & GCC",
  "APAC",
];

export const MOBILE_SUPPORT_COMMITMENTS = [
  {
    title: "End-to-end Google Play & App Store publishing",
    desc: "We handle builds, certificates, screenshots & review approvals.",
  },
  {
    title: "Weekly APK / TestFlight staging builds",
    desc: "Test every new feature directly on your own phone during sprints.",
  },
  {
    title: "Direct support via WhatsApp, Slack & Call",
    desc: "English & Hindi communication with dedicated mobile architects.",
  },
  {
    title: "100% source code & IP ownership",
    desc: "Full Flutter repository, API docs, and Figma files handed to you.",
  },
];

export const MOBILE_DELIVERABLES = [
  "Flutter Android & iOS apps (1 codebase)",
  "REST API, GraphQL & Webhook integration",
  "UPI, Razorpay, Stripe & live store checkout",
  "Live GPS, Google Maps & route tracking",
  "Offline-first SQLite sync for business shops",
  "AI chat, voice search & OCR bill scanning",
  "FCM push notifications & biometric login",
  "Play Store & App Store launch + 6 mo support",
];

export const MOBILE_PROCESS_STEPS = [
  {
    num: "01",
    title: "Free Consultation",
    desc: "We map your app flows, API integrations, payment gateways, and store requirements with zero obligation.",
  },
  {
    num: "02",
    title: "UI/UX & Proposal",
    desc: "Interactive Figma prototype, fixed timeline, milestone pricing, and clear API schema before coding starts.",
  },
  {
    num: "03",
    title: "Build & Test",
    desc: "Flutter sprints with weekly Android APK & iOS TestFlight previews for real-device review and feedback.",
  },
  {
    num: "04",
    title: "Launch & Support",
    desc: "We publish to Google Play & Apple App Store, hand over full source code, and provide 6 months free support.",
  },
];

export const MOBILE_FAQS = [
  {
    q: "Do you build both Android and iOS apps from a single Flutter codebase?",
    a: "Yes. Using Flutter allows us to deliver native-grade 60fps performance on both Google Play and Apple App Store from one unified codebase — saving time and maintenance cost.",
  },
  {
    q: "Can you connect the mobile app to our existing website or ERP REST APIs?",
    a: "Yes. We integrate cleanly with REST APIs, GraphQL, WebSockets, WordPress/WooCommerce, Laravel, Node.js, Python FastAPI, and custom ERP/CRM databases.",
  },
  {
    q: "Which payment gateways and store features do you support?",
    a: "We integrate UPI, Razorpay, Stripe, Apple Pay, Google Pay, subscriptions, GST invoices, coupons, order tracking, and automated WhatsApp/push notifications.",
  },
  {
    q: "Will the app work for offline business shops or low-network areas?",
    a: "Yes. We build offline-first storage using SQLite/Hive so retail counters and field reps can capture orders, invoices, or check-ins offline and auto-sync when connected.",
  },
  {
    q: "Can you add AI features like chatbots, voice search, or OCR scanning?",
    a: "Absolutely. We embed AI chat assistants, voice-to-order search, camera OCR for invoices/IDs, and smart product recommendations directly inside your Flutter mobile app.",
  },
];

export const MOBILE_RELATED_SOLUTIONS = [
  {
    key: "web-saas",
    title: "Website, E-Commerce & SaaS",
    desc: "Fast SEO websites, headless CMS platforms, online stores, and multi-tenant SaaS.",
    ctaLabel: "View Services 1",
    icon: Globe,
    iconBoxClass: "bg-purple-100 text-[#7C3AED]",
    targetPath: "/web-saas-development",
  },
  {
    key: "ai-division",
    title: "AI Solutions & Agents",
    desc: "Autonomous AI agents, RAG pipelines, voice assistants, and smart automation.",
    ctaLabel: "Explore AI Division",
    icon: Sparkles,
    iconBoxClass: "bg-fuchsia-100 text-[#C026D3]",
    homeSection: { id: "what-we-build", audience: "startup" },
  },
  {
    key: "portfolio",
    title: "Portfolio & Case Studies",
    desc: "See real-world apps, dashboards, and enterprise platforms we have shipped.",
    ctaLabel: "Browse Portfolio",
    icon: Layers,
    iconBoxClass: "bg-indigo-100 text-indigo-700",
    homeSection: { id: "portfolio", audience: "business" },
  },
];
