import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api";
import "../styles/careers.css";

const MAX_RESUME_BYTES = 4 * 1024 * 1024; // 4 MB (Vercel serverless safe limit)
const ALLOWED_RESUME_REGEX = /\.(pdf|docx?)$/i;

const JOBS_DATA = [
  {
    id: "junior-flutter-developer",
    title: "Junior Flutter Developer",
    department: "Engineering",
    location: "Indore, MP",
    workMode: "Hybrid",
    workModeLabel: "In-Person / Hybrid",
    experience: "0–2 Yrs",
    skills: ["Flutter", "Dart", "REST APIs", "Firebase", "Git"],
    summary:
      "We are looking for an enthusiastic Junior Flutter Developer to help build sleek, high-performance cross-platform mobile apps for Android and iOS. You will collaborate directly with our UI/UX designers and backend engineers in Indore.",
    responsibilities: [
      "Develop and maintain responsive mobile interfaces using Flutter and Dart.",
      "Integrate RESTful APIs, Firebase authentication, push notifications, and cloud storage.",
      "Translate Figma wireframes into pixel-perfect, smooth 60fps UI components.",
      "Debug performance bottlenecks and participate in code reviews and sprint demos.",
    ],
    mustHave: [
      "Strong grasp of Dart programming and Flutter widget lifecycle.",
      "Hands-on experience with state management (Provider, Riverpod, or Bloc).",
      "Familiarity with REST API integration, JSON parsing, and Git version control.",
    ],
    niceToHave: [
      "Published app(s) on Google Play Store or Apple App Store.",
      "Basic familiarity with native Android/iOS build configurations.",
    ],
  },
  {
    id: "ui-ux-web-designer",
    title: "UI/UX & Web Designer",
    department: "Design",
    location: "Indore, MP",
    workMode: "Hybrid",
    workModeLabel: "Hybrid",
    experience: "1–3 Yrs",
    skills: [
      "Figma",
      "HTML/CSS",
      "Responsive Design",
      "Prototyping",
      "Design Systems",
    ],
    summary:
      "Craft intuitive user journeys, modern web interfaces, and scalable design systems for SaaS products, e-commerce storefronts, and mobile apps at Techquitoes Solutions.",
    responsibilities: [
      "Create user flows, wireframes, interactive prototypes, and high-fidelity UI designs in Figma.",
      "Build reusable component libraries and design tokens for web and mobile teams.",
      "Collaborate with frontend developers to ensure accurate implementation across breakpoints.",
      "Conduct heuristic evaluations and iterate on designs based on user feedback.",
    ],
    mustHave: [
      "1–3 years of proven UI/UX design experience with a strong portfolio.",
      "Mastery of Figma (Auto Layout, Variants, Interactive Prototyping).",
      "Solid understanding of responsive web typography, grid systems, and HTML/CSS.",
    ],
    niceToHave: [
      "Experience designing e-commerce checkout flows or analytics dashboards.",
      "Motion design or micro-interaction prototyping skills.",
    ],
  },
  {
    id: "power-bi-specialist",
    title: "Power BI & Data Analytics Specialist",
    department: "Data & Analytics",
    location: "Indore, MP",
    workMode: "Hybrid",
    workModeLabel: "Hybrid",
    experience: "2–4 Yrs",
    skills: ["Power BI", "SQL", "DAX", "Data Modeling", "ETL"],
    summary:
      "Turn complex client datasets into executive-ready visual intelligence. You will architect data models, write optimized DAX queries, and build interactive Power BI dashboards that drive business decisions.",
    responsibilities: [
      "Design, develop, and deploy interactive Power BI reports and executive dashboards.",
      "Write complex SQL queries and DAX measures for KPI tracking and forecasting.",
      "Clean, transform, and model multi-source data using Power Query (M) and ETL pipelines.",
      "Work directly with stakeholders to translate business questions into clear visual metrics.",
    ],
    mustHave: [
      "2+ years of hands-on experience building production Power BI dashboards.",
      "Strong proficiency in DAX, Power Query, star-schema data modeling, and SQL.",
      "Strong eye for data visualization clarity, layout hierarchy, and storytelling.",
    ],
    niceToHave: [
      "Experience with Python/Pandas for automated data preprocessing.",
      "Familiarity with Azure Data Factory, BigQuery, or Snowflake.",
    ],
  },
  {
    id: "fullstack-web-developer",
    title: "Full-Stack Web Developer",
    department: "Engineering",
    location: "Indore, MP",
    workMode: "In-Office",
    workModeLabel: "In-Office",
    experience: "1–3 Yrs",
    skills: [
      "React",
      "Node.js",
      "JavaScript",
      "Tailwind CSS",
      "MongoDB / PostgreSQL",
    ],
    summary:
      "Build fast, SEO-friendly web applications, custom e-commerce platforms, and client portals from database schema to polished frontend UI.",
    responsibilities: [
      "Architect and build modern web applications using React, Node.js, and Tailwind CSS.",
      "Design secure RESTful APIs, authentication flows, and database schemas.",
      "Optimize web performance, Core Web Vitals, and cross-browser responsiveness.",
      "Deploy and maintain production applications on cloud infrastructure.",
    ],
    mustHave: [
      "1–3 years of experience in full-stack JavaScript/TypeScript development.",
      "Proficiency in React, Node.js/Express, and relational or NoSQL databases.",
      "Clean coding practices and experience integrating third-party payment or CRM APIs.",
    ],
    niceToHave: [
      "Experience with Next.js, Shopify/WooCommerce headless setups, or Docker.",
    ],
  },
  {
    id: "ai-automation-engineer",
    title: "AI Workflow & Automation Engineer",
    department: "Engineering",
    location: "Indore, MP / Remote",
    workMode: "Remote",
    workModeLabel: "Remote / Hybrid",
    experience: "1–3 Yrs",
    skills: [
      "Python",
      "LLM APIs",
      "Prompt Engineering",
      "Zapier / Make / n8n",
      "RAG",
    ],
    summary:
      "Help Techquitoes and our clients automate operations using intelligent AI agents, LLM integrations, and no-code/low-code orchestration tools.",
    responsibilities: [
      "Design and deploy automated business workflows using n8n, Make, Zapier, and custom Python scripts.",
      "Integrate OpenAI, Gemini, and Anthropic APIs for document processing, chatbots, and lead qualification.",
      "Build Retrieval-Augmented Generation (RAG) pipelines connected to client knowledge bases.",
      "Benchmark prompt accuracy, latency, and token efficiency across workflows.",
    ],
    mustHave: [
      "Strong Python scripting skills and comfort working with REST APIs and webhooks.",
      "Hands-on experience building automations with LLM APIs and tools like n8n or Make.",
      "Structured approach to prompt engineering and error handling.",
    ],
    niceToHave: [
      "Experience with vector databases (Pinecone, pgvector) or LangChain.",
    ],
  },
];

