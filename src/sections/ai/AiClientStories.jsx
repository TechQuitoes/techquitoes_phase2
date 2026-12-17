import React from "react";
import RevealSection from "../../components/common/RevealSection";
import { CLIENT_STORIES } from "../../data/aiSolutionsData";

const AiClientStories = () => {
  return (
    <RevealSection
      id="client-stories"
      ariaLabelledby="testimonials-heading"
      className="w-full border-b border-slate-200/70 bg-white py-16 dark:border-white/10 dark:bg-[var(--bg-primary)] sm:py-20"
    >
      <div className="mx-auto w-[92%] max-w-[1360px] space-y-8 lg:w-[82%]">
        <div className="mx-auto max-w-2xl space-y-2 text-center">
          <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-violet dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-300">
            CLIENT STORIES
          </span>
          <h2
            id="testimonials-heading"
            className="font-display text-2xl font-extrabold tracking-[-0.025em] text-brand-ink dark:text-white sm:text-4xl"
          >
            Trusted by Growing Enterprises &amp; Founders
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLIENT_STORIES.map((story) => (
            <div
              key={story.name}
              className="flex flex-col justify-between space-y-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-[var(--bg-card)]"
            >
              <div className="space-y-2.5">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${story.badgeClass}`}
                >
                  {story.badge}
                </span>
                <p className="text-xs leading-relaxed text-brand-slate dark:text-slate-300 sm:text-[13.5px]">
                  {story.quote}
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-slate-100 pt-3 dark:border-white/10">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-xs font-extrabold ${story.avatarClass}`}
                >
                  {story.initials}
                </span>
                <div>
                  <div className="font-display text-xs font-bold text-brand-ink dark:text-white">
                    {story.name}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {story.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
};

export default AiClientStories;
