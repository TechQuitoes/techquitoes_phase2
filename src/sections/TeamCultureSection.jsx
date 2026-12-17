import React from "react";
import { Award } from "lucide-react";
import RevealSection from "../components/common/RevealSection";
import { CULTURE_PILLARS } from "../data/homeSectionsData";

const TeamCultureSection = () => {
  return (
    <RevealSection
      id="team-work-culture"
      ariaLabelledby="culture-heading"
      className="relative w-full overflow-hidden border-y border-slate-200/70 bg-slate-50/70 py-16 dark:border-white/10 dark:bg-[var(--bg-secondary)] sm:py-20"
    >
      <div className="mx-auto w-[94%] max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.45fr] lg:gap-12">
          {/* LEFT IMAGE */}
          <div className="relative w-full">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-200 shadow-xl dark:border-white/10 dark:bg-slate-800">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/1200x750/EEF2FF/15224B?text=Our+Team+%26+Work+Culture";
                }}
                alt="Team members collaborating around a screen in a modern office"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* RIGHT CONTENT & 5 PILLAR CARDS */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-amber-600 dark:text-amber-400">
                <Award className="h-4 w-4 text-amber-500" />
                <span>Our Team &amp; Work Culture</span>
              </div>

              <h2
                id="culture-heading"
                className="font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-brand-ink dark:text-white sm:text-4xl lg:text-[42px]"
              >
                A Remote, Agile &amp; Client-Focused Team
              </h2>

              <p className="font-body text-sm leading-relaxed text-brand-slate dark:text-[var(--text-secondary)] sm:text-[15.5px]">
                We collaborate across development, design, marketing, and AI to
                deliver thoughtful digital solutions with clear communication
                and a shared focus on your goals.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
              {CULTURE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="space-y-2.5 rounded-2xl border border-slate-200/85 bg-white p-4 shadow-sm transition-all hover:border-amber-300/70 hover:shadow-md dark:border-white/10 dark:bg-[var(--bg-card)]"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg text-amber-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xs font-bold leading-snug text-brand-ink dark:text-white sm:text-[13px]">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-[11.5px] leading-relaxed text-brand-slate dark:text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

export default TeamCultureSection;
