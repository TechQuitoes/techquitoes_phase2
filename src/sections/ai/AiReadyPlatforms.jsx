import React from "react";
import { ArrowRight } from "lucide-react";
import RevealSection from "../../components/common/RevealSection";
import { READY_PLATFORMS } from "../../data/aiSolutionsData";
import { useSiteUI } from "../../context/SiteUIContext";

const AiReadyPlatforms = () => {
  const { triggerContact, openProjectModal } = useSiteUI();

  return (
    <RevealSection
      id="ready-products"
      ariaLabelledby="products-heading"
      className="w-full bg-white py-16 dark:bg-[var(--bg-primary)] sm:py-20"
    >
      <div className="mx-auto w-[92%] max-w-[1360px] space-y-12 lg:w-[82%]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl space-y-2">
            <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-violet dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-300">
              READY PLATFORMS &amp; CASE STUDIES
            </span>
            <h2
              id="products-heading"
              className="font-display text-2xl font-extrabold tracking-[-0.025em] text-brand-ink dark:text-white sm:text-4xl"
            >
              Deploy in Days, Not Months
            </h2>
            <p className="text-xs leading-relaxed text-brand-slate dark:text-[var(--text-secondary)] sm:text-sm">
              Battle-tested platforms built by techquitoes and customized to
              your brand, workflows, and cloud environment.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              triggerContact({
                mode: "call",
                prefill: "Request a live walkthrough on our data.",
              })
            }
            className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-brand-violet transition-colors hover:text-brand-navy dark:text-purple-300 dark:hover:text-white"
          >
            <span>Request a live walkthrough on your data</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {READY_PLATFORMS.map((platform) => (
            <div
              key={platform.id}
              className="flex flex-col justify-between space-y-6 rounded-3xl border border-slate-200/95 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-[var(--bg-card)] sm:p-7"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-[10.5px] font-bold ${platform.badgeClass}`}
                  >
                    {platform.badge}
                  </span>
                  <span className={`text-xs font-bold ${platform.rightBadgeClass}`}>
                    {platform.rightBadge}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-extrabold text-brand-ink dark:text-white">
                    {platform.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-brand-slate dark:text-[var(--text-secondary)] sm:text-[13.5px]">
                    {platform.description}
                  </p>
                </div>

                <div className="space-y-3 rounded-2xl border border-slate-200/90 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-brand-ink dark:text-white">
                      {platform.panelTitle}
                    </span>
                    <span className={`text-[11px] font-semibold ${platform.panelStatusClass}`}>
                      {platform.panelStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {platform.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-slate-200/80 bg-white p-2.5 dark:border-white/10 dark:bg-white/[0.06]"
                      >
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          {stat.label}
                        </div>
                        <div
                          className={`font-display text-base font-extrabold ${stat.valueClass}`}
                        >
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="divide-y divide-slate-100 rounded-xl border border-slate-200/80 bg-white text-[11px] dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.06]">
                    {platform.rows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between px-3 py-2"
                      >
                        <span className="font-semibold text-brand-ink dark:text-slate-100">
                          {row.label}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${row.tagClass}`}
                        >
                          {row.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-2 dark:border-white/10">
                <button
                  type="button"
                  onClick={() =>
                    triggerContact({
                      mode: "call",
                      prefill: `Live Demo Request: ${platform.title}`,
                    })
                  }
                  className="rounded-full bg-brand-navy px-5 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-brand-indigo"
                >
                  Book Live Demo
                </button>
                <button
                  type="button"
                  onClick={() => openProjectModal(platform.modalProject)}
                  className="text-xs font-bold text-brand-violet hover:underline dark:text-purple-300"
                >
                  View Architecture →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
};

export default AiReadyPlatforms;
