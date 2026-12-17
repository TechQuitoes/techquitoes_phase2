import React from "react";
import {
  Activity,
  Globe,
  Layers,
  LayoutGrid,
  Smartphone,
  Sparkles,
} from "lucide-react";
import RevealSection from "../../components/common/RevealSection";
import { WHAT_WE_BUILD_CARDS } from "../../data/aiSolutionsData";
import { useSiteUI } from "../../context/SiteUIContext";

const ICON_MAP = {
  sparkles: Sparkles,
  smartphone: Smartphone,
  globe: Globe,
  activity: Activity,
  "layout-grid": LayoutGrid,
  layers: Layers,
};

const CardPreview = ({ card }) => {
  if (card.previewType === "chat") {
    return (
      <div className="space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50 p-3 text-[11px] dark:border-white/10 dark:bg-white/[0.04]">
        <div className="w-fit rounded-xl border border-slate-200/80 bg-white px-3 py-1.5 font-medium text-brand-ink dark:border-white/10 dark:bg-white/10 dark:text-slate-100">
          {card.preview.prompt}
        </div>
        <div className="ml-auto w-[90%] rounded-xl border border-purple-200/80 bg-purple-50 px-3 py-1.5 font-semibold text-brand-violet dark:border-purple-500/30 dark:bg-purple-500/15 dark:text-purple-200">
          {card.preview.reply}
        </div>
      </div>
    );
  }

  if (card.previewType === "status") {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50 p-3 text-[11px] dark:border-white/10 dark:bg-white/[0.04]">
        <div className="space-y-0.5">
          <div className="font-bold text-brand-ink dark:text-white">
            {card.preview.title}
          </div>
          <div className="text-slate-500 dark:text-slate-400">
            {card.preview.subtitle}
          </div>
        </div>
        <span
          className={`rounded-full border px-2.5 py-1 text-[10px] font-bold ${card.preview.badgeClass}`}
        >
          {card.preview.badge}
        </span>
      </div>
    );
  }

  if (card.previewType === "kpis") {
    return (
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200/80 bg-slate-50 p-3 text-center text-[11px] dark:border-white/10 dark:bg-white/[0.04]">
        {card.preview.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-200/70 bg-white py-1.5 dark:border-white/10 dark:bg-white/[0.06]"
          >
            <div className={`font-extrabold ${kpi.valueClass}`}>
              {kpi.value}
            </div>
            <div className="text-[9.5px] text-slate-500 dark:text-slate-400">
              {kpi.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50 p-3 text-[11px] dark:border-white/10 dark:bg-white/[0.04]">
      <span className="font-semibold text-brand-ink dark:text-slate-100">
        {card.preview.left}
      </span>
      <span className={`font-bold ${card.preview.rightClass}`}>
        {card.preview.right}
      </span>
    </div>
  );
};

const AiWhatWeBuild = () => {
  const { triggerContact } = useSiteUI();

  return (
    <RevealSection
      id="what-we-build"
      ariaLabelledby="services-heading"
      className="w-full bg-white py-16 dark:bg-[var(--bg-primary)] sm:py-20"
    >
      <span id="core-services" className="sr-only" />

      <div className="mx-auto w-[92%] max-w-[1360px] space-y-10 lg:w-[82%]">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-violet dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-300">
            WHAT WE BUILD
          </span>
          <h2
            id="services-heading"
            className="font-display text-2xl font-extrabold tracking-[-0.025em] text-brand-ink dark:text-white sm:text-4xl"
          >
            Complete IT &amp; AI Services for Growing Businesses
          </h2>
          <p className="text-sm leading-relaxed text-brand-slate dark:text-[var(--text-secondary)] sm:text-[15.5px]">
            From your first high-converting web platform to custom Flutter apps,
            private AI copilots, and Microsoft 365 automation — engineered by one
            dedicated team.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHAT_WE_BUILD_CARDS.map((card) => {
            const Icon = ICON_MAP[card.icon] || Sparkles;
            return (
              <div
                key={card.id}
                className="flex flex-col justify-between space-y-5 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft transition-all hover:border-purple-200 hover:shadow-softHover dark:border-white/10 dark:bg-[var(--bg-card)] dark:hover:border-purple-500/30"
              >
                <div className="space-y-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${card.iconBoxClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-brand-ink dark:text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-brand-slate dark:text-[var(--text-secondary)] sm:text-[13.5px]">
                    {card.description}
                  </p>
                  <CardPreview card={card} />
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-2 dark:border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[10.5px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      triggerContact({
                        mode: "brief",
                        prefill: `Interested in scoping: ${card.title}`,
                      })
                    }
                    className="text-xs font-bold text-brand-violet transition-colors hover:text-brand-navy dark:text-purple-300 dark:hover:text-white"
                  >
                    Scope →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
};

export default AiWhatWeBuild;
