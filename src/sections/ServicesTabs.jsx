import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import RevealSection from "../components/common/RevealSection";
import { CORE_SERVICES_DATA } from "../data/homeSectionsData";

const ServicesTabs = () => {
  const [activeServiceId, setActiveServiceId] = useState(
    CORE_SERVICES_DATA[0].id
  );

  const active =
    CORE_SERVICES_DATA.find((s) => s.id === activeServiceId) ||
    CORE_SERVICES_DATA[0];

  return (
    <RevealSection
      id="core-services"
      ariaLabelledby="services-heading"
      className="relative w-full overflow-hidden bg-white pb-16 pt-12 dark:bg-[var(--bg-primary)] sm:pb-20"
    >
      <div className="mx-auto w-[94%] max-w-[1440px] space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h2
            id="services-heading"
            className="font-display text-xl font-extrabold tracking-[-0.02em] text-brand-ink dark:text-white sm:text-2xl"
          >
            Core Services{" "}
            <span className="text-brand-violet dark:text-[#C084FC]">
              @techquitoes
            </span>
          </h2>
          <span className="font-body text-xs text-brand-slate dark:text-[var(--text-secondary)]">
            Select a capability to explore deliverables &amp; architecture
          </span>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[0.34fr_0.66fr]">
          {/* LEFT TABS */}
          <div
            role="tablist"
            aria-label="Core Services"
            className="flex flex-col justify-between gap-2.5"
          >
            {CORE_SERVICES_DATA.map((svc) => {
              const Icon = svc.icon;
              const isActive = svc.id === activeServiceId;

              return (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveServiceId(svc.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                    isActive
                      ? "border-transparent bg-gradient-to-r from-[#6D28D9] via-[#9333EA] to-[#DB2777] font-display font-bold text-white shadow-pillGlow"
                      : "border-slate-200/90 bg-slate-50/90 font-semibold text-brand-ink hover:bg-purple-50/60 dark:border-white/10 dark:bg-[var(--bg-card)] dark:text-white dark:hover:bg-white/[0.06]"
                  }`}
                >
                  <span className="flex items-center gap-3 text-xs sm:text-[13.5px]">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "border border-slate-200/80 bg-white text-brand-violet dark:border-white/10 dark:bg-white/10 dark:text-[#C084FC]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{svc.title}</span>
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-white" : "text-slate-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* RIGHT DETAIL PANEL */}
          <div className="flex min-h-[380px] flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-[#0F1631] via-[#17193B] to-[#271444] p-6 text-white shadow-card sm:p-8">
            <div key={active.id} className="animate-card-enter space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-purple-400/30 bg-purple-500/20 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-purple-200">
                  {active.badge}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  Typical Sprint Delivery:{" "}
                  <strong className="text-white">{active.timeline}</strong>
                </span>
              </div>

              <h3 className="font-display text-xl font-extrabold leading-snug text-white sm:text-2xl lg:text-[28px]">
                {active.headline}
              </h3>

              <p className="font-body text-xs leading-relaxed text-slate-300 sm:text-sm">
                {active.summary}
              </p>

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                {active.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="font-body text-xs leading-relaxed text-slate-200">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.07] px-2.5 py-1 font-mono text-[11px] text-purple-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href="#connect-section"
                className="tq-btn-gradient px-5 py-2.5 text-xs"
              >
                <span>Get Started</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

export default ServicesTabs;
