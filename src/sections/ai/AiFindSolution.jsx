import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import RevealSection from "../../components/common/RevealSection";
import { INDUSTRY_SOLUTIONS } from "../../data/aiSolutionsData";
import { useSiteUI } from "../../context/SiteUIContext";

const AiFindSolution = () => {
  const [activeIndustryId, setActiveIndustryId] = useState(
    INDUSTRY_SOLUTIONS[0].id
  );
  const { triggerContact } = useSiteUI();

  const cur =
    INDUSTRY_SOLUTIONS.find((item) => item.id === activeIndustryId) ||
    INDUSTRY_SOLUTIONS[0];

  return (
    <RevealSection
      id="industry-solutions"
      ariaLabelledby="industry-heading"
      className="w-full border-y border-purple-100/80 bg-[#FAF8FF] py-16 dark:border-white/10 dark:bg-[var(--bg-secondary)] sm:py-20"
    >
      <div className="mx-auto w-[92%] max-w-[1360px] space-y-8 lg:w-[82%]">
        <div className="mx-auto max-w-2xl space-y-2.5 text-center">
          <span className="inline-block rounded-full border border-purple-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-violet dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-300">
            FIND YOUR SOLUTION
          </span>
          <h2
            id="industry-heading"
            className="font-display text-2xl font-extrabold tracking-[-0.025em] text-brand-ink dark:text-white sm:text-4xl"
          >
            What Kind of Business Do You Run?
          </h2>
          <p className="text-xs text-brand-slate dark:text-[var(--text-secondary)] sm:text-sm">
            Select your industry to inspect the exact workflow challenges we
            solve and our recommended architecture.
          </p>
        </div>

        {/* Horizontal Industry Pill Tabs */}
        <div
          id="industryTabsRow"
          role="tablist"
          aria-label="Industries"
          className="no-scrollbar flex items-center justify-start gap-2 overflow-x-auto pb-1 sm:justify-center"
        >
          {INDUSTRY_SOLUTIONS.map((ind) => {
            const isActive = ind.id === activeIndustryId;
            return (
              <button
                key={ind.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndustryId(ind.id)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs transition-all ${
                  isActive
                    ? "bg-brand-violet font-display font-bold text-white shadow-pillGlow"
                    : "border border-slate-200 bg-white font-semibold text-brand-slate hover:text-brand-ink dark:border-white/10 dark:bg-[var(--bg-card)] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {ind.tab}
              </button>
            );
          })}
        </div>

        {/* 2-Column Solution Detail Card */}
        <div
          id="industryDetailCard"
          className="rounded-3xl border border-slate-200/95 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-[var(--bg-card)] sm:p-9"
        >
          <div
            key={cur.id}
            className="animate-panel-enter grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-brand-violet dark:text-purple-300">
                <span className="rounded-md border border-purple-200 bg-purple-50 px-2 py-0.5 font-mono dark:border-purple-500/30 dark:bg-purple-500/15">
                  {cur.num}
                </span>
                <span>{cur.tab}</span>
              </div>

              <h3 className="font-display text-xl font-extrabold leading-snug text-brand-ink dark:text-white sm:text-2xl">
                {cur.headline}
              </h3>

              <p className="rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs text-brand-slate dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 sm:text-[13.5px]">
                {cur.pain}
              </p>

              <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                {cur.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex items-start gap-2 text-xs font-medium text-brand-ink dark:text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    triggerContact({
                      mode: "call",
                      prefill: `Industry Solution Inquiry: ${cur.tab} — ${cur.headline}`,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-brand-indigo"
                >
                  <span>{cur.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Clean UI Preview Box */}
            <div className="space-y-4 rounded-2xl border border-purple-200/80 bg-[#FAF8FF] p-5 dark:border-purple-500/20 dark:bg-white/[0.04]">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-brand-ink dark:text-white">
                  {cur.uiTitle}
                </span>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                  Live Ready
                </span>
              </div>

              <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-white p-4 dark:border-white/10 dark:bg-[var(--bg-card)]">
                <div className="text-xs font-bold text-brand-violet dark:text-purple-300">
                  {cur.uiStat}
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-purple-100 dark:bg-white/10">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#DB2777]" />
                </div>
                <div className="flex items-center justify-between pt-1 text-[11px] text-brand-slate dark:text-slate-400">
                  <span>Milestone Delivery</span>
                  <span className="font-bold text-brand-ink dark:text-white">
                    100% IP Handover
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

export default AiFindSolution;
