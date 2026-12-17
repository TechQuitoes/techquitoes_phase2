import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DropdownMenu from "./DropdownMenu";
import ThemeToggle from "./ThemeToggle";
import AuthButton from "./AuthButton";

const DesktopMenu = ({ isDarkHero = false, isSolidHeader = false }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navLinkClass = isDarkHero
    ? "group relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:text-purple-300 xl:text-[13px]"
    : isSolidHeader
    ? "group relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[12px] font-semibold text-brand-slate transition-colors hover:text-brand-violet dark:text-slate-200 dark:hover:text-purple-300 xl:text-[13px]"
    : "group relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[12px] font-semibold text-brand-slate transition-colors hover:text-brand-violet xl:text-[13px]";

  const dropdownArrowClass = `ml-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[9px] transition-all duration-300 group-hover:rotate-180 ${
    isDarkHero
      ? "bg-white/10 text-purple-200 group-hover:bg-purple-500 group-hover:text-white"
      : isSolidHeader
      ? "bg-purple-100 text-brand-violet group-hover:bg-brand-violet group-hover:text-white dark:bg-white/10 dark:text-purple-200"
      : "bg-purple-100 text-brand-violet group-hover:bg-brand-violet group-hover:text-white"
  }`;

  const handleSectionNav = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate("/");
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <div className="flex flex-1 items-center justify-between gap-3">
      {/* CENTER NAVIGATION LINKS */}
      <nav
        id="navLinksList"
        aria-label="Primary Navigation"
        className="mx-auto flex items-center gap-3 xl:gap-6"
      >
        {/* WHY US */}
        <a
          href="/#why-techquitoes"
          onClick={(e) => handleSectionNav(e, "why-techquitoes")}
          className={navLinkClass}
        >
          <span>Why Us</span>
        </a>

        {/* SOLUTIONS (Existing Hover Dropdown Preserved) */}
        <div className="group relative">
          <a
            href="/#core-services"
            onClick={(e) => handleSectionNav(e, "core-services")}
            className={navLinkClass}
          >
            <span>Solutions</span>
            <span className={dropdownArrowClass}>↓</span>
          </a>

          <div
            className="
              invisible absolute -left-32 top-full z-50
              translate-y-1 origin-top pt-3.5 opacity-0
              transition-all duration-300
              group-hover:visible group-hover:translate-y-0 group-hover:opacity-100
            "
          >
            <DropdownMenu
              title="SOLUTIONS"
              items={[
                {
                  label: "Our Services",
                  path: "/service",
                },
                {
                  label: "AI-powered Innovation",
                  path: "/service",
                },
              ]}
              featured={{
                title: "See AI-powered Innovation in action",
                description:
                  "How TechQuitoes turns raw data into decisions your team can act on same-day.",
                cta: "View case studies",
                href: "/",
              }}
            />
          </div>
        </div>

        {/* OUR DNA (Existing Hover Dropdown Preserved) */}
        <div className="group relative">
          <a
            href="/#our-dna"
            onClick={(e) => handleSectionNav(e, "our-dna")}
            className={navLinkClass}
          >
            <span>Our DNA</span>
            <span className={dropdownArrowClass}>↓</span>
          </a>

          <div
            className="
              invisible absolute -left-32 top-full z-50
              translate-y-1 origin-top pt-3.5 opacity-0
              transition-all duration-300
              group-hover:visible group-hover:translate-y-0 group-hover:opacity-100
            "
          >
            <DropdownMenu
              title="OUR DNA"
              items={[
                {
                  label: "CEO Message",
                  path: "/ceo",
                },
                {
                  label: "Our Culture",
                  path: "/why-choose-us",
                },
                {
                  label: "Our Approach",
                  path: "/our-approach",
                },
              ]}
              featured={{
                title: "The team behind the models",
                description:
                  "Meet the people setting the standard for how TechQuitoes builds and ships.",
                cta: "Meet the team",
                href: "/",
              }}
            />
          </div>
        </div>

        {/* PORTFOLIO & WORK */}
        <a
          href="/#portfolio"
          onClick={(e) => handleSectionNav(e, "portfolio")}
          className={navLinkClass}
        >
          <span>Portfolio &amp; Work</span>
        </a>

        {/* PROCESS */}
        <Link to="/our-approach" className={navLinkClass}>
          <span>Process</span>
        </Link>

        {/* FAQS */}
        <a
          href="/#faq"
          onClick={(e) => handleSectionNav(e, "faq")}
          className={navLinkClass}
        >
          <span>FAQs</span>
        </a>
      </nav>

      {/* RIGHT ACTIONS: Theme Toggle + Login/Admin Icon + Partner With Us */}
      <div className="flex shrink-0 items-center gap-2.5">
        <ThemeToggle isDarkHero={isDarkHero} isSolidHeader={isSolidHeader} />
        <AuthButton isDarkHero={isDarkHero} isSolidHeader={isSolidHeader} />

        <Link
          to="/partnership"
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#7B5CFF] via-[#B845D9] to-[#F43F8E] px-4 py-2 font-display text-xs font-bold text-white shadow-pillGlow transition-all hover:brightness-110 active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-[13px]"
        >
          <span>Partner With Us</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default DesktopMenu;