const DEPARTMENT_FILTERS = [
  { key: "All", label: "All Roles" },
  { key: "Engineering", label: "Engineering" },
  { key: "Design", label: "Design" },
  { key: "Data & Analytics", label: "Data & Analytics" },
];

const CULTURE_PERKS = [
  {
    title: "Modern Tech & AI Stack",
    description:
      "Build real-world products using Flutter, React, Tailwind CSS, Power BI, and generative AI automation pipelines.",
    iconBg: "bg-careers-50 text-careers-600",
    iconPath:
      "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "Flexible Hybrid Culture",
    description:
      "Balanced in-office collaboration in Indore paired with hybrid flexibility so you can do your deepest work.",
    iconBg: "bg-cyan-50 text-cyan-600",
    iconPath: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Direct Mentorship & Growth",
    description:
      "Work closely with senior engineers, data architects, and founders with clear career progression paths.",
    iconBg: "bg-amber-50 text-amber-600",
    iconPath: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  },
  {
    title: "Impactful Client Projects",
    description:
      "Deliver end-to-end e-commerce platforms, enterprise analytics, and mobile apps used by thousands of customers.",
    iconBg: "bg-emerald-50 text-emerald-600",
    iconPath:
      "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
  },
];

const INITIAL_FORM_STATE = {
  role: JOBS_DATA[0].id,
  name: "",
  email: "",
  phone: "",
  portfolio: "",
  note: "",
};

