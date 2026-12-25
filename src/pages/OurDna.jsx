import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCode2,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
  Users,
  X,
  Zap,
} from "lucide-react";
import "../styles/ourDna.css";

const HERO_SLIDES = [
  {
    id: 0,
    tabLabel: "Company",
    tabIndex: "01",
    badge: "01 · Techquitoes Solutions · Indore HQ",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80",
    imageAlt: "Modern corporate architecture and workspace",
    heading:
      "Enterprise Software & Digital Engineering, Built from Indore for Global Teams.",
    isMainHeading: true,
    description:
      "Bridging senior PMO governance, full-stack product engineering, and practical data analytics to deliver reliable software without bloated agency overhead.",
    secondaryHref: "#leadership",
    secondaryLabel: "Explore Leadership",
  },
  {
    id: 1,
    tabLabel: "Delivery",
    tabIndex: "02",
    badge: "02 · Disciplined Execution",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=80",
    imageAlt: "Collaborative engineering delivery pod",
    heading: "Disciplined Delivery Pods. Full Source Code Ownership.",
    isMainHeading: false,
    description:
      "Stage-gated milestones, peer-reviewed architecture, live staging builds every sprint, and 100% IP transfer upon sign-off.",
    secondaryHref: "#team",
    secondaryLabel: "Meet the Team",
  },
  {
    id: 2,
    tabLabel: "Culture",
    tabIndex: "03",
    badge: "03 · Culture & Accountability",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80",
    imageAlt: "Strategy workshop and collaborative culture",
    heading: "Remote-First Flexibility. Office-Grade Accountability.",
    isMainHeading: false,
    description:
      "Anchored at Scheme No. 140, Indore, our cross-functional specialists work seamlessly across IST, Middle East, UK, and US collaboration windows.",
    secondaryHref: "#culture",
    secondaryLabel: "Explore Culture",
  },
];

const EXECUTIVE_FACTS = [
  { value: "14+ Years", label: "Leadership & PMO Pedigree" },
  { value: "2–4 Wks", label: "Focused MVP & Prototype Cycles" },
  { value: "100% IP", label: "Full Source Code Handover" },
  { value: "6-Month", label: "Post-Launch Stabilization Care" },
];

const TEAM_ROSTER = [
  {
    initials: "SJ",
    name: "Soniya Jain",
    role: "HR & Admin",
    avatarClass: "bg-tq-navyDeep text-tq-goldSoft border border-tq-gold/50",
  },
  {
    initials: "PM",
    name: "Praveen Makwana",
    role: "Research Analyst",
    avatarClass: "bg-tq-violet text-white",
  },
  {
    initials: "DB",
    name: "Darshan Barjaure",
    role: "UI/UX Designer",
    avatarClass: "bg-tq-magenta text-white",
  },
  {
    initials: "SG",
    name: "Shubham Godeniya",
    role: "Business Development Executive",
    avatarClass: "bg-tq-indigo text-tq-goldSoft border border-tq-gold/40",
  },
  {
    initials: "HR",
    name: "Hariom",
    role: "Frontend Developer",
    avatarClass: "bg-tq-navy text-white",
  },
  {
    initials: "VP",
    name: "Vipul Purohit",
    role: "Data Scientist",
    avatarClass: "bg-tq-plum text-tq-goldSoft border border-tq-gold/40",
  },
  {
    initials: "VK",
    name: "Vicky Pathak",
    role: "Automation Engineer",
    avatarClass: "bg-tq-navyDeep text-white border border-tq-gold/50",
  },
];

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Discovery & Scoping",
    description:
      "Define goals, requirements, integrations, and milestone acceptance criteria.",
  },
  {
    step: "02",
    title: "Architecture & Prototype",
    description:
      "Validate UI/UX flows, data schemas, and cloud structure before sprint build.",
  },
  {
    step: "03",
    title: "Agile Build & QA",
    description:
      "Weekly staging demos, code reviews, and thorough regression testing.",
  },
  {
    step: "04",
    title: "Handover & 6-Mo Support",
    description:
      "Complete IP transfer, documentation, and 6-month stabilization care.",
  },
];

