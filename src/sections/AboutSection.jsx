import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import RevealSection from "../components/common/RevealSection";
import SectionBadge from "../components/common/SectionBadge";
import { ABOUT_PRINCIPLES } from "../data/homeSectionsData";

const STATEMENT_TEXT =
  "We design and build digital products end to end, from architecture to interface.";
const SUBLINE_TEXT =
  "You bring the idea, we hand back something live, fast, and ready to grow.";
const ACCENT_WORDS = new Set([
  "design",
  "build",
  "digital",
  "products",
  "end",
  "to",
]);

const AboutSection = () => {
  const statementRef = useRef(null);
  const wordRefs = useRef([]);
  const subWordRefs = useRef([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  const [litMainCount, setLitMainCount] = useState(0);
  const [litSubCount, setLitSubCount] = useState(0);

  const mainWords = useMemo(() => STATEMENT_TEXT.split(/\s+/), []);
  const subWords = useMemo(() => SUBLINE_TEXT.split(/\s+/), []);

  // Scroll-driven word illumination
  useEffect(() => {
    const updateProgress = () => {
      const el = statementRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.48))
      );

      setLitMainCount(Math.ceil(progress * mainWords.length));
      const subProgress = Math.min(1, Math.max(0, (progress - 0.55) / 0.45));
      setLitSubCount(Math.floor(subProgress * subWords.length));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, [mainWords.length, subWords.length]);

  // Elastic cursor spring physics for editorial words
  useEffect(() => {
    const allSpans = [...wordRefs.current, ...subWordRefs.current].filter(
      Boolean
    );
    if (!allSpans.length) return undefined;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return undefined;

    const springs = allSpans.map(() => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      scaleX: 1,
      scaleY: 1,
      vScaleX: 0,
      vScaleY: 0,
      skewX: 0,
      vSkewX: 0,
    }));

    const stiffness = 0.14;
    const damping = 0.78;
    const influenceRadius = 120;
    let rafId = 0;

    const tick = () => {
      const pointer = pointerRef.current;
      for (let i = 0; i < allSpans.length; i += 1) {
        const span = allSpans[i];
        const s = springs[i];
        if (!span || !s) continue;

        const rect = span.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;

        let targetX = 0;
        let targetY = 0;
        let targetScaleX = 1;
        let targetScaleY = 1;
        let targetSkewX = 0;

        if (pointer.active) {
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < influenceRadius && dist > 0.001) {
            const factor = Math.pow(1 - dist / influenceRadius, 1.65);
            const nx = dx / dist;
            const ny = dy / dist;
            targetX = nx * factor * 11;
            targetY = ny * factor * 7;
            targetScaleX = 1 + factor * 0.14;
            targetScaleY = 1 - factor * 0.06;
            targetSkewX = -nx * factor * 7;
          }
        }

        s.vx = (s.vx + (targetX - s.x) * stiffness) * damping;
        s.vy = (s.vy + (targetY - s.y) * stiffness) * damping;
        s.vScaleX = (s.vScaleX + (targetScaleX - s.scaleX) * stiffness) * damping;
        s.vScaleY = (s.vScaleY + (targetScaleY - s.scaleY) * stiffness) * damping;
        s.vSkewX = (s.vSkewX + (targetSkewX - s.skewX) * stiffness) * damping;

        s.x += s.vx;
        s.y += s.vy;
        s.scaleX += s.vScaleX;
        s.scaleY += s.vScaleY;
        s.skewX += s.vSkewX;

        span.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(
          2
        )}px, 0) skewX(${s.skewX.toFixed(2)}deg) scale(${s.scaleX.toFixed(
          3
        )}, ${s.scaleY.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mainWords.length, subWords.length]);

  return (
    <RevealSection
      id="why-techquitoes"
      ariaLabelledby="why-heading"
      className="relative w-full overflow-hidden bg-white py-16 dark:bg-[var(--bg-primary)] sm:py-20"
    >
      {/* Anchor alias for existing #about links */}
      <span id="about" className="sr-only" />

      {/* Top Ambient Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[280px] dark:opacity-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(239,234,255,0.62) 0%, rgba(248,244,255,0.34) 48%, rgba(255,255,255,0) 100%), radial-gradient(ellipse at 15% 0%, rgba(216,196,255,0.24), transparent 58%), radial-gradient(ellipse at 85% 0%, rgba(255,218,239,0.20), transparent 56%)",
        }}
      />

      <div
        className="relative z-10 mx-auto w-[92%] max-w-[1280px]"
        onPointerMove={(e) => {
          pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
        }}
        onPointerLeave={() => {
          pointerRef.current = { x: -9999, y: -9999, active: false };
        }}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* LEFT IMAGE CARD */}
          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-slate-100 shadow-[0_24px_70px_rgba(65,45,110,0.13)] dark:bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/1200x960/EEE9FF/30205D?text=Team+Techquitoes";
                }}
                alt="A collaborative software team working together"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17112D]/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-white">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/75 sm:text-xs">
                    Our team. Your technology partner.
                  </div>
                  <div className="mt-1 font-display text-xl font-extrabold sm:text-2xl">
                    Built to bring ideas to life.
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-2 text-[11px] font-semibold backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Indore, India
                </span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 -z-10 h-36 w-36 rounded-full bg-[#DCCBFF]/55 blur-3xl dark:opacity-30" />
          </div>

          {/* RIGHT EDITORIAL CONTENT */}
          <div className="max-w-[650px]">
            <SectionBadge variant="light" dotColor="bg-[#A855F7]">
              Who We Are
            </SectionBadge>

            <h2
              id="why-heading"
              className="mt-5 font-display text-[34px] font-extrabold leading-[1.08] tracking-[-0.04em] text-brand-ink dark:text-white sm:text-[42px] lg:text-[48px]"
            >
              A Technology Team That{" "}
              <span className="bg-gradient-to-r from-[#7040D0] via-[#A044D5] to-[#E04491] bg-clip-text text-transparent">
                Builds With Purpose.
              </span>
            </h2>

            {/* Scroll-lit & cursor-elastic statement */}
            <div className="mt-5 space-y-1.5">
              <p
                ref={statementRef}
                id="whoEditorialStatement"
                className="font-display text-xl leading-[1.28] tracking-[-0.03em] sm:text-2xl lg:text-[26px]"
              >
                {mainWords.map((word, idx) => {
                  const clean = word
                    .replace(/[^a-zA-Z0-9-]/g, "")
                    .toLowerCase();
                  const isAccent = ACCENT_WORDS.has(clean);
                  const lit = idx < litMainCount;
                  return (
                    <React.Fragment key={`${word}-${idx}`}>
                      <span
                        ref={(el) => {
                          wordRefs.current[idx] = el;
                        }}
                        className={`who-editorial-word ${
                          lit ? "is-lit" : ""
                        } ${lit && isAccent ? "is-lit-accent" : ""}`}
                      >
                        {word}
                      </span>
                      {idx < mainWords.length - 1 ? " " : ""}
                    </React.Fragment>
                  );
                })}
              </p>

              <p
                id="whoEditorialSubline"
                className="font-display text-lg leading-[1.32] tracking-[-0.025em] text-slate-400/90 sm:text-xl lg:text-[22px]"
              >
                {subWords.map((word, idx) => (
                  <React.Fragment key={`${word}-${idx}`}>
                    <span
                      ref={(el) => {
                        subWordRefs.current[idx] = el;
                      }}
                      className={`who-subline-word ${
                        idx < litSubCount ? "is-lit" : ""
                      }`}
                    >
                      {word}
                    </span>
                    {idx < subWords.length - 1 ? " " : ""}
                  </React.Fragment>
                ))}
              </p>
            </div>

            <p className="mt-4 font-body text-[15px] leading-[1.8] text-brand-slate dark:text-[var(--text-secondary)] sm:text-base">
              Techquitoes is an Indore-based IT services and software
              development company, established in 2024. We bring together an
              in-house engineering team and an extended network of specialists
              to design, develop and deliver digital solutions for businesses at
              every stage of growth.
            </p>
            <p className="mt-3 font-body text-[15px] leading-[1.8] text-brand-slate dark:text-[var(--text-secondary)] sm:text-base">
              From web and mobile applications to SaaS platforms, AI-powered
              solutions and business automation, we focus on understanding the
              real need behind every brief — then turning it into technology
              that is practical, scalable and built to last.
            </p>

            <a
              href="#core-services"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7040D0] via-[#A044D5] to-[#E04491] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_26px_rgba(143,64,198,0.22)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(143,64,198,0.30)]"
            >
              <span>Explore What We Do</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Three Concise Principles */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-7 dark:border-white/10 sm:mt-16 sm:gap-5 sm:pt-8 md:grid-cols-3">
          {ABOUT_PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 px-1 sm:px-3"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconWrapClass}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-[15px] font-bold text-brand-ink dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-body text-sm leading-relaxed text-brand-slate dark:text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
};

export default AboutSection;
