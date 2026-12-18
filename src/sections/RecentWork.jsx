import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import api from "../api";
import RevealSection from "../components/common/RevealSection";
import SectionBadge from "../components/common/SectionBadge";
import { useSiteUI } from "../context/SiteUIContext";
import { FALLBACK_PORTFOLIO_PROJECTS } from "../data/homeSectionsData";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80";

const normalizeApiProject = (project, idx) => {
  const rawImages = Array.isArray(project.image_urls)
    ? project.image_urls.filter(Boolean)
    : [];
  const screens = rawImages.length > 0 ? rawImages : [FALLBACK_IMAGE];

  const stack = Array.isArray(project.techstack)
    ? project.techstack
    : typeof project.techstack === "string"
    ? project.techstack
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return {
    id: project.id || `api-proj-${idx}`,
    category: (project.category || "Web Development").trim(),
    featured: idx < 3,
    title: project.title || "Untitled Project",
    metric: project.metric || "Production Delivery",
    summary: project.description || "",
    stack,
    screens,
    live_link: project.live_link || "",
    isFromApi: true,
  };
};

const RecentWork = () => {
  const [apiProjects, setApiProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState("Featured");
  const [screenIndices, setScreenIndices] = useState({});

  const { openProjectModal } = useSiteUI();

  useEffect(() => {
    let mounted = true;

    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await api.get("/api/projects/public");
        const data = response.data;
        if (mounted && Array.isArray(data) && data.length > 0) {
          const sorted = [...data].sort(
            (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
          );
          setApiProjects(sorted.map(normalizeApiProject));
        } else if (mounted) {
          setApiProjects([]);
        }
      } catch (error) {
        console.error("Failed to fetch projects:", error);
        if (mounted) setApiProjects([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchProjects();
    return () => {
      mounted = false;
    };
  }, []);

  // Use live API projects when available, otherwise fallback to static showcase
  const projects = useMemo(() => {
    return apiProjects.length > 0 ? apiProjects : FALLBACK_PORTFOLIO_PROJECTS;
  }, [apiProjects]);

  const categories = useMemo(() => {
    const uniqueCats = Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    );
    return ["Featured", ...uniqueCats];
  }, [projects]);

  useEffect(() => {
    if (!categories.includes(activeCat)) {
      setActiveCat("Featured");
    }
  }, [categories, activeCat]);

  const filteredProjects = useMemo(() => {
    if (activeCat === "Featured") {
      const featuredList = projects.filter((p) => p.featured);
      return (featuredList.length > 0 ? featuredList : projects).slice(0, 3);
    }
    return projects.filter((p) => p.category === activeCat).slice(0, 3);
  }, [projects, activeCat]);

  const cycleScreen = (id, delta, total) => {
    if (total <= 1) return;
    setScreenIndices((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) + delta + total) % total,
    }));
  };

  return (
    <RevealSection
      id="portfolio"
      ariaLabelledby="portfolio-heading"
      className="relative w-full overflow-hidden border-y border-slate-200/70 bg-slate-50/70 pt-14 pb-10 dark:border-white/10 dark:bg-[var(--bg-secondary)] sm:pt-16 sm:pb-12"
    >
      <div className="mx-auto w-[94%] max-w-[1440px] space-y-8">
        {/* HEADER + CATEGORY TABS */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-2.5">
            <SectionBadge variant="pill">
              PORTFOLIO &amp; RECENT WORK
            </SectionBadge>
            <h2
              id="portfolio-heading"
              className="font-display text-3xl font-extrabold leading-tight tracking-[-0.025em] text-brand-ink dark:text-white sm:text-4xl lg:text-[40px]"
            >
              Proven Solutions Across{" "}
              <span className="text-brand-violet dark:text-[#C084FC]">
                Web, Mobile, AI &amp; Cloud
              </span>
            </h2>
            <p className="max-w-xl font-body text-xs leading-relaxed text-brand-slate dark:text-[var(--text-secondary)] sm:text-sm">
              Explore real-world systems engineered for high throughput,
              intuitive UX, and measurable operational ROI.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Portfolio Categories"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {categories.map((cat) => {
              const isActive = cat === activeCat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCat(cat)}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-[#7B5CFF] via-[#B845D9] to-[#F43F8E] font-display font-bold text-white shadow-pillGlow"
                      : "font-semibold text-brand-slate hover:text-brand-ink dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* PROJECT CARDS GRID */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="h-[390px] animate-pulse rounded-3xl border border-slate-200/90 bg-white dark:border-white/10 dark:bg-[var(--bg-card)]"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((proj) => {
              const totalScreens = proj.screens.length;
              const sIdx = (screenIndices[proj.id] || 0) % totalScreens;

              return (
                <article
                  key={proj.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-portfolio transition-all duration-300 hover:-translate-y-1 hover:shadow-portfolioHover dark:border-white/10 dark:bg-[var(--bg-card)]"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden bg-slate-900">
                      <img
                        src={proj.screens[sIdx]}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = `https://placehold.co/700x420/15224B/FFFFFF?text=${encodeURIComponent(
                            proj.title
                          )}`;
                        }}
                        alt={proj.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20" />

                      <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 text-[10.5px] font-bold text-white backdrop-blur-md">
                        {proj.category}
                      </span>

                      {totalScreens > 1 && (
                        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-1 text-[10.5px] font-bold text-white backdrop-blur-md">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              cycleScreen(proj.id, -1, totalScreens);
                            }}
                            aria-label="Previous screen"
                            className="px-1 hover:text-purple-300"
                          >
                            ‹
                          </button>
                          <span>
                            {sIdx + 1}/{totalScreens}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              cycleScreen(proj.id, 1, totalScreens);
                            }}
                            aria-label="Next screen"
                            className="px-1 hover:text-purple-300"
                          >
                            ›
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 p-6">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-violet dark:text-[#C084FC]">
                        <TrendingUp className="h-3.5 w-3.5" />
                        <span>{proj.metric}</span>
                      </div>

                      <h3 className="font-display text-lg font-extrabold leading-snug text-brand-ink dark:text-white">
                        {proj.title}
                      </h3>

                      <p className="line-clamp-3 font-body text-xs leading-relaxed text-brand-slate dark:text-[var(--text-secondary)]">
                        {proj.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-6 pb-6 pt-3 dark:border-white/10">
                    <div className="flex flex-wrap gap-1">
                      {proj.stack.slice(0, 3).map((st) => (
                        <span
                          key={st}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[10.5px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                        >
                          {st}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openProjectModal(proj)}
                      className="inline-flex shrink-0 items-center gap-1 font-display text-xs font-bold text-brand-violet transition-colors hover:text-brand-navy dark:text-[#C084FC] dark:hover:text-white"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* VIEW ALL PROJECTS LINK */}
        <div className="flex justify-center pt-2">
          <Link
            to="/case-study"
            className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-7 py-3 font-display text-xs font-bold text-brand-ink shadow-sm transition-all hover:border-brand-violet hover:text-brand-violet dark:border-white/15 dark:bg-[var(--bg-card)] dark:text-white dark:hover:border-purple-400 sm:text-sm"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </RevealSection>
  );
};

export default RecentWork;
