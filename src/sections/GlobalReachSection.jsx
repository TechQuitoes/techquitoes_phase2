import React from "react";
import {
  ArrowRight,
  Globe,
  Globe2,
  Headphones,
  MessageCircle,
  MessageSquare,
} from "lucide-react";
import RevealSection from "../components/common/RevealSection";
import { useSiteUI } from "../context/SiteUIContext";
import {
  GLOBAL_MAP_ARCS,
  GLOBAL_MAP_HUBS,
  WORLD_CONTINENT_POLYGONS,
} from "../data/homeSectionsData";

const GlobalReachSection = () => {
  const { triggerContact } = useSiteUI();

  return (
    <RevealSection
      id="global-reach"
      ariaLabelledby="global-reach-heading"
      className="relative w-full overflow-hidden bg-[#061525] py-8 text-white sm:py-9"
    >
      <div className="mx-auto w-[94%] max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.94fr_1.42fr_0.86fr] lg:gap-7">
          {/* LEFT: Stats & Copy */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-amber-400">
              <Globe className="h-3.5 w-3.5" />
              <span>Global Reach</span>
            </div>

            <h2
              id="global-reach-heading"
              className="font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-3xl lg:text-[36px]"
            >
              <span className="block">Serving Clients</span>
              <span className="mt-0.5 block">Worldwide</span>
            </h2>

            <p className="max-w-sm font-body text-xs leading-relaxed text-slate-300/90">
              We work remotely with businesses across 140+ Countries, helping
              them build, rank, automate, and grow online — wherever they are.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-white">
                <Globe2 className="h-3.5 w-3.5 text-amber-400" />
                <span>140+ Countries</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-white">
                <MessageSquare className="h-3.5 w-3.5 text-amber-400" />
                <span>2K+ Reviews</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-white">
                <Headphones className="h-3.5 w-3.5 text-amber-400" />
                <span>Reliable Support</span>
              </div>
            </div>
          </div>

          {/* CENTER: Animated Dot-Matrix World Map */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="relative h-[205px] overflow-hidden rounded-lg border border-sky-400/10 bg-[#061A30] shadow-xl sm:h-[222px]">
              <svg
                id="globalReachMapSvg"
                viewBox="0 0 800 420"
                role="img"
                aria-label="Animated dotted world map with glowing hub nodes and connection arcs across global regions"
                className="h-full w-full select-none"
              >
                <defs>
                  <radialGradient
                    id="globalCenterBlueGlow"
                    cx="55%"
                    cy="46%"
                    r="55%"
                  >
                    <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.34" />
                    <stop offset="55%" stopColor="#0284C7" stopOpacity="0.09" />
                    <stop offset="100%" stopColor="#061A30" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient
                    id="globalHubAmberGlow"
                    cx="50%"
                    cy="50%"
                    r="50%"
                  >
                    <stop offset="0%" stopColor="#FEF3C7" stopOpacity="1" />
                    <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                  </radialGradient>
                  <pattern
                    id="globalDotPattern"
                    width="6.5"
                    height="6.5"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2" cy="2" r="1.05" fill="#60A5FA" />
                  </pattern>
                  <mask id="globalContinentsMask">
                    <rect width="800" height="420" fill="#000000" />
                    <g>
                      {WORLD_CONTINENT_POLYGONS.map((d, idx) => (
                        <path key={idx} d={d} fill="#FFFFFF" />
                      ))}
                    </g>
                  </mask>
                </defs>

                <rect
                  width="800"
                  height="420"
                  fill="url(#globalCenterBlueGlow)"
                />

                <rect
                  width="800"
                  height="420"
                  fill="url(#globalDotPattern)"
                  mask="url(#globalContinentsMask)"
                  className="global-dot-field"
                />

                <g
                  fill="none"
                  stroke="#FCD34D"
                  strokeWidth="1.35"
                  strokeOpacity="0.82"
                  strokeLinecap="round"
                >
                  {GLOBAL_MAP_ARCS.map((arc, idx) => (
                    <path
                      key={idx}
                      className="global-arc-path"
                      d={arc.d}
                      style={{ animationDelay: arc.delay }}
                    />
                  ))}
                </g>

                <g>
                  {GLOBAL_MAP_HUBS.map((h, idx) => (
                    <g key={idx} className="global-hub-pin">
                      <circle
                        cx={h.x}
                        cy={h.y}
                        r={h.halo}
                        fill="url(#globalHubAmberGlow)"
                        opacity={h.primary ? "0.68" : "0.45"}
                      />
                      <circle
                        cx={h.x}
                        cy={h.y}
                        r={h.r}
                        fill="#FDE68A"
                        className="global-node-halo"
                        style={{
                          animationDelay: `${-(idx * 0.45).toFixed(2)}s`,
                        }}
                      />
                      <circle
                        cx={h.x}
                        cy={h.y}
                        r={h.primary ? 2.4 : 1.8}
                        fill="#FFFFFF"
                      />
                    </g>
                  ))}
                </g>
              </svg>
            </div>
          </div>

          {/* RIGHT: White Channel Directory Card */}
          <div className="space-y-2 rounded-2xl border border-slate-200/80 bg-white p-3.5 text-brand-ink shadow-xl">
            <button
              type="button"
              onClick={() =>
                triggerContact({
                  mode: "brief",
                  prefill: "Inquiry via Kwork, Fiverr & Upwork",
                })
              }
              className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-slate-200/75 bg-slate-50/90 px-3 py-2 text-left transition-all hover:border-amber-300 hover:bg-amber-50/60"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-300 font-display text-xs font-extrabold text-slate-950">
                  K
                </span>
                <div className="min-w-0">
                  <div className="font-display text-xs font-bold leading-tight text-brand-ink">
                    Kwork
                  </div>
                  <div className="truncate text-[10.5px] text-brand-slate">
                    Professional services &amp; projects
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[9px] font-bold">
                    <span className="rounded bg-emerald-100 px-1.5 text-emerald-800">
                      fiverr.
                    </span>
                    <span className="rounded bg-lime-100 px-1.5 text-lime-900">
                      upwork
                    </span>
                    <span className="rounded bg-amber-200 px-1.5 text-amber-950">
                      KWORK
                    </span>
                  </div>
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-brand-ink" />
            </button>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-slate-200/75 bg-slate-50/90 px-3 py-2 transition-all hover:border-sky-300 hover:bg-sky-50/70"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0A66C2] font-display text-[11px] font-extrabold text-white">
                  in
                </span>
                <div className="min-w-0">
                  <div className="font-display text-xs font-bold leading-tight text-brand-ink">
                    LinkedIn
                  </div>
                  <div className="truncate text-[10.5px] text-brand-slate">
                    Company updates &amp; insights
                  </div>
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-brand-ink" />
            </a>

            <a
              href="https://wa.me/919826000000"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-slate-200/75 bg-slate-50/90 px-3 py-2 transition-all hover:border-emerald-300 hover:bg-emerald-50/70"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-white">
                  <MessageCircle className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <div className="font-display text-xs font-bold leading-tight text-brand-ink">
                    WhatsApp
                  </div>
                  <div className="truncate text-[10.5px] text-brand-slate">
                    Quick project discussion
                  </div>
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-brand-ink" />
            </a>

            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-slate-200/75 bg-slate-50/90 px-3 py-2 transition-all hover:border-blue-300 hover:bg-blue-50/70"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1877F2] font-display text-xs font-extrabold text-white">
                  f
                </span>
                <div className="min-w-0">
                  <div className="font-display text-xs font-bold leading-tight text-brand-ink">
                    Facebook
                  </div>
                  <div className="truncate text-[10.5px] text-brand-slate">
                    News, work &amp; client updates
                  </div>
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-brand-ink" />
            </a>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

export default GlobalReachSection;
