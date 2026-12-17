import React from "react";
import RevealSection from "../../components/common/RevealSection";
import {
  HOW_WE_WORK_STEPS,
  WHY_COMPARISON_ROWS,
} from "../../data/aiSolutionsData";

const AiWhyAndProcess = () => {
  return (
    <RevealSection
      id="why-techquitoes"
      ariaLabelledby="why-heading"
      className="w-full border-y border-purple-100/80 bg-[#FAF8FF] py-16 dark:border-white/10 dark:bg-[var(--bg-secondary)] sm:py-20"
    >
      <div className="mx-auto w-[92%] max-w-[1360px] space-y-16 lg:w-[82%]">
        {/* Comparison Matrix */}
        <div className="space-y-8">
          <div className="mx-auto max-w-2xl space-y-2.5 text-center">
            <span className="inline-block rounded-full border border-purple-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-violet dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-300">
              WHY TECHQUITOES
            </span>
            <h2
              id="why-heading"
              className="font-display text-2xl font-extrabold tracking-[-0.025em] text-brand-ink dark:text-white sm:text-4xl"
            >
              Why Businesses Switch to Us
            </h2>
            <p className="text-xs text-brand-slate dark:text-[var(--text-secondary)] sm:text-sm">
              We combine senior product architecture with clear communication,
              milestone billing, and full IP ownership.
            </p>
          </div>

          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200/95 bg-white shadow-soft dark:border-white/10 dark:bg-[var(--bg-card)]">
            <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 px-5 py-4 font-display text-xs font-extrabold dark:border-white/10 dark:bg-white/[0.04] sm:px-7 sm:text-sm">
              <div className="text-brand-slate dark:text-slate-300">
                Criteria
              </div>
              <div className="text-slate-400">Typical Agency</div>
              <div className="flex items-center gap-1.5 text-brand-violet dark:text-purple-300">
                <span>techquitoes</span>
                <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] dark:bg-purple-500/20">
                  ✓
                </span>
              </div>
            </div>

            <div className="divide-y divide-slate-100 text-xs dark:divide-white/10 sm:text-[13.5px]">
              {WHY_COMPARISON_ROWS.map((row) => (
                <div
                  key={row.criteria}
                  className="grid grid-cols-3 items-center px-5 py-4 sm:px-7"
                >
                  <div className="font-semibold text-brand-ink dark:text-white">
                    {row.criteria}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">
                    {row.agency}
                  </div>
                  <div
                    className={`font-bold ${
                      row.highlight
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-brand-ink dark:text-slate-100"
                    }`}
                  >
                    {row.tq}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How We Work: 4 Simple Steps */}
        <div id="how-we-work" className="space-y-8 pt-2">
          <div className="mx-auto max-w-2xl space-y-2 text-center">
            <span className="inline-block rounded-full border border-purple-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-violet dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-300">
              HOW WE WORK
            </span>
            <h3 className="font-display text-2xl font-extrabold text-brand-ink dark:text-white sm:text-3xl">
              From First Call to Launch in 4 Simple Steps
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK_STEPS.map((step) => (
              <div
                key={step.num}
                className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-[var(--bg-card)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-extrabold text-brand-violet dark:text-purple-300">
                    {step.num}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${step.badgeClass}`}
                  >
                    {step.badge}
                  </span>
                </div>
                <h4 className="font-display text-base font-bold text-brand-ink dark:text-white">
                  {step.title}
                </h4>
                <p className="text-xs leading-relaxed text-brand-slate dark:text-[var(--text-secondary)]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

export default AiWhyAndProcess;
