import React from "react";
import { Award, ChevronRight } from "lucide-react";
import RevealSection from "../components/common/RevealSection";
import { PROCESS_STEPS_DATA } from "../data/homeSectionsData";

const FiveStepProcess = () => {
  return (
    <RevealSection
      id="how-we-work"
      ariaLabelledby="five-step-heading"
      className="relative w-full overflow-hidden border-b border-slate-200/70 bg-white pt-10 pb-14 dark:border-white/10 dark:bg-[var(--bg-primary)] sm:pt-12 sm:pb-16"
    >
      <div className="mx-auto w-[94%] max-w-[1440px] space-y-10">
        <div className="mx-auto max-w-2xl space-y-2.5 text-center">
          <div className="inline-flex items-center justify-center gap-1.5 text-xs font-bold tracking-wide text-amber-600 dark:text-amber-400">
            <Award className="h-4 w-4 text-amber-500" />
            <span>How We Work</span>
          </div>

          <h2
            id="five-step-heading"
            className="font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-brand-ink dark:text-white sm:text-4xl lg:text-[42px]"
          >
            Our Proven 5-Step Process
          </h2>

          <p className="font-body text-xs leading-relaxed text-brand-slate dark:text-[var(--text-secondary)] sm:text-sm">
            A clear, collaborative, and results-focused process from idea to
            long-term growth.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-2.5">
          {PROCESS_STEPS_DATA.map((step, index) => {
            const Icon = step.icon;
            return (
              <React.Fragment key={step.num}>
                <div
                  className={`space-y-3 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-white/10 dark:bg-[var(--bg-card)] ${step.hoverBorder}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${step.badgeClass}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className={`text-xs font-extrabold ${step.numClass}`}>
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-brand-ink dark:text-white">
                    {step.title}
                  </h3>
                  <p className="font-body text-xs leading-relaxed text-brand-slate dark:text-[var(--text-secondary)]">
                    {step.desc}
                  </p>
                </div>

                {index < PROCESS_STEPS_DATA.length - 1 && (
                  <div className="hidden items-center justify-center text-amber-400 lg:flex">
                    <ChevronRight className="h-4 w-4" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
};

export default FiveStepProcess;
