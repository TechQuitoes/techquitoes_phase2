import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import NavbarLogo from "./NavbarLogo";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";
import AuthButton from "./AuthButton";
import { useAudience } from "../../context/AudienceContext";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pulseActive, setPulseActive] = useState(false);

  const location = useLocation();
  const { audience, setAudience } = useAudience();

  const businessBtnRef = useRef(null);
  const startupBtnRef = useRef(null);
  const thumbRef = useRef(null);

  const isHome = location.pathname === "/";
  const isPartnership = location.pathname === "/partnership";
  const isOurDna = location.pathname === "/our-dna";
  const isCareers = location.pathname === "/careers";
  const isServicePage =
    location.pathname === "/web-saas-development" ||
    location.pathname === "/mobile-app-development" ||
    location.pathname === "/cloud-digital-growth";
  const isSolidHeader = scrolled;
  const isDarkHero =
    ((isHome && audience === "startup") ||
      isPartnership ||
      isOurDna ||
      isCareers) &&
    !scrolled;
  const allowDarkTheme = isSolidHeader || (!isHome && !isServicePage);

  // Scroll listener for navbar backdrop & top scroll progress line
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
          : 0;
      setScrollProgress(pct);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // Position sliding thumb in Audience Switcher
  useLayoutEffect(() => {
    const syncThumb = () => {
      const thumb = thumbRef.current;
      const activeBtn =
        audience === "business"
          ? businessBtnRef.current
          : startupBtnRef.current;
      if (!thumb || !activeBtn) return;

      thumb.style.width = `${activeBtn.offsetWidth}px`;
      thumb.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
    };

    syncThumb();
    window.addEventListener("resize", syncThumb);
    return () => window.removeEventListener("resize", syncThumb);
  }, [audience, isDarkHero, location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleAudienceClick = (nextAudience) => {
    setAudience(nextAudience);
    setPulseActive(false);
    requestAnimationFrame(() => setPulseActive(true));
  };

  const headerClass = isSolidHeader
    ? "fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl transition-all duration-300 dark:border-white/10 dark:bg-[#09090b]/95"
    : "fixed inset-x-0 top-0 z-50 border-b border-transparent bg-transparent transition-all duration-300";

  const inactiveAudienceClass = isDarkHero
    ? "font-semibold text-slate-300 hover:text-white"
    : allowDarkTheme
    ? "font-semibold text-brand-slate hover:text-brand-ink dark:text-slate-300 dark:hover:text-white"
    : "font-semibold text-brand-slate hover:text-brand-ink";

  return (
    <>
      {/* Top AI Scroll Progress Telemetry Line */}
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] bg-transparent">
        <div
          id="scrollProgressBar"
          className="h-full bg-gradient-to-r from-[#7B5CFF] via-[#B845D9] to-[#F43F8E] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header id="topNavbar" className={headerClass}>
        <div className="mx-auto flex h-16 w-[94%] max-w-[1440px] items-center justify-between gap-3 sm:h-[72px]">
          {/* LEFT: Logo + Audience Switcher */}
          <div className="flex shrink-0 items-center gap-2.5 xl:gap-5">
            <NavbarLogo isDarkHero={isDarkHero} allowDarkTheme={allowDarkTheme} />

            {/* Digital Solutions vs AI Solution Audience Pill Toggle */}
            <div
              id="navAudienceGroup"
              role="group"
              aria-label="Audience Switcher"
              className={`${
                pulseActive ? "ai-pulse-once" : ""
              } relative hidden items-center rounded-full border p-1 backdrop-blur-md transition-colors md:inline-flex ${
                isDarkHero
                  ? "border-white/15 bg-white/[0.08]"
                  : allowDarkTheme
                  ? "border-purple-200/90 bg-white/90 shadow-sm dark:border-white/15 dark:bg-white/[0.08]"
                  : "border-purple-200/90 bg-white/90 shadow-sm"
              }`}
            >
              <span
                ref={thumbRef}
                id="audienceSlidingThumb"
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-1 left-1 top-1 rounded-full border transition-all duration-300 ease-out ${
                  isDarkHero
                    ? "border-white/80 bg-gradient-to-r from-[#E9DFFF] via-[#EADFFF] to-[#F5E4F5] shadow-[0_2px_12px_rgba(109,40,217,0.12)]"
                    : "border-white/70 bg-gradient-to-r from-[#7B5CFF] via-[#B845D9] to-[#F43F8E] shadow-[0_4px_16px_rgba(184,69,217,0.30)]"
                }`}
              />

              <button
                ref={businessBtnRef}
                type="button"
                onClick={() => handleAudienceClick("business")}
                className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] transition-colors duration-300 xl:px-3 xl:text-[11px] ${
                  audience === "business"
                    ? isDarkHero
                      ? "font-bold text-[#54258F]"
                      : "font-bold text-white"
                    : inactiveAudienceClass
                }`}
              >
                Digital Solutions
              </button>

              <button
                ref={startupBtnRef}
                type="button"
                onClick={() => handleAudienceClick("startup")}
                className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] transition-colors duration-300 xl:px-3 xl:text-[11px] ${
                  audience === "startup"
                    ? isDarkHero
                      ? "font-bold text-[#54258F]"
                      : "font-bold text-white"
                    : inactiveAudienceClass
                }`}
              >
                AI Solution
              </button>
            </div>
          </div>

          {/* DESKTOP NAVIGATION + RIGHT ACTIONS */}
          <div className="hidden flex-1 items-center lg:flex">
            <DesktopMenu isDarkHero={isDarkHero} allowDarkTheme={allowDarkTheme} />
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle isDarkHero={isDarkHero} allowDarkTheme={allowDarkTheme} />
            <AuthButton isDarkHero={isDarkHero} allowDarkTheme={allowDarkTheme} />

            <button
              type="button"
              id="mobileMenuBtn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={
                isDarkHero
                  ? "flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white transition-colors"
                  : allowDarkTheme
                  ? "flex h-9 w-9 items-center justify-center rounded-full border border-purple-200/80 bg-white/90 text-brand-ink transition-colors dark:border-white/15 dark:bg-white/[0.08] dark:text-white"
                  : "flex h-9 w-9 items-center justify-center rounded-full border border-purple-200/80 bg-white/90 text-brand-ink transition-colors"
              }
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        <MobileMenu open={mobileOpen} setOpen={setMobileOpen} />
      </header>
    </>
  );
};

export default Navbar;
