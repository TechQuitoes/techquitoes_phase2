import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  Smartphone,
} from "lucide-react";
import { useAudience } from "../../context/AudienceContext";

const ServiceLandingTemplate = ({
  breadcrumbParentLabel = "Digital Solutions",
  breadcrumbParentPath,
  slides,
  primaryCtaText,
  secondaryCtaText,
  secondaryCtaSection = { id: "portfolio", audience: "business" },
  cardBarVariant = "browser",
  cardBarIcon: CardBarIcon,
  whatsIncluded,
  whoItsFor,
  localGlobal,
  servicesOverview,
  process,
  faqsConfig,
  relatedSolutions,
  finalCta,
  footerLinks,
}) => {
  const navigate = useNavigate();
  const { setAudience } = useAudience();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const activeSlide = slides[activeIndex] || slides[0];
  const { card } = activeSlide;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!autoPlay) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [autoPlay, activeIndex, slides.length]);

  const handleHomeSectionNav = (e, sectionId, targetAudience) => {
    e.preventDefault();
    if (targetAudience) {
      setAudience(targetAudience);
    }
    navigate("/");
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  const handleRelatedClick = (e, item) => {
    e.preventDefault();
    if (item.targetPath) {
      navigate(item.targetPath);
      return;
    }
    if (item.homeSection) {
      handleHomeSectionNav(e, item.homeSection.id, item.homeSection.audience);
      return;
    }
    const targetIdx = slides.findIndex(
      (slide) => slide.key === item.switchSlideKey
    );
    if (targetIdx !== -1) {
      setActiveIndex(targetIdx);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white pt-16 font-sans text-[#1E1B4B] antialiased selection:bg-purple-200 selection:text-[#1E1B4B] sm:pt-[72px]">
      {/* 2. BREADCRUMB + INNER PAGE HERO */}
      <section className="relative w-full overflow-hidden border-b border-purple-100 bg-gradient-to-br from-[#F6F4FF] via-[#EFEAFF] to-[#FDF2F8] pb-8 pt-6 sm:pb-10 sm:pt-7">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-purple-300/30 blur-[90px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-pink-200/40 blur-[90px]" />

        <div className="relative z-10 mx-auto w-[94%] max-w-[1440px] space-y-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-brand-slate"
          >
            <Link to="/" className="transition-colors hover:text-[#7C3AED]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            {breadcrumbParentPath ? (
              <Link
                to={breadcrumbParentPath}
                className="transition-colors hover:text-[#7C3AED]"
              >
                {breadcrumbParentLabel}
              </Link>
            ) : (
              <span className="font-semibold text-[#1E1B4B]">
                {breadcrumbParentLabel}
              </span>
            )}
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-semibold text-[#7C3AED]">
              {activeSlide.label}
            </span>
          </nav>

          {/* Hero Content + Service Selector */}
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-200/90 bg-white/90 px-3 py-1 text-[11px] font-bold text-[#7C3AED] shadow-sm">
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#C026D3]" />
                <span>{activeSlide.badge}</span>
              </div>

              <h1 className="font-display text-2xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#1E1B4B] sm:text-4xl lg:text-[40px]">
                {activeSlide.titleLine1}
                <span className="mt-1 block bg-gradient-to-r from-[#6D28D9] via-[#B845D9] to-[#F43F8E] bg-clip-text text-transparent">
                  {activeSlide.titleAccent}
                </span>
              </h1>

              <p className="max-w-xl text-xs leading-relaxed text-brand-slate sm:text-[14.5px]">
                {activeSlide.desc}
              </p>

              {/* Interactive Service Tabs */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.key}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        isActive
                          ? "border-transparent bg-gradient-to-r from-[#6D28D9] via-[#B845D9] to-[#F43F8E] text-white shadow-pillGlow"
                          : "border-purple-200 bg-white text-[#1E1B4B] hover:border-purple-400"
                      }`}
                    >
                      {slide.label}
                    </button>
                  );
                })}
              </div>

              {/* Hero Auto-Rotate Controls */}
              <div className="flex items-center gap-2 pt-0.5">
                <button
                  type="button"
                  aria-label="Previous service slide"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + slides.length) % slides.length
                    )
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-purple-200 bg-white/90 text-[#1E1B4B] shadow-sm transition-colors hover:bg-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Pause or play auto-rotation"
                  aria-pressed={autoPlay}
                  onClick={() => setAutoPlay((prev) => !prev)}
                  className="inline-flex h-7 items-center gap-1.5 rounded-full border border-purple-200 bg-white/90 px-2.5 text-[10.5px] font-bold text-[#7C3AED] shadow-sm transition-colors hover:bg-white"
                >
                  {autoPlay ? (
                    <Pause className="h-3 w-3" />
                  ) : (
                    <Play className="h-3 w-3" />
                  )}
                  <span>
                    0{activeIndex + 1} / 0{slides.length}
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Next service slide"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % slides.length)
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-purple-200 bg-white/90 text-[#1E1B4B] shadow-sm transition-colors hover:bg-white"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Hero Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1.5">
                <a
                  href="#get-quote"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#B845D9] to-[#F43F8E] px-5 py-2.5 font-display text-xs font-bold text-white shadow-pillGlow transition-all hover:brightness-110 active:scale-[0.98] sm:text-[13px]"
                >
                  <span>{primaryCtaText}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`/#${secondaryCtaSection.id}`}
                  onClick={(e) =>
                    handleHomeSectionNav(
                      e,
                      secondaryCtaSection.id,
                      secondaryCtaSection.audience
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-5 py-2.5 font-display text-xs font-semibold text-[#1E1B4B] shadow-sm transition-all hover:bg-white sm:text-[13px]"
                >
                  <span>{secondaryCtaText}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7C3AED]" />
                </a>
              </div>
            </div>

            {/* Right: Commercial Offer & Quick Quote Card */}
            <div
              key={activeSlide.key}
              className="animate-panel-enter overflow-hidden rounded-3xl border border-purple-200/85 bg-white/95 shadow-[0_20px_50px_-20px_rgba(30,27,75,0.12)] backdrop-blur-xl transition-all duration-300"
            >
              {/* Mini Top Bar */}
              <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#240B3B] via-[#3B1152] to-[#531769] px-4 py-2.5 text-white">
                <div className="flex items-center gap-1.5">
                  {CardBarIcon ? (
                    <CardBarIcon className="h-3.5 w-3.5 text-fuchsia-300" />
                  ) : cardBarVariant === "mobile" ? (
                    <Smartphone className="h-3.5 w-3.5 text-fuchsia-300" />
                  ) : (
                    <>
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </>
                  )}
                  <span
                    className={`${
                      !CardBarIcon && cardBarVariant === "browser" ? "ml-2" : ""
                    } font-mono text-[10.5px] text-purple-100/90`}
                  >
                    {card.domain}
                  </span>
                </div>
                <span className="rounded-full border border-emerald-300/30 bg-emerald-500/25 px-2 py-0.5 text-[9.5px] font-bold text-emerald-200">
                  {card.status}
                </span>
              </div>

              <div className="space-y-3.5 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#7C3AED]">
                      {card.eyebrow}
                    </p>
                    <h2 className="mt-0.5 font-display text-lg font-extrabold leading-tight text-[#1E1B4B]">
                      {card.title}
                    </h2>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="block text-[10px] font-semibold text-brand-slate">
                      {card.timelineLabel}
                    </span>
                    <span className="font-display text-base font-extrabold text-[#C026D3]">
                      {card.timelineValue}
                    </span>
                  </div>
                </div>

                {/* Commercial Value Metrics */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  {card.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-purple-100 bg-[#FAF9FF] px-1.5 py-2"
                    >
                      <p
                        className={`font-display text-sm font-extrabold ${metric.cls}`}
                      >
                        {metric.val}
                      </p>
                      <p className="text-[9.5px] text-brand-slate">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Commercial Checklist */}
                <ul className="space-y-1.5 text-[11.5px] text-brand-slate">
                  {card.checklist.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#get-quote"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] via-[#B845D9] to-[#F43F8E] px-4 py-2.5 font-display text-xs font-bold text-white shadow-sm transition-all hover:brightness-110"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT'S INCLUDED / INTEGRATIONS (6 PILLARS) */}
      <section id="whats-included" className="w-full bg-white py-16 sm:py-20">
        <div className="mx-auto w-[94%] max-w-[1440px] space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
              {whatsIncluded.badge}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-[#1E1B4B] sm:text-4xl">
              {whatsIncluded.title}
            </h2>
            <p className="text-sm text-brand-slate sm:text-base">
              {whatsIncluded.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whatsIncluded.items.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="space-y-3 rounded-3xl border border-slate-200/85 bg-slate-50/80 p-6 transition-all hover:border-purple-300 hover:shadow-md"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.iconBoxClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#1E1B4B]">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-brand-slate sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHO IT'S FOR (TECH STACK + USE CASES / INDUSTRIES) */}
      {whoItsFor && (
        <section
          id="who-its-for"
          className="w-full border-y border-purple-100 bg-[#FAF9FF] py-16 sm:py-20"
        >
          <div className="mx-auto grid w-[94%] max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                {whoItsFor.badge}
              </span>
              <h2 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.025em] text-[#1E1B4B] sm:text-4xl">
                {whoItsFor.title}
              </h2>
              <p className="text-sm leading-relaxed text-brand-slate sm:text-base">
                {whoItsFor.subtitle}
              </p>

              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-2 pt-1">
                {whoItsFor.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-purple-200 bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-[#1E1B4B] shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {whoItsFor.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200/85 bg-white p-4 shadow-sm"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.iconBoxClass}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold text-[#1E1B4B]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. LOCAL & GLOBAL SUPPORT HUB (INDORE HQ + WORLDWIDE) */}
      {localGlobal && (
        <section className="w-full bg-gradient-to-br from-[#240B3B] via-[#351152] to-[#1D0A33] py-16 text-white sm:py-20">
          <div className="mx-auto grid w-[94%] max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-300/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-fuchsia-300">
                <MapPin className="h-3.5 w-3.5" />
                {localGlobal.badge}
              </span>
              <h2 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.025em] text-white sm:text-4xl">
                {localGlobal.title}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-purple-100/85 sm:text-[15px]">
                {localGlobal.subtitle}
              </p>

              {/* Regional Chips */}
              <div className="flex flex-wrap gap-2 pt-1">
                {localGlobal.regions.map((region) => (
                  <span
                    key={region}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-purple-100"
                  >
                    {region}
                  </span>
                ))}
              </div>
            </div>

            {/* 4 Support Commitments */}
            <div className="space-y-4 rounded-3xl border border-purple-300/20 bg-white/[0.06] p-6 backdrop-blur-md sm:p-7">
              {localGlobal.commitments.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-purple-100/75">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. SERVICES OVERVIEW & FULL DELIVERABLES LIST */}
      <section
        id="services-catalog"
        className={`w-full py-16 sm:py-20 ${
          servicesOverview.sectionClass || "bg-white"
        }`}
      >
        <div className="mx-auto grid w-[94%] max-w-[1440px] grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="space-y-4">
            <span
              className={`inline-flex items-center gap-2 rounded-full border border-purple-200 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED] ${
                servicesOverview.badgeBgClass || "bg-purple-50"
              }`}
            >
              {servicesOverview.badge}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-[#1E1B4B] sm:text-4xl">
              {servicesOverview.title}
            </h2>
            {servicesOverview.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-brand-slate sm:text-[15.5px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* 8 Deliverables Checklist */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {servicesOverview.deliverables.map((item) => (
              <div
                key={item}
                className={`flex items-start gap-3 rounded-2xl border border-purple-100 p-4 ${
                  servicesOverview.cardClass || "bg-[#FAF9FF]"
                }`}
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                <span className="text-xs font-semibold text-[#1E1B4B] sm:text-sm">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW WE WORK: 4-STEP TRANSPARENT PROCESS */}
      <section
        id="how-we-work"
        className={`w-full py-16 sm:py-20 ${
          process.sectionClass ||
          "border-y border-slate-200/70 bg-slate-50/80"
        }`}
      >
        <div className="mx-auto w-[94%] max-w-[1440px] space-y-10">
          <div className="mx-auto max-w-2xl space-y-2.5 text-center">
            <span
              className={`inline-flex items-center gap-2 rounded-full border border-purple-200 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED] ${
                process.badgeBgClass || "bg-white"
              }`}
            >
              {process.badge}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-[#1E1B4B] sm:text-4xl">
              {process.title}
            </h2>
            {process.subtitle && (
              <p className="text-sm text-brand-slate">{process.subtitle}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((step) => (
              <div
                key={step.num}
                className={`space-y-3 rounded-3xl border border-slate-200/85 p-6 ${
                  process.cardClass || "bg-white shadow-sm"
                }`}
              >
                <span className="bg-gradient-to-r from-[#6D28D9] to-[#C026D3] bg-clip-text font-display text-2xl font-extrabold text-transparent">
                  {step.num}
                </span>
                <h3 className="font-display text-lg font-bold text-[#1E1B4B]">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-brand-slate sm:text-sm">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section
        id="faq-section"
        className={`w-full py-16 sm:py-20 ${
          faqsConfig.sectionClass || "bg-white"
        }`}
      >
        <div className="mx-auto grid w-[94%] max-w-[1440px] grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="space-y-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full border border-purple-200 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED] ${
                faqsConfig.badgeBgClass || "bg-purple-50"
              }`}
            >
              {faqsConfig.badge}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-[#1E1B4B] sm:text-4xl">
              {faqsConfig.title}
            </h2>
            {faqsConfig.subtitle && (
              <p className="text-sm leading-relaxed text-brand-slate">
                {faqsConfig.subtitle}
              </p>
            )}
          </div>

          <div className="space-y-3">
            {faqsConfig.items.map((item, idx) => {
              const isOpen = idx === openFaqIdx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? "border-purple-200 bg-purple-50/60 shadow-sm"
                      : "border-slate-200/90 bg-white hover:border-purple-200"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-bold text-[#1E1B4B] sm:text-[15px]">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform ${
                        isOpen
                          ? "rotate-180 bg-[#7C3AED] text-white"
                          : "bg-slate-100 text-[#1E1B4B]"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-purple-100/80 px-5 pb-4 pt-3 text-xs leading-relaxed text-brand-slate sm:text-[13.5px]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. RELATED SOLUTIONS */}
      <section
        className={`w-full py-14 sm:py-16 ${
          relatedSolutions.sectionClass ||
          "border-t border-purple-100 bg-[#FAF9FF]"
        }`}
      >
        <div className="mx-auto w-[94%] max-w-[1440px] space-y-8">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#7C3AED]">
              {relatedSolutions.eyebrow}
            </span>
            <h2 className="font-display text-2xl font-extrabold text-[#1E1B4B] sm:text-3xl">
              {relatedSolutions.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedSolutions.items.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={
                    item.targetPath ||
                    (item.homeSection ? `/#${item.homeSection.id}` : "#services-catalog")
                  }
                  onClick={(e) => handleRelatedClick(e, item)}
                  className={`group space-y-3 rounded-3xl border p-6 transition-all hover:border-purple-300 hover:shadow-md ${
                    relatedSolutions.cardClass ||
                    "border-slate-200/85 bg-white"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.iconBoxClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#1E1B4B]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-slate sm:text-sm">
                    {item.desc}
                  </p>
                  <span className="inline-flex items-center gap-1 font-display text-xs font-bold text-[#7C3AED] transition-transform group-hover:translate-x-0.5">
                    <span>{item.ctaLabel || "Learn more"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CONVERSION CTA BAND */}
      <section
        id="get-quote"
        className="w-full bg-gradient-to-br from-[#15224B] via-[#2B1B4E] to-[#3B1152] py-16 text-white sm:py-20"
      >
        <div className="mx-auto w-[94%] max-w-[1440px] space-y-6 text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]">
            {finalCta.title}
          </h2>
          <p className="mx-auto max-w-xl text-sm text-purple-100/85 sm:text-base">
            {finalCta.subtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-display text-xs font-bold text-white shadow-lg transition-all hover:bg-emerald-500 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href="/#connect-section"
              onClick={(e) => handleHomeSectionNav(e, "connect-section")}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-display text-xs font-bold text-[#1E1B4B] shadow-lg transition-all hover:bg-slate-100 sm:text-sm"
            >
              <span>Contact Us &amp; Book Call</span>
              <ArrowRight className="h-4 w-4 text-[#F43F5E]" />
            </a>
          </div>
        </div>
      </section>

      {/* PAGE-ONLY FOOTER */}
      <footer className="w-full border-t border-white/10 bg-[#1C0B2E] py-7 text-purple-200/80">
        <div className="mx-auto flex w-[94%] max-w-[1440px] flex-col items-center justify-between gap-4 text-xs sm:flex-row">
          <span>© 2026 techquitoes. All rights reserved. · Indore, India</span>
          <div className="flex items-center gap-4">
            {footerLinks.map((link) =>
              link.homeSection ? (
                <a
                  key={link.label}
                  href={`/#${link.homeSection.id}`}
                  onClick={(e) =>
                    handleHomeSectionNav(
                      e,
                      link.homeSection.id,
                      link.homeSection.audience
                    )
                  }
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ServiceLandingTemplate;