const GALLERY_FILTERS = [
  { key: "all", label: "All" },
  { key: "workspace", label: "Workspace" },
  { key: "collaboration", label: "Collaboration" },
  { key: "engineering", label: "Engineering" },
  { key: "culture", label: "Culture" },
];

const GALLERY_ITEMS = [
  {
    category: "workspace",
    badge: "Workspace",
    title: "Indore Headquarters Studio",
    shortCaption: "Structured rooms for planning and client briefings.",
    caption:
      "Scheme No. 140, Pipliyahana — structured collaboration rooms for executive reviews.",
    src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
  },
  {
    category: "collaboration",
    badge: "Collaboration",
    title: "Quarterly Roadmap & PMO Review",
    shortCaption: "Aligning sprint capacity and executive milestones.",
    caption: "Aligning sprint capacity, risk flags, and stakeholder milestones.",
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=80",
  },
  {
    category: "engineering",
    badge: "Engineering",
    title: "Architecture & Code Review Desk",
    shortCaption: "Clean, maintainable systems built for scale.",
    caption: "Peer-reviewed frontend, backend, and automation pipelines.",
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
  },
  {
    category: "collaboration",
    badge: "Collaboration",
    title: "Cross-Time-Zone Remote Stand-Up",
    shortCaption: "Synchronized IST, Gulf, UK & US delivery windows.",
    caption: "Focused daily syncs connecting Indore with global client teams.",
    src: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    category: "culture",
    badge: "Culture",
    title: "Bi-Weekly Demo Day & Critique",
    shortCaption: "Shared accountability for polish and usability.",
    caption:
      "Product, design, and engineering reviewing working software together.",
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80",
  },
  {
    category: "engineering",
    badge: "Engineering",
    title: "Release Readiness & QA Pairing",
    shortCaption: "Structured quality checks before every launch.",
    caption: "Verifying edge cases, performance, and deployment stability.",
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80",
  },
];

const GOVERNANCE_COMMITMENTS = [
  {
    title: "Fast 2–4 Week MVPs",
    description:
      "Rapid, verifiable staging increments so you validate core workflows early.",
    Icon: Zap,
  },
  {
    title: "Milestone-Based Payments",
    description:
      "Commercials linked strictly to verified sprint demos and approved deliverables.",
    Icon: Layers,
  },
  {
    title: "Full Source Code Ownership",
    description:
      "100% client IP transfer across repositories, schemas, and documentation.",
    Icon: FileCode2,
  },
  {
    title: "Dedicated Pod Lead Access",
    description:
      "Direct communication with the people architecting and shipping your product.",
    Icon: Users,
  },
  {
    title: "NDA & Data Privacy First",
    description: "Mutual NDAs executed before discovery with strict access hygiene.",
    Icon: ShieldCheck,
  },
  {
    title: "6-Month Bug-Free Guarantee",
    description:
      "Post-launch stabilization support ensuring reliable production operations.",
    Icon: CheckCircle2,
  },
];

const LEADERSHIP_SKILLS = [
  "Portfolio Management",
  "PMO Governance",
  "Power BI & Sigma",
  "Smartsheet",
  "Agile / SAFe",
];

