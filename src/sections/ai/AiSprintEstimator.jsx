import React, { useState } from "react";
import RevealSection from "../../components/common/RevealSection";
import {
  ESTIMATOR_HIGHLIGHTS,
  ESTIMATOR_MATRIX,
  ESTIMATOR_TIERS,
  ESTIMATOR_TYPES,
} from "../../data/aiSolutionsData";
import { useSiteUI } from "../../context/SiteUIContext";

const AiSprintEstimator = () => {
  const [estType, setEstType] = useState("web");
  const [estTier, setEstTier] = useState("mvp");
  const { triggerContact } = useSiteUI();

  const currentData =
    ESTIMATOR_MATRIX[estType]?.[estTier] || ESTIMATOR_MATRIX.web.mvp;
  const activeTypeLabel =
    ESTIMATOR_TYPES.find((t) => t.id === estType)?.label || "Web / SaaS";
  const activeTierLabel =
    ESTIMATOR_TIERS.find((t) => t.id === estTier)?.label || "Launch MVP";

  return (
    <RevealSection
      id="estimator-section"
      ariaLabelledby="estimator-heading"
      className="w-full bg-white pb-16 pt-2 dark:bg-[var(--bg-primary)] sm:pb-20"
    >
      <div className="mx-auto w-[92%] max-w-[1360px] lg:w-[82%]">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-purple-200/80 bg-[#FAF8FF] p-6 dark:border-purple-500/20 dark:bg-[var(--bg-secondary)] sm:p-9 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Column */}
          <div className="space-y-4">
            <span className="inline-block rounded-full border border-purple-200 bg-white px-3 py-1 text-[10.5px] font-bold uppercase tracking-widest text-brand-violet dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-300">
              TRY IT YOURSELF
            </span>
            <h3
              id="estimator-heading"
              className="font-display text-2xl font-extrabold leading-tight text-brand-ink dark:text-white sm:text-3xl"
            >
              Interactive MVP Sprint &amp; Investment Estimator
            </h3>
            <p className="text-xs leading-relaxed text-brand-slate dark:text-[var(--text-secondary)] sm:text-sm">
              Pick your platform type and feature scope to preview our realistic
              sprint timeline, recommended tech stack, and milestone payment
              breakdown.
            </p>

            <div className="space-y-2.5 pt-1 text-xs text-brand-slate dark:text-slate-300">
              {ESTIMATOR_HIGHLIGHTS.map((item) => (
                <div key={item.num} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-violet text-[10px] font-bold text-white">
                    {item.num}
                  </span>
                  <div>
                    <strong className="text-brand-ink dark:text-white">
                      {item.title}
                    </strong>{" "}
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Calculator Card */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-[var(--bg-card)] sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
              <span className="font-display text-sm font-bold text-brand-ink dark:text-white">
                techquitoes Sprint Calculator
              </span>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                ✓ Instant Estimate
              </span>
            </div>

            <div>
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                1. Select Solution Type
              </span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {ESTIMATOR_TYPES.map((t) => {
                  const active = t.id === estType;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setEstType(t.id)}
                      className={`rounded-xl border px-3 py-2 text-xs transition-all ${
                        active
                          ? "border-brand-violet bg-brand-violet font-bold text-white"
                          : "border-slate-200 bg-slate-50 font-semibold text-brand-ink hover:border-purple-300 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2. Complexity &amp; Integrations
              </span>
              <div className="grid grid-cols-3 gap-2">
                {ESTIMATOR_TIERS.map((tier) => {
                  const active = tier.id === estTier;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setEstTier(tier.id)}
                      className={`rounded-xl border px-2.5 py-2 text-xs transition-all ${
                        active
                          ? "border-brand-violet bg-purple-50 font-bold text-brand-violet dark:bg-purple-500/20 dark:text-purple-200"
                          : "border-slate-200 bg-slate-50 font-semibold text-brand-ink hover:border-purple-300 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-xs dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-brand-slate dark:text-slate-400">
                  Estimated Delivery:
                </span>
                <strong className="font-display text-sm font-extrabold text-brand-ink dark:text-white">
                  {currentData.time}
                </strong>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-brand-slate dark:text-slate-400">
                  Recommended Stack:
                </span>
                <strong className="text-right font-semibold text-brand-violet dark:text-purple-300">
                  {currentData.stack}
                </strong>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 pt-2 dark:border-white/10">
                <span className="text-brand-slate dark:text-slate-400">
                  Indicative Investment:
                </span>
                <strong className="font-display text-base font-extrabold text-brand-navy dark:text-white">
                  {currentData.price}
                </strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                triggerContact({
                  mode: "brief",
                  prefill: `Sprint Estimate Locked — Solution: ${activeTypeLabel} (${activeTierLabel}) | Timeline: ${currentData.time} | Stack: ${currentData.stack} | Budget: ${currentData.price}`,
                })
              }
              className="block w-full rounded-full bg-gradient-to-r from-[#6D28D9] via-[#9333EA] to-[#DB2777] px-4 py-3 text-center font-display text-xs font-bold text-white shadow-pillGlow transition-all hover:brightness-110"
            >
              Lock This Scope &amp; Get Detailed Proposal →
            </button>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

export default AiSprintEstimator;
