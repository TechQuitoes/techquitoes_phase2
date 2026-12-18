import React, { useState } from "react";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import RevealSection from "../components/common/RevealSection";
import SectionBadge from "../components/common/SectionBadge";
import { DNA_PILLARS } from "../data/homeSectionsData";

const OurDnaSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <RevealSection
      id="our-dna"
      ariaLabelledby="dna-heading"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#2A1042] via-[#3A1454] to-[#230D38] py-16 text-white sm:py-20"
    >
      <div className="pointer-events-none absolute -left-24 -top-28 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="relative z-10 mx-auto w-[94%] max-w-[1440px] space-y-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <SectionBadge variant="dark" dotColor="bg-brand-coral">
              OUR DNA &amp; DIFFERENTIATORS
            </SectionBadge>
            <h2
              id="dna-heading"
              className="font-display text-3xl font-extrabold leading-tight tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]"
            >
              What Sets{" "}
              <span className="bg-gradient-to-r from-[#E879F9] to-[#FDA4AF] bg-clip-text text-transparent">
                techquitoes
              </span>{" "}
              Apart
            </h2>
          </div>

          <p className="max-w-md font-body text-xs leading-relaxed text-purple-100/80 sm:text-sm">
            Click any pillar card to expand our engineering depth, delivery
            standards, and measurable business outcomes.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:min-h-[360px] lg:flex-row">
          {DNA_PILLARS.map((item, idx) => {
            const isExpanded = idx === activeIdx;
            const fallbackUrl = `https://placehold.co/800x520/2A1042/FFFFFF?text=${encodeURIComponent(
              item.title
            )}`;

            if (isExpanded) {
              return (
                <div
                  key={`${item.num}-open`}
                  className="dna-card animate-card-enter flex flex-col items-stretch gap-5 rounded-3xl border border-white/80 bg-white p-5 text-brand-ink shadow-2xl dark:border-white/20 dark:bg-[#171326] dark:text-white sm:flex-row sm:p-6 lg:flex-[1.75]"
                >
                  <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-2xl bg-slate-900 sm:h-auto sm:w-44 lg:w-48">
                    <img
                      src={item.img}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = fallbackUrl;
                      }}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-slate-950">
                      {item.num}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <span className="inline-flex items-center rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7E22CE]">
                        {item.badge}
                      </span>
                      <h3 className="font-display text-2xl font-extrabold leading-tight text-brand-ink dark:text-white sm:text-[26px]">
                        {item.title}
                      </h3>
                      <p className="font-body text-xs leading-relaxed text-brand-slate dark:text-slate-300 sm:text-[13.5px]">
                        {item.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-white/10">
                      <a
                        href="#connect-section"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#7E22CE] transition-colors hover:text-brand-ink dark:text-purple-300 dark:hover:text-white"
                      >
                        <span>Discuss With Our Architects</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-[#7E22CE]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={`${item.num}-closed`}
                role="button"
                tabIndex={0}
                aria-expanded="false"
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                className="dna-card group relative flex h-44 cursor-pointer flex-col justify-end overflow-hidden rounded-3xl border border-white/15 bg-slate-950 shadow-xl hover:border-white/40 sm:h-52 lg:h-auto lg:flex-[0.82]"
              >
                <img
                  src={item.img}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallbackUrl;
                  }}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover brightness-90 contrast-110 grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />

                <div className="relative z-10 flex items-end justify-between gap-2 p-4 text-white sm:p-5">
                  <div>
                    <span className="mb-0.5 block font-mono text-[11px] font-semibold text-white/75">
                      {item.num}
                    </span>
                    <h3 className="font-display text-lg font-extrabold leading-tight text-white sm:text-xl">
                      {item.title}
                    </h3>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-slate-950 shadow-md transition-transform group-hover:scale-105">
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
};

export default OurDnaSection;