const OurDna = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [briefingOpen, setBriefingOpen] = useState(false);
  const [briefingSubmitted, setBriefingSubmitted] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Custom Software & Web Platform",
    note: "",
  });

  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [hash]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, currentSlide]);

  const visibleGalleryItems = useMemo(() => {
    if (activeFilter === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex !== null) {
        if (e.key === "Escape") setLightboxIndex(null);
        if (e.key === "ArrowLeft") {
          setLightboxIndex((prev) =>
            prev === null || !visibleGalleryItems.length
              ? prev
              : (prev - 1 + visibleGalleryItems.length) % visibleGalleryItems.length
          );
        }
        if (e.key === "ArrowRight") {
          setLightboxIndex((prev) =>
            prev === null || !visibleGalleryItems.length
              ? prev
              : (prev + 1) % visibleGalleryItems.length
          );
        }
      } else if (briefingOpen && e.key === "Escape") {
        setBriefingOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, briefingOpen, visibleGalleryItems.length]);

  const openBriefingModal = () => {
    setBriefingSubmitted(false);
    setBriefingOpen(true);
  };

  const closeBriefingModal = () => {
    setBriefingOpen(false);
  };

  const handleBriefingSubmit = (e) => {
    e.preventDefault();
    setBriefingSubmitted(true);
    setFormState({
      name: "",
      email: "",
      phone: "",
      projectType: "Custom Software & Web Platform",
      note: "",
    });
  };

  const activeLightboxItem =
    lightboxIndex !== null ? visibleGalleryItems[lightboxIndex] : null;
  const activeSlide = HERO_SLIDES[currentSlide] || HERO_SLIDES[0];

  return (
    <main className="bg-white font-sans text-tq-ink antialiased selection:bg-tq-violet/15 selection:text-tq-violet">
      {/* 1. Interactive 3-Slide Corporate Hero Banner */}
      <section
        id="hero"
        className="relative flex min-h-[600px] w-full flex-col justify-center overflow-hidden bg-tq-navyDeep sm:min-h-[650px] lg:min-h-[690px]"
        aria-roledescription="carousel"
        aria-label="Corporate highlights"
      >
        {/* Background Crossfade + Ken Burns Zoom Layers */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.id}
              className={`hero-slide pointer-events-none absolute inset-0 ${
                isActive ? "is-active" : ""
              }`}
              aria-hidden="true"
            >
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.opacity = "0";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0D1530]/95 via-[#15224B]/82 to-[#201F4D]/48" />
            </div>
          );
        })}

        {/* Active Foreground Slide Content (aligned with Header/Footer container) */}
        <div className="relative z-10 mx-auto flex w-[94%] max-w-[1440px] flex-col justify-center pb-28 pt-24 sm:pt-28">
          <div key={activeSlide.id} className="hero-content-enter max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-tq-gold/40 bg-white/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-tq-goldSoft">
              <span className="h-1.5 w-1.5 rounded-full bg-tq-gold" />
              <span>{activeSlide.badge}</span>
            </div>

            {activeSlide.isMainHeading ? (
              <h1 className="font-display text-3xl font-extrabold leading-[1.07] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px]">
                {activeSlide.heading}
              </h1>
            ) : (
              <h2 className="font-display text-3xl font-extrabold leading-[1.07] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px]">
                {activeSlide.heading}
              </h2>
            )}

            <p className="max-w-xl text-sm leading-[1.75] text-slate-200 sm:text-base lg:text-[17px]">
              {activeSlide.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={openBriefingModal}
                className="tq-cta-grad inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                <span>Book a Briefing</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={activeSlide.secondaryHref}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <span>{activeSlide.secondaryLabel}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Carousel Controls */}
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/15 bg-[#0D1530]/75 backdrop-blur-md">
          <div className="mx-auto flex w-[94%] max-w-[1440px] flex-wrap items-center justify-between gap-3 py-3">
            <div
              className="no-scrollbar flex items-center gap-1 overflow-x-auto sm:gap-2"
              role="tablist"
              aria-label="Hero slide tabs"
            >
              {HERO_SLIDES.map((slide, index) => {
                const active = index === currentSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCurrentSlide(index)}
                    className={
                      active
                        ? "inline-flex items-center gap-2 whitespace-nowrap border-b-2 border-tq-gold px-3 py-1.5 text-xs font-semibold text-white transition-colors first:pl-0"
                        : "inline-flex items-center gap-2 whitespace-nowrap border-b-2 border-transparent px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors first:pl-0 hover:text-white"
                    }
                  >
                    <span
                      className={`font-mono text-[11px] ${
                        active ? "text-tq-goldSoft" : "text-slate-400"
                      }`}
                    >
                      {slide.tabIndex}
                    </span>
                    <span className="hidden sm:inline">{slide.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded border border-white/20 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 transition-colors hover:border-white/40 hover:text-white"
                aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">
                  {isPaused ? "Play" : "Pause"}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setCurrentSlide(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                className="rounded border border-white/20 p-1.5 text-slate-200 transition-colors hover:border-white/40 hover:text-white"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                className="rounded border border-white/20 p-1.5 text-slate-200 transition-colors hover:border-white/40 hover:text-white"
                aria-label="Next slide"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Column Executive Facts Strip */}
      <section className="border-b border-tq-line bg-white">
        <div className="mx-auto grid w-[94%] max-w-[1440px] grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-tq-line">
          {EXECUTIVE_FACTS.map((fact, index) => {
            const cellClasses = [
              "py-8 pr-4 pl-0 sm:py-10 sm:pr-6 lg:pl-0",
              "border-l border-tq-line py-8 pl-4 pr-0 sm:py-10 sm:pl-6 lg:border-l-0 lg:px-6",
              "border-t border-tq-line py-8 pr-4 pl-0 sm:py-10 sm:pr-6 lg:border-t-0 lg:px-6",
              "border-t border-l border-tq-line py-8 pl-4 pr-0 sm:py-10 sm:pl-6 lg:border-t-0 lg:border-l-0 lg:pl-6 lg:pr-0",
            ];
            return (
              <div key={fact.value} className={cellClasses[index] || "py-8 px-4"}>
                <div className="font-display text-2xl font-extrabold tracking-[-0.02em] text-tq-navy sm:text-3xl">
                  {fact.value}
                </div>
                <div className="mt-1 text-xs text-tq-muted sm:text-sm">
                  {fact.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Company Story & Operating Philosophy */}
      <section
        id="story"
        className="scroll-mt-16 border-b border-tq-line bg-tq-ivory py-16 sm:scroll-mt-[72px] sm:py-24"
      >
        <div className="mx-auto grid w-[94%] max-w-[1440px] grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-tq-violet">
              Our Story
            </p>
            <h2 className="font-display text-2xl font-extrabold leading-[1.16] tracking-[-0.025em] text-tq-navy sm:text-4xl">
              Built for Businesses That Value Clarity Over Buzzwords
            </h2>
            <div className="inline-flex max-w-sm items-start gap-2.5 border border-tq-line bg-white px-4 py-3 text-xs text-tq-slate">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tq-gold" />
              <span>204 Anchal Nagar, Scheme No. 140, Pipliyahana, Indore 452016</span>
            </div>
          </div>

          <div className="space-y-6 text-[15px] leading-[1.82] text-tq-slate lg:col-span-7">
            <p className="text-[15px] leading-[1.82] text-tq-slate">
              Techquitoes Solutions was founded in Indore to give growing
              enterprises and ambitious founders direct access to structured,
              reliable software delivery — without the inflated retainers, slow
              handoffs, or opaque pricing of traditional agencies.
            </p>
            <p className="text-[15px] leading-[1.82] text-tq-slate">
              We bridge enterprise PMO governance, agile product engineering, data
              analytics, and practical AI/web delivery under one accountable roof.
              Every sprint produces working software, written acceptance criteria,
              and clear executive visibility.
            </p>

            <div className="mt-6 grid grid-cols-1 border-l border-t border-tq-line bg-white pt-0 sm:grid-cols-3">
              <div className="space-y-2 border-b border-r border-tq-line p-6">
                <Layers className="h-4 w-4 text-tq-gold" />
                <h3 className="font-display text-sm font-bold text-tq-navy">
                  Transparent Milestones
                </h3>
                <p className="text-xs leading-relaxed text-tq-muted">
                  Stage-gated deliverables tied to verified staging sign-offs.
                </p>
              </div>
              <div className="space-y-2 border-b border-r border-tq-line p-6">
                <Users className="h-4 w-4 text-tq-violet" />
                <h3 className="font-display text-sm font-bold text-tq-navy">
                  Direct Leadership Access
                </h3>
                <p className="text-xs leading-relaxed text-tq-muted">
                  Direct communication with senior operations leadership.
                </p>
              </div>
              <div className="space-y-2 border-b border-r border-tq-line p-6">
                <ShieldCheck className="h-4 w-4 text-tq-navy" />
                <h3 className="font-display text-sm font-bold text-tq-navy">
                  Security &amp; NDA First
                </h3>
                <p className="text-xs leading-relaxed text-tq-muted">
                  Mutual NDAs executed prior to discovery and code sharing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COO & Founder / Leadership Spotlight Section */}
      <section
        id="leadership"
        className="scroll-mt-16 border-b border-tq-line bg-white py-16 sm:scroll-mt-[72px] sm:py-24"
      >
        <div className="mx-auto w-[94%] max-w-[1440px] space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-tq-violet">
              Leadership Spotlight
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-tq-navy sm:text-4xl">
              Co-Founder &amp; Director of Operations
            </h2>
          </div>

          <div className="grid grid-cols-1 overflow-hidden border border-tq-line bg-white shadow-tqCard lg:grid-cols-12">
            <div className="flex items-center justify-center border-b border-tq-line bg-tq-ivory p-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:p-10">
              <div className="relative aspect-[4/5] w-full max-w-[290px] overflow-hidden border border-tq-line bg-tq-navyDeep">
                <span className="pointer-events-none absolute left-0 top-0 z-10 h-7 w-7 border-l-2 border-t-2 border-tq-gold" />
                <span className="pointer-events-none absolute bottom-0 right-0 z-10 h-7 w-7 border-b-2 border-r-2 border-tq-gold" />

                {!portraitFailed ? (
                  <img
                    src="/image_e1184e.jpg"
                    alt="Nitin Jain — Co-Founder & Director of Operations at Techquitoes Solutions"
                    className="h-full w-full object-cover object-top"
                    onError={() => setPortraitFailed(true)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-tq-navyDeep">
                    <svg
                      viewBox="0 0 320 400"
                      className="h-full w-full"
                      role="img"
                      aria-label="NJ monogram fallback for Nitin Jain"
                    >
                      <rect width="320" height="400" fill="#0D1530" />
                      <rect
                        x="20"
                        y="20"
                        width="280"
                        height="360"
                        fill="none"
                        stroke="#D8B467"
                        strokeOpacity="0.6"
                        strokeWidth="1.5"
                      />
                      <text
                        x="160"
                        y="196"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="68"
                        fontWeight="800"
                        letterSpacing="-2"
                      >
                        NJ
                      </text>
                      <line
                        x1="116"
                        y1="226"
                        x2="204"
                        y2="226"
                        stroke="#D8B467"
                        strokeWidth="2"
                      />
                      <text
                        x="160"
                        y="260"
                        textAnchor="middle"
                        fill="#FDE68A"
                        fontFamily="Inter, sans-serif"
                        fontSize="11"
                        fontWeight="600"
                        letterSpacing="2.2"
                      >
                        NITIN JAIN
                      </text>
                    </svg>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-8 p-8 sm:p-12 lg:col-span-8">
              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-tq-navyDeep sm:text-3xl">
                    Nitin Jain
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-tq-violet">
                    Co-Founder &amp; Director of Operations (COO)
                  </p>
                </div>

                <p className="text-[15px] leading-[1.82] text-tq-slate">
                  Nitin brings 14+ years of experience driving digital
                  transformation, Portfolio Management, and PMO governance across
                  global financial technology organizations. He leverages data
                  analytics tools including Power BI, Sigma, and Smartsheet
                  alongside Agile/SAFe frameworks to bring clarity, predictability,
                  and measurable rigor to complex delivery programs.
                </p>
                <p className="text-[15px] leading-[1.82] text-tq-slate">
                  At Techquitoes Solutions, he directs operations, client delivery
                  governance, and execution quality while his dedicated
                  engineering, design, and research teams execute projects under
                  his guidance.
                </p>

                <div className="flex flex-wrap gap-2 pt-2 text-xs font-medium text-tq-navy">
                  {LEADERSHIP_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="border border-tq-line bg-tq-ivory px-3 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-tq-line pt-6">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-tq-line px-4 py-2.5 text-sm font-semibold text-tq-navy transition-colors hover:border-tq-navy"
                >
                  <Linkedin className="h-4 w-4 text-tq-violet" />
                  <span>LinkedIn Profile</span>
                </a>
                <button
                  type="button"
                  onClick={openBriefingModal}
                  className="tq-cta-grad inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                >
                  <span>Schedule Executive Briefing</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Remote Team & Core Pod Leads Section */}
      <section
        id="team"
        className="scroll-mt-16 border-b border-tq-line bg-tq-ivory py-16 sm:scroll-mt-[72px] sm:py-24"
      >
        <div className="mx-auto w-[94%] max-w-[1440px] space-y-14">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-tq-violet">
                Remote Team &amp; Core Roster
              </p>
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-tq-navy sm:text-4xl">
                Cross-functional specialists executing under one standard.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-tq-slate lg:col-span-5">
              Every project is staffed with dedicated functional specialists
              across research, design, frontend engineering, data science,
              automation, and administration.
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-tq-line bg-white sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_ROSTER.map((member) => (
              <article
                key={member.name}
                className="flex items-center gap-4 border-b border-r border-tq-line p-6 transition-colors hover:bg-tq-ivory"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold ${member.avatarClass}`}
                >
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-sm font-bold text-tq-navy">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-tq-muted">
                    {member.role}
                  </p>
                </div>
              </article>
            ))}

            <div className="flex flex-col justify-center border-b border-r border-tq-line bg-tq-navyDeep p-6 text-white">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-tq-goldSoft">
                Expandable Pods
              </span>
              <p className="mt-1 text-xs text-slate-300">
                Scaled on demand with vetted engineering &amp; QA specialists.
              </p>
            </div>
          </div>

          {/* 4-Step Delivery Process Strip */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-tq-gold" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-tq-navy">
                4-Step Delivery Process
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-8 border-t border-tq-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERY_STEPS.map((item) => (
                <div key={item.step} className="space-y-2">
                  <span className="font-mono text-xs font-bold text-tq-violet">
                    {item.step}
                  </span>
                  <h4 className="font-display text-base font-bold text-tq-navy">
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-tq-muted sm:text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Filterable Team & Culture Visual Gallery */}
      <section
        id="culture"
        className="scroll-mt-16 border-b border-tq-line bg-white py-16 sm:scroll-mt-[72px] sm:py-24"
      >
        <div className="mx-auto w-[94%] max-w-[1440px] space-y-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-tq-violet">
                Team &amp; Culture
              </p>
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-tq-navy sm:text-4xl">
                A look inside our workspaces and collaboration rhythm.
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter gallery by category"
            >
              {GALLERY_FILTERS.map((filter) => {
                const active = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={() => {
                      setActiveFilter(filter.key);
                      setLightboxIndex(null);
                    }}
                    className={
                      active
                        ? "rounded-md border border-tq-navy bg-tq-navy px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                        : "rounded-md border border-tq-line bg-white px-3.5 py-1.5 text-xs font-medium text-tq-slate transition-colors hover:border-slate-300"
                    }
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleGalleryItems.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="gallery-card group overflow-hidden border border-tq-line bg-tq-ivory text-left focus:outline-none focus:ring-2 focus:ring-tq-violet"
              >
                <div className="relative h-60 w-full overflow-hidden bg-tq-navyDeep">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.opacity = "0";
                    }}
                  />
                  <span className="absolute left-3 top-3 bg-tq-navyDeep/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-tq-goldSoft">
                    {item.badge}
                  </span>
                </div>
                <div className="space-y-1 border-t border-tq-line bg-white p-5">
                  <h3 className="font-display text-sm font-bold text-tq-navy">
                    {item.title}
                  </h3>
                  <p className="text-xs text-tq-muted">{item.shortCaption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Corporate Governance & Client Guarantees Matrix */}
      <section
        id="governance"
        className="scroll-mt-16 border-b border-tq-line bg-tq-ivory py-16 sm:scroll-mt-[72px] sm:py-24"
      >
        <div className="mx-auto w-[94%] max-w-[1440px] space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-tq-violet">
              Governance &amp; Guarantees
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-tq-navy sm:text-4xl">
              Six written commitments behind every project.
            </h2>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-tq-line bg-white md:grid-cols-2 lg:grid-cols-3">
            {GOVERNANCE_COMMITMENTS.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="space-y-2.5 border-b border-r border-tq-line p-8"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-tq-navy">
                    {title}
                  </h3>
                  <Icon className="h-4 w-4 text-tq-gold" />
                </div>
                <p className="text-xs leading-relaxed text-tq-muted sm:text-sm">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Executive CTA Band */}
      <section id="contact" className="scroll-mt-16 bg-white py-14 sm:scroll-mt-[72px] sm:py-20">
        <div className="mx-auto w-[94%] max-w-[1440px]">
          <div className="flex flex-col justify-between gap-8 rounded-3xl border border-tq-gold/40 bg-gradient-to-br from-[#0D1530] via-[#15224B] to-[#201F4D] p-8 text-white sm:p-14 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-2.5">
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
                Let’s Build Something Reliable Together.
              </h2>
              <p className="text-sm text-slate-300 sm:text-base">
                Direct response within 24 hours from our Indore leadership team.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openBriefingModal}
                className="tq-cta-grad inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                <span>Book a Briefing</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="mailto:hello@techquitoes.com"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/20"
              >
                <Mail className="h-4 w-4 text-tq-goldSoft" />
                <span>hello@techquitoes.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 'Book a Briefing' Modal */}
      {briefingOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-tq-navyDeep/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="briefingModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBriefingModal();
          }}
        >
          <div className="w-full max-w-lg space-y-5 rounded-2xl border border-tq-line bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-tq-line pb-4">
              <div>
                <h3
                  id="briefingModalTitle"
                  className="font-display text-lg font-bold text-tq-navy"
                >
                  Book a Briefing
                </h3>
                <p className="mt-0.5 text-xs text-tq-muted">
                  Direct response within 24 hours from our Indore leadership team.
                </p>
              </div>
              <button
                type="button"
                onClick={closeBriefingModal}
                className="p-1 text-tq-muted transition-colors hover:text-tq-navy"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!briefingSubmitted ? (
              <form onSubmit={handleBriefingSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="briefName"
                      className="block text-xs font-medium text-tq-navy"
                    >
                      Full Name
                    </label>
                    <input
                      id="briefName"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-tq-line px-3 py-2 text-sm text-tq-ink outline-none focus:border-tq-violet"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="briefEmail"
                      className="block text-xs font-medium text-tq-navy"
                    >
                      Work Email
                    </label>
                    <input
                      id="briefEmail"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="name@company.com"
                      className="w-full rounded-lg border border-tq-line px-3 py-2 text-sm text-tq-ink outline-none focus:border-tq-violet"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="briefPhone"
                      className="block text-xs font-medium text-tq-navy"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="briefPhone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, phone: e.target.value }))
                      }
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-lg border border-tq-line px-3 py-2 text-sm text-tq-ink outline-none focus:border-tq-violet"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="briefType"
                      className="block text-xs font-medium text-tq-navy"
                    >
                      Project Type
                    </label>
                    <select
                      id="briefType"
                      value={formState.projectType}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          projectType: e.target.value,
                        }))
                      }
                      className="w-full rounded-lg border border-tq-line bg-white px-3 py-2 text-sm text-tq-ink outline-none focus:border-tq-violet"
                    >
                      <option>Custom Software &amp; Web Platform</option>
                      <option>Dedicated Remote Delivery Pod</option>
                      <option>Data Analytics &amp; Automation</option>
                      <option>PMO Governance &amp; Advisory</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="briefNote"
                    className="block text-xs font-medium text-tq-navy"
                  >
                    Brief Note
                  </label>
                  <textarea
                    id="briefNote"
                    rows={3}
                    value={formState.note}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, note: e.target.value }))
                    }
                    placeholder="Share a quick overview of your goals or timeline..."
                    className="w-full rounded-lg border border-tq-line px-3 py-2 text-sm text-tq-ink outline-none focus:border-tq-violet"
                  />
                </div>
                <button
                  type="submit"
                  className="tq-cta-grad w-full rounded-lg py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                >
                  Submit Briefing Request
                </button>
              </form>
            ) : (
              <div className="space-y-1 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                  <span>Briefing request received</span>
                </div>
                <p className="text-xs leading-relaxed text-emerald-800">
                  Thank you. Your inquiry has been queued for{" "}
                  <span className="font-semibold">hello@techquitoes.com</span>.
                  Our Indore leadership team will respond within 24 hours.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Lightbox Modal for Team & Culture Gallery */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0D1530]/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightboxTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              setLightboxIndex(
                (prev) =>
                  (prev - 1 + visibleGalleryItems.length) %
                  visibleGalleryItems.length
              )
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20 sm:left-6"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              setLightboxIndex((prev) => (prev + 1) % visibleGalleryItems.length)
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20 sm:right-6"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="w-full max-w-4xl space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-tq-navyDeep">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-1 text-white">
              <div>
                <h3
                  id="lightboxTitle"
                  className="font-display text-base font-semibold text-white sm:text-lg"
                >
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-300">
                  {activeLightboxItem.caption}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-tq-goldSoft">
                {lightboxIndex + 1} / {visibleGalleryItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default OurDna;
