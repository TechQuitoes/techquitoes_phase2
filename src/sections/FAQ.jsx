import React, { useState } from "react";
import { ArrowRight, ChevronDown, MessageSquarePlus } from "lucide-react";
import RevealSection from "../components/common/RevealSection";
import SectionBadge from "../components/common/SectionBadge";
import { ENTERPRISE_FAQ_ITEMS } from "../data/homeSectionsData";
import { useSiteUI } from "../context/SiteUIContext";

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);
  const { triggerContact } = useSiteUI();

  return (
    <RevealSection
      id="faq"
      ariaLabelledby="faq-heading"
      className="relative w-full bg-white py-16 dark:bg-[var(--bg-primary)] sm:py-20"
    >
      <span id="process-proof" className="sr-only" />

      <div className="mx-auto w-[94%] max-w-[1440px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* LEFT INTRO + ARCHITECT CALLOUT */}
          <div className="space-y-4">
            <SectionBadge variant="pill">
              FREQUENTLY ASKED QUESTIONS
            </SectionBadge>

            <h2
              id="faq-heading"
              className="font-display text-2xl font-extrabold leading-tight tracking-[-0.025em] text-brand-ink dark:text-white sm:text-3xl lg:text-[34px]"
            >
              Clear Answers Before{" "}
              <span className="text-brand-violet dark:text-[#C084FC]">
                We Start Building
              </span>
            </h2>

            <p className="font-body text-xs leading-relaxed text-brand-slate dark:text-[var(--text-secondary)] sm:text-sm">
              Everything enterprise leaders, founders, and product managers ask
              about our engagement models, IP ownership, timelines, and
              post-launch support.
            </p>

            <div className="space-y-3 rounded-3xl border border-slate-200/90 bg-slate-50 p-5 dark:border-white/10 dark:bg-[var(--bg-card)]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white">
                  <MessageSquarePlus className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-brand-ink dark:text-white">
                    Have a specific technical question?
                  </div>
                  <div className="text-xs text-brand-slate dark:text-[var(--text-secondary)]">
                    Talk directly with a Solution Architect—no sales fluff.
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => triggerContact({ mode: "call" })}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-violet transition-colors hover:text-brand-navy dark:text-[#C084FC] dark:hover:text-white"
              >
                <span>Book a Free 30-Min Architecture Call</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* RIGHT ACCORDION LIST */}
          <div id="faqAccordionList" className="space-y-3">
            {ENTERPRISE_FAQ_ITEMS.map((item, idx) => {
              const isOpen = idx === openIdx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? "border-purple-200 bg-purple-50/50 shadow-sm dark:border-purple-500/30 dark:bg-purple-500/10"
                      : "border-slate-200/90 bg-white hover:border-purple-200 dark:border-white/10 dark:bg-[var(--bg-card)] dark:hover:border-purple-500/30"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-bold text-brand-ink dark:text-white sm:text-[15px]">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform ${
                        isOpen
                          ? "rotate-180 bg-brand-violet text-white"
                          : "bg-slate-100 text-brand-ink dark:bg-white/10 dark:text-white"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-purple-100/80 px-5 pb-4 pt-3 font-body text-xs leading-relaxed text-brand-slate dark:border-white/10 dark:text-slate-300 sm:text-[13.5px]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

export default FAQ;