const Careers = () => {
  const { search, hash } = useLocation();
  const drawerScrollRef = useRef(null);
  const fileInputRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [workMode, setWorkMode] = useState("All");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState("details");
  const [activeJobId, setActiveJobId] = useState(JOBS_DATA[0].id);

  const [formState, setFormState] = useState(INITIAL_FORM_STATE);
  const [resumeFile, setResumeFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedInfo, setSubmittedInfo] = useState(null);

  const activeJob = useMemo(
    () => JOBS_DATA.find((job) => job.id === activeJobId) || JOBS_DATA[0],
    [activeJobId]
  );

  const openJobDrawer = (jobId, initialTab = "details") => {
    const matched = JOBS_DATA.find((job) => job.id === jobId) || JOBS_DATA[0];
    setActiveJobId(matched.id);
    setFormState((prev) => ({
      ...prev,
      role: jobId ? matched.id : "general",
    }));
    setSubmitError("");
    setSubmittedInfo(null);
    setDrawerTab(initialTab);
    setDrawerOpen(true);
    if (drawerScrollRef.current) {
      drawerScrollRef.current.scrollTop = 0;
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(search);
    const roleSlug = params.get("role");
    if (roleSlug) {
      window.scrollTo(0, 0);
      const matchedJob = JOBS_DATA.find((job) => job.id === roleSlug);
      if (matchedJob) {
        openJobDrawer(matchedJob.id, "details");
      }
      return undefined;
    }

    if (hash) {
      const targetId = hash.replace("#", "");
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo(0, 0);
    return undefined;
  }, [search, hash]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEsc = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleEsc);
    };
  }, [drawerOpen]);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return JOBS_DATA.filter((job) => {
      const matchesDept =
        department === "All" || job.department === department;
      const matchesMode = workMode === "All" || job.workMode === workMode;
      const searchableText = [
        job.title,
        job.department,
        job.location,
        job.workModeLabel,
        ...job.skills,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = !query || searchableText.includes(query);
      return matchesDept && matchesMode && matchesQuery;
    });
  }, [searchQuery, department, workMode]);

  const switchDrawerTab = (tab) => {
    setDrawerTab(tab);
    if (drawerScrollRef.current) {
      drawerScrollRef.current.scrollTop = 0;
    }
  };

  const resetAllFilters = () => {
    setSearchQuery("");
    setDepartment("All");
    setWorkMode("All");
  };

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setResumeFile(null);
      return;
    }
    if (!ALLOWED_RESUME_REGEX.test(file.name)) {
      const msg = "Please upload a PDF, DOC, or DOCX file.";
      setSubmitError(msg);
      toast.error(msg);
      e.target.value = "";
      setResumeFile(null);
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      const msg = "Resume file must be 4 MB or smaller.";
      setSubmitError(msg);
      toast.error(msg);
      e.target.value = "";
      setResumeFile(null);
      return;
    }
    setSubmitError("");
    setResumeFile(file);
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const name = formState.name.trim();
    const email = formState.email.trim();
    const phone = formState.phone.trim();

    if (!name || !email.includes("@") || !phone) {
      const msg = "Please fill in your full name, valid email address, and phone number.";
      setSubmitError(msg);
      toast.error(msg);
      return;
    }

    if (!resumeFile) {
      const msg = "Please upload your Resume / CV (PDF, DOC, or DOCX up to 4MB).";
      setSubmitError(msg);
      toast.error(msg);
      return;
    }

    const matchedRole = JOBS_DATA.find((job) => job.id === formState.role);
    const roleLabel = matchedRole
      ? `${matchedRole.title} (${matchedRole.location})`
      : "General / Spontaneous Application";

    const payload = new FormData();
    payload.append("role", formState.role);
    payload.append("role_label", roleLabel);
    payload.append("name", name);
    payload.append("email", email);
    payload.append("phone", phone);
    if (formState.portfolio.trim()) {
      payload.append("portfolio", formState.portfolio.trim());
    }
    if (formState.note.trim()) {
      payload.append("note", formState.note.trim());
    }
    payload.append("resume", resumeFile);

    setSubmitError("");
    setSubmitting(true);

    try {
      const response = await api.post("/api/careers", payload);
      const refId =
        response.data?.ref_id ||
        `TQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

      toast.success("Application submitted successfully!");
      setSubmittedInfo({
        name,
        roleLabel,
        refId,
      });

      setFormState((prev) => ({
        ...INITIAL_FORM_STATE,
        role: prev.role,
      }));
      setResumeFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      if (drawerScrollRef.current) {
        drawerScrollRef.current.scrollTop = 0;
      }
    } catch (error) {
      console.error("Career application submit error:", error);
      const errMsg =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Could not submit your application. Please try again.";
      setSubmitError(errMsg);
      toast.error(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-slate-50 font-sans text-slate-900 antialiased selection:bg-careers-600 selection:text-white">
      {/* 1. HERO SECTION */}
      <section
        id="top"
        className="relative overflow-hidden bg-slate-900 pb-20 pt-28 text-white sm:pb-28 sm:pt-32"
      >
        {/* Decorative Background Mesh */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-careers-600/20 blur-3xl" />
          <div className="absolute -left-24 top-1/2 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] opacity-25 [background-size:24px_24px]" />
        </div>

        <div className="relative mx-auto w-[94%] max-w-[1440px]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-careers-200 sm:text-sm">
              <svg
                className="h-4 w-4 text-careers-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>Hiring in Indore, Madhya Pradesh &amp; Hybrid</span>
            </div>

            <h1 className="mb-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Build Digital Products{" "}
              <span className="bg-gradient-to-r from-careers-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                That Matter
              </span>
            </h1>

            <p className="mb-8 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-xl">
              Join Techquitoes Solutions to craft high-impact web platforms,
              Flutter mobile apps, Power BI intelligence dashboards, and AI
              automation workflows for ambitious brands worldwide.
            </p>

            <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <a
                href="#jobs-section"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-careers-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-careers-600/30 transition hover:bg-careers-500"
              >
                <span>Explore Open Roles</span>
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => openJobDrawer("", "apply")}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/15"
              >
                <span>Submit General Application</span>
              </button>
            </div>
          </div>

          {/* Quick Highlights Bar */}
          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-10 sm:grid-cols-3 sm:gap-6">
            <div className="flex items-start gap-3.5">
              <div className="rounded-xl border border-careers-500/20 bg-careers-500/15 p-2.5 text-careers-400">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Hybrid &amp; In-Office in Indore
                </h3>
                <p className="mt-0.5 text-sm text-slate-400">
                  Collaborative studio environment with flexible work modes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/15 p-2.5 text-cyan-400">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Modern AI &amp; Cloud Stack
                </h3>
                <p className="mt-0.5 text-sm text-slate-400">
                  Hands-on work with Flutter, React, Power BI, and LLM APIs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/15 p-2.5 text-emerald-400">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Fast-Track Hiring Process
                </h3>
                <p className="mt-0.5 text-sm text-slate-400">
                  Direct skill assessment &amp; founder-level conversations within
                  days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY WORK WITH US (CULTURE & PERKS) */}
      <section
        id="culture"
        className="mx-auto w-[94%] max-w-[1440px] scroll-mt-16 py-16 sm:scroll-mt-[72px] sm:py-20"
      >
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-careers-600 sm:text-sm">
            Life at Techquitoes
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
            Why Builders &amp; Designers Love Working Here
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            We combine agency agility with deep engineering craft—giving you
            ownership from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CULTURE_PERKS.map((perk) => (
            <div
              key={perk.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:border-careers-200 hover:shadow-md"
            >
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${perk.iconBg}`}
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={perk.iconPath}
                  />
                </svg>
              </div>
              <h3 className="mb-2 font-display text-lg font-bold text-slate-900">
                {perk.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {perk.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE JOB BOARD (SEARCH, FILTERS & LISTINGS) */}
      <section
        id="jobs-section"
        className="scroll-mt-16 border-t border-slate-200/80 bg-white py-16 sm:scroll-mt-[72px] sm:py-20"
      >
        <div className="mx-auto w-[94%] max-w-[1440px]">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-careers-600 sm:text-sm">
                Open Vacancies
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
                Find Your Next Role at Techquitoes
              </h2>
            </div>
            <p className="text-sm font-medium text-slate-500">
              Showing{" "}
              <span className="font-bold text-slate-900">
                {filteredJobs.length}
              </span>{" "}
              open positions
            </p>
          </div>

          {/* Search & Filter Control Box */}
          <div className="mb-8 space-y-5 rounded-2xl border border-slate-200/90 bg-slate-50 p-4 sm:p-6">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Search Bar */}
              <div className="relative lg:col-span-8">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by role title, tech stack, or skill (e.g. Flutter, Power BI, Figma, React, AI)..."
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-10 text-sm text-slate-900 placeholder-slate-400 transition focus:border-careers-500 focus:outline-none focus:ring-2 focus:ring-careers-500"
                />
                {searchQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3.5 text-slate-400 hover:text-slate-600"
                    title="Clear search"
                    aria-label="Clear search"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                )}
              </div>

              {/* Work Mode Filter */}
              <div className="flex items-center gap-2 lg:col-span-4">
                <label
                  htmlFor="workModeSelect"
                  className="whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  Work Mode:
                </label>
                <select
                  id="workModeSelect"
                  value={workMode}
                  onChange={(e) => setWorkMode(e.target.value)}
                  className="w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm font-medium text-slate-800 transition focus:border-careers-500 focus:outline-none focus:ring-2 focus:ring-careers-500"
                >
                  <option value="All">All Work Modes</option>
                  <option value="In-Office">In-Office (Indore)</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>
            </div>

            {/* Department Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Department:
              </span>
              {DEPARTMENT_FILTERS.map((dept) => {
                const isActive = department === dept.key;
                return (
                  <button
                    key={dept.key}
                    type="button"
                    onClick={() => setDepartment(dept.key)}
                    className={
                      isActive
                        ? "cursor-pointer rounded-full bg-careers-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition sm:text-sm"
                        : "cursor-pointer rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-careers-300 hover:text-careers-600 sm:text-sm"
                    }
                  >
                    {dept.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Job Cards List / Empty State */}
          {filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openJobDrawer(job.id, "details")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openJobDrawer(job.id, "details");
                    }
                  }}
                  className="group flex cursor-pointer flex-col justify-between gap-5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:border-careers-400 hover:shadow-md sm:p-6 lg:flex-row lg:items-center"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-careers-100 bg-careers-50 px-2.5 py-0.5 text-xs font-semibold text-careers-700">
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                        <svg
                          className="h-3.5 w-3.5 text-slate-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                        </svg>
                        {job.location}
                      </span>
                      <span className="text-slate-300">&bull;</span>
                      <span className="text-xs font-medium text-slate-600">
                        {job.workModeLabel}
                      </span>
                      <span className="text-slate-300">&bull;</span>
                      <span className="text-xs font-medium text-slate-600">
                        {job.experience}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-900 transition group-hover:text-careers-600">
                      {job.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 pt-0.5">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 lg:justify-end lg:border-t-0 lg:pt-0">
                    <span className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition group-hover:bg-careers-600">
                      <span>View Details &amp; Apply</span>
                      <svg
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-16 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-200/70 text-slate-500">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                No matching positions found
              </h3>
              <p className="mx-auto mb-5 mt-1 max-w-md text-sm text-slate-600">
                Try adjusting your search keywords, switching departments, or
                resetting filters to see all available roles.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-careers-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-careers-700"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. SLIDE-OVER JOB DETAIL & APPLICATION DRAWER */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[70]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawerJobTitle"
        >
          {/* Dark Overlay */}
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
          />

          {/* Drawer Panel */}
          <div className="fixed inset-y-0 right-0 z-10 flex w-full max-w-2xl flex-col bg-white shadow-2xl">
            {/* Top Sticky Header */}
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full border border-careers-500/30 bg-careers-500/20 px-2.5 py-0.5 text-xs font-semibold text-careers-300">
                  {activeJob.department}
                </span>
                <span className="text-xs font-medium text-slate-300">
                  {activeJob.location} &bull; {activeJob.workModeLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="cursor-pointer rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                aria-label="Close drawer"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Drawer Tabs */}
            <div className="flex items-center gap-6 border-b border-slate-200 bg-slate-50 px-6 pt-3">
              <button
                type="button"
                onClick={() => switchDrawerTab("details")}
                className={
                  drawerTab === "details"
                    ? "cursor-pointer border-b-2 border-careers-600 pb-3 text-sm font-semibold text-careers-600 transition"
                    : "cursor-pointer border-b-2 border-transparent pb-3 text-sm font-semibold text-slate-500 transition hover:text-slate-800"
                }
              >
                Role Overview &amp; Requirements
              </button>
              <button
                type="button"
                onClick={() => switchDrawerTab("apply")}
                className={
                  drawerTab === "apply"
                    ? "cursor-pointer border-b-2 border-careers-600 pb-3 text-sm font-semibold text-careers-600 transition"
                    : "cursor-pointer border-b-2 border-transparent pb-3 text-sm font-semibold text-slate-500 transition hover:text-slate-800"
                }
              >
                Apply for this Role
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              ref={drawerScrollRef}
              className="drawer-scroll flex-1 overflow-y-auto p-6 sm:p-8"
            >
              {drawerTab === "details" ? (
                <div className="space-y-6">
                  <div>
                    <h2
                      id="drawerJobTitle"
                      className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl"
                    >
                      {activeJob.title}
                    </h2>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-600 sm:text-sm">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 font-medium">
                        <svg
                          className="h-4 w-4 text-slate-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                        </svg>
                        <span>
                          {activeJob.location} ({activeJob.workModeLabel})
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 font-medium">
                        <svg
                          className="h-4 w-4 text-slate-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                        <span>{activeJob.experience} Experience</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
                        Full-Time
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-careers-100 bg-careers-50/70 p-4 text-sm leading-relaxed text-slate-700">
                    {activeJob.summary}
                  </div>

                  <div>
                    <h3 className="mb-3 font-display text-base font-bold text-slate-900">
                      Key Responsibilities
                    </h3>
                    <ul className="list-disc space-y-2.5 pl-5 text-sm text-slate-600">
                      {activeJob.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-3 font-display text-base font-bold text-slate-900">
                      Must-Have Skills &amp; Qualifications
                    </h3>
                    <ul className="list-disc space-y-2.5 pl-5 text-sm text-slate-600">
                      {activeJob.mustHave.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-3 font-display text-base font-bold text-slate-900">
                      Nice-to-Have
                    </h3>
                    <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
                      {activeJob.niceToHave.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-2.5 font-display text-base font-bold text-slate-900">
                      Core Tech &amp; Tools
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {activeJob.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : !submittedInfo ? (
                <div>
                  <div className="mb-6">
                    <h2
                      id="drawerJobTitle"
                      className="font-display text-2xl font-extrabold text-slate-900"
                    >
                      Submit Your Application
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Complete the form below. Our hiring team in Indore reviews
                      every application directly.
                    </p>
                  </div>

                  <form
                    onSubmit={handleApplicationSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div>
                      <label
                        htmlFor="applicantRole"
                        className="mb-1.5 block text-sm font-semibold text-slate-800"
                      >
                        Role Applying For{" "}
                        <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="applicantRole"
                        required
                        value={formState.role}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, role: e.target.value }))
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 transition focus:border-careers-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-careers-500"
                      >
                        {JOBS_DATA.map((job) => (
                          <option key={job.id} value={job.id}>
                            {job.title} ({job.location})
                          </option>
                        ))}
                        <option value="general">
                          General / Spontaneous Application
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="applicantName"
                        className="mb-1.5 block text-sm font-semibold text-slate-800"
                      >
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="applicantName"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="e.g. Aarav Sharma"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-careers-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-careers-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="applicantEmail"
                          className="mb-1.5 block text-sm font-semibold text-slate-800"
                        >
                          Email Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="applicantEmail"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              email: e.target.value,
                            }))
                          }
                          placeholder="aarav@example.com"
                          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-careers-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-careers-500"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="applicantPhone"
                          className="mb-1.5 block text-sm font-semibold text-slate-800"
                        >
                          Phone Number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          id="applicantPhone"
                          required
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              phone: e.target.value,
                            }))
                          }
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-careers-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-careers-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="applicantPortfolio"
                        className="mb-1.5 block text-sm font-semibold text-slate-800"
                      >
                        Portfolio / GitHub / LinkedIn URL
                      </label>
                      <input
                        type="url"
                        id="applicantPortfolio"
                        value={formState.portfolio}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            portfolio: e.target.value,
                          }))
                        }
                        placeholder="https://github.com/username or https://linkedin.com/in/username"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-careers-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-careers-500"
                      />
                    </div>

                    <div>
                      <span className="mb-1.5 block text-sm font-semibold text-slate-800">
                        Resume / CV (PDF or DOCX){" "}
                        <span className="text-rose-500">*</span>
                      </span>
                      <label
                        htmlFor="applicantResume"
                        className={`flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition ${
                          resumeFile
                            ? "border-emerald-400 bg-emerald-50/40"
                            : "border-slate-300 bg-slate-50 hover:border-careers-500 hover:bg-careers-50/40"
                        }`}
                      >
                        <svg
                          className="mb-2 h-8 w-8 text-careers-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                          />
                        </svg>
                        {resumeFile ? (
                          <span className="text-sm font-medium text-slate-700">
                            <span className="font-semibold text-emerald-700">
                              {resumeFile.name}
                            </span>{" "}
                            ({(resumeFile.size / 1024 / 1024).toFixed(2)} MB)
                          </span>
                        ) : (
                          <span className="text-sm font-medium text-slate-700">
                            Click to upload your resume{" "}
                            <span className="text-careers-600 underline">
                              or browse
                            </span>
                          </span>
                        )}
                        <span className="mt-1 text-xs text-slate-400">
                          PDF, DOC, DOCX up to 4MB
                        </span>
                        <input
                          ref={fileInputRef}
                          type="file"
                          id="applicantResume"
                          accept=".pdf,.doc,.docx"
                          onChange={handleResumeChange}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label
                        htmlFor="applicantNote"
                        className="mb-1.5 block text-sm font-semibold text-slate-800"
                      >
                        Why are you a great fit for Techquitoes?
                      </label>
                      <textarea
                        id="applicantNote"
                        rows={3}
                        value={formState.note}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, note: e.target.value }))
                        }
                        placeholder="Share a quick highlight of a project you built, your current notice period, or why this role excites you..."
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-careers-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-careers-500"
                      />
                    </div>

                    {submitError && (
                      <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-careers-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-careers-600/25 transition hover:bg-careers-700 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
                    >
                      <span>
                        {submitting ? "Submitting..." : "Submit Application"}
                      </span>
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </button>
                  </form>
                </div>
              ) : (
                <div className="px-4 py-10 text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <svg
                      className="h-9 w-9"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="mb-3 inline-block rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                    Ref ID: {submittedInfo.refId}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-slate-900">
                    Application Received!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Thank you,{" "}
                    <span className="font-semibold text-slate-900">
                      {submittedInfo.name}
                    </span>
                    ! Your application for{" "}
                    <span className="font-semibold text-careers-600">
                      {submittedInfo.roleLabel}
                    </span>{" "}
                    has been logged and routed directly to our hiring desk (
                    <span className="font-mono text-xs text-slate-800">
                      hello@techquitoes.com
                    </span>
                    ).
                  </p>
                  <div className="mx-auto mt-6 max-w-md rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500">
                    Our team typically reviews profiles within 3–5 business days
                    and reaches out via email or phone for an introductory call.
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-7 cursor-pointer rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Back to Open Positions
                  </button>
                </div>
              )}
            </div>

            {/* Sticky Footer CTA inside Details Tab */}
            {drawerTab === "details" && (
              <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 p-4 sm:px-8">
                <div className="hidden text-xs text-slate-500 sm:block">
                  Ready to join our Indore team?
                </div>
                <button
                  type="button"
                  onClick={() => switchDrawerTab("apply")}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-careers-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-careers-600/20 transition hover:bg-careers-700 sm:w-auto"
                >
                  <span>Apply Now for This Position</span>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};

export default Careers;
