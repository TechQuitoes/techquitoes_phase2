import React, { useEffect } from "react";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { useSiteUI } from "../../context/SiteUIContext";

const DetailModal = () => {
  const { modalState, closeModal, triggerContact } = useSiteUI();
  const { type, data } = modalState;

  useEffect(() => {
    if (!type) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [type, closeModal]);

  if (!type || !data) return null;

  const isProject = type === "project";
  const categoryBadge = isProject
    ? data.category || "CASE STUDY"
    : "CORPORATE GOVERNANCE";
  const metricBadge = isProject
    ? data.metric || "PRODUCTION DELIVERY"
    : "EFFECTIVE 2026";
  const title = isProject ? data.title : data;

  const coverImage = isProject
    ? data.screens?.[0] || data.image_urls?.[0]
    : null;
  const stackList = isProject ? data.stack || data.techstack || [] : [];

  return (
    <div
      id="caseStudyModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
    >
      <div className="animate-card-enter relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-[#171326]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 bg-gradient-to-r from-[#0F1938] via-[#1B2252] to-[#3B1558] px-6 py-5 text-white">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-purple-200">
                {categoryBadge}
              </span>
              <span className="rounded-full border border-brand-coral/40 bg-brand-coral/25 px-2.5 py-0.5 text-[10.5px] font-bold text-rose-200">
                {metricBadge}
              </span>
            </div>
            <h3
              id="modalTitle"
              className="font-display text-xl font-extrabold text-white sm:text-2xl"
            >
              {title}
            </h3>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] space-y-5 overflow-y-auto p-6 text-sm text-brand-slate dark:text-slate-300">
          {isProject ? (
            <>
              {coverImage && (
                <div className="h-48 overflow-hidden rounded-2xl bg-slate-900 sm:h-56">
                  <img
                    src={coverImage}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = `https://placehold.co/700x400/15224B/FFFFFF?text=${encodeURIComponent(
                        data.title || "Case Study"
                      )}`;
                    }}
                    alt={data.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <p className="font-medium leading-relaxed text-brand-ink dark:text-white">
                {data.summary || data.description}
              </p>

              {(data.challenge || data.solution) && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {data.challenge && (
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                      <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-brand-violet dark:text-purple-300">
                        Business Challenge
                      </div>
                      <p className="text-xs leading-relaxed text-brand-slate dark:text-slate-300">
                        {data.challenge}
                      </p>
                    </div>
                  )}

                  {data.solution && (
                    <div className="rounded-2xl border border-purple-200/80 bg-purple-50/60 p-4 dark:border-purple-500/20 dark:bg-purple-500/10">
                      <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-brand-violet dark:text-purple-300">
                        Engineered Solution
                      </div>
                      <p className="text-xs leading-relaxed text-brand-slate dark:text-slate-300">
                        {data.solution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {stackList.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-brand-ink dark:bg-white/10 dark:text-slate-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {data.live_link && (
                    <a
                      href={data.live_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 px-4 py-2 font-display text-xs font-bold text-brand-violet transition-colors hover:bg-purple-50 dark:border-purple-500/30 dark:text-purple-300 dark:hover:bg-purple-500/10"
                    >
                      <span>Visit Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      closeModal();
                      triggerContact({
                        mode: "brief",
                        prefill: `Interested in building something similar to: ${data.title}`,
                      });
                    }}
                    className="tq-btn-gradient px-5 py-2.5 text-xs"
                  >
                    <span>Build Something Similar</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <p className="leading-relaxed">
                <strong className="text-brand-ink dark:text-white">
                  techquitoes
                </strong>{" "}
                operates under strict enterprise confidentiality, ISO-aligned
                engineering practices, and transparent milestone governance.
              </p>
              <ul className="list-disc space-y-2 pl-5 text-xs sm:text-sm">
                <li>
                  All client inquiries, architecture documents, and repository
                  credentials are protected under Mutual NDA.
                </li>
                <li>
                  100% of custom source code, UI assets, and cloud
                  configurations belong exclusively to the client upon payment.
                </li>
                <li>
                  We never sell or share client contact details with third-party
                  brokers.
                </li>
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
