import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AuthButton from "./AuthButton";
import { useAudience } from "../../context/AudienceContext";
import { SERVICES_ITEMS } from "../../data/navData";

const DNA_ITEMS = [
  {
    label: "Our DNA Overview",
    path: "/our-dna",
  },
  {
    label: "CEO Message",
    path: "/our-dna#leadership",
  },
  {
    label: "Our Culture",
    path: "/our-dna#culture",
  },
  {
    label: "Our Approach",
    path: "/our-dna#governance",
  },
];

const AccordionSection = ({
  title,
  items,
  isOpen,
  onToggle,
  onLinkClick,
}) => (
  <div className="border-b theme-border">
    <button
      type="button"
      onClick={onToggle}
      className="group flex w-full items-center justify-between py-3.5 text-left theme-text"
      aria-expanded={isOpen}
    >
      <span className="font-display text-[13.5px] font-semibold transition-colors duration-200 group-hover:text-brand-violet">
        {title}
      </span>

      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full theme-icon-bg text-[10px] text-violet-600 transition-all duration-300 ${
          isOpen
            ? "rotate-180 bg-gradient-to-br from-violet-600 to-indigo-500 text-white"
            : ""
        }`}
      >
        ↓
      </span>
    </button>

    <div
      className={`grid overflow-hidden transition-all duration-300 ${
        isOpen ? "grid-rows-[1fr] pb-3" : "grid-rows-[0fr]"
      }`}
    >
      <div className="overflow-hidden">
        <div className="flex flex-col gap-1 pl-2">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              onClick={() => {
                onLinkClick();
                if (!item.path.includes("#")) return;
                const [basePath, hashId] = item.path.split("#");
                if (hashId && window.location.pathname === (basePath || "/")) {
                  setTimeout(() => {
                    document
                      .getElementById(hashId)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }, 60);
                }
              }}
              className="group flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium theme-text-secondary transition-all duration-200 hover:bg-violet-50/80 hover:text-brand-violet dark:hover:bg-violet-500/10"
            >
              <span>{item.label}</span>
              <span className="translate-x-[-4px] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const MobileMenu = ({ open, setOpen }) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [dnaOpen, setDnaOpen] = useState(false);
  const { audience, setAudience } = useAudience();
  const location = useLocation();
  const navigate = useNavigate();

  const close = () => {
    setOpen(false);
    setServicesOpen(false);
    setDnaOpen(false);
  };

  const handleSectionNav = (e, sectionId) => {
    e.preventDefault();
    close();
    if (location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate("/");
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  const rowLinkClass =
    "group flex items-center justify-between border-b theme-border py-3.5 font-display text-[13.5px] font-semibold theme-text transition-colors duration-200 hover:text-brand-violet";

  return (
    <>
      {/* BACKDROP */}
      <div
        onClick={close}
        className={`fixed inset-0 top-16 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300 sm:top-[72px] lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* MOBILE PANEL */}
      <div
        className={`fixed right-0 top-16 z-50 h-[calc(100vh-4rem)] w-[85%] max-w-[380px] theme-bg shadow-[-20px_0_60px_-15px_rgba(20,16,31,0.25)] transition-transform duration-300 ease-out sm:top-[72px] sm:h-[calc(100vh-4.5rem)] lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 py-5">
          {/* AUDIENCE SWITCHER ON MOBILE */}
          <div className="mb-4 flex items-center rounded-full border theme-border theme-bg-secondary p-1">
            <button
              type="button"
              onClick={() => setAudience("business")}
              className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                audience === "business"
                  ? "bg-gradient-to-r from-[#7B5CFF] via-[#B845D9] to-[#F43F8E] text-white shadow-sm"
                  : "theme-text-secondary"
              }`}
            >
              Digital Solutions
            </button>
            <button
              type="button"
              onClick={() => setAudience("startup")}
              className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                audience === "startup"
                  ? "bg-gradient-to-r from-[#7B5CFF] via-[#B845D9] to-[#F43F8E] text-white shadow-sm"
                  : "theme-text-secondary"
              }`}
            >
              AI Solution
            </button>
          </div>

          {/* WHY US */}
          <a
            href="/#why-techquitoes"
            onClick={(e) => handleSectionNav(e, "why-techquitoes")}
            className={rowLinkClass}
          >
            <span>Why Us</span>
            <span className="translate-x-[-4px] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
              →
            </span>
          </a>

          {/* SERVICES */}
          <AccordionSection
            title="Services"
            items={SERVICES_ITEMS}
            isOpen={servicesOpen}
            onToggle={() => setServicesOpen((prev) => !prev)}
            onLinkClick={close}
          />

          {/* OUR DNA */}
          <AccordionSection
            title="Our DNA"
            items={DNA_ITEMS}
            isOpen={dnaOpen}
            onToggle={() => setDnaOpen((prev) => !prev)}
            onLinkClick={close}
          />

          {/* PORTFOLIO & WORK */}
          <a
            href="/#portfolio"
            onClick={(e) => handleSectionNav(e, "portfolio")}
            className={rowLinkClass}
          >
            <span>Portfolio &amp; Work</span>
            <span className="translate-x-[-4px] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
              →
            </span>
          </a>

          {/* CAREERS */}
          <Link to="/careers" onClick={close} className={rowLinkClass}>
            <span>Careers</span>
            <span className="translate-x-[-4px] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
              →
            </span>
          </Link>

          {/* FAQS */}
          <a
            href="/#faq"
            onClick={(e) => handleSectionNav(e, "faq")}
            className={rowLinkClass}
          >
            <span>FAQs</span>
            <span className="translate-x-[-4px] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
              →
            </span>
          </a>

          {/* AUTH SECTION */}
          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider theme-text-secondary">
              Account
            </span>
            <AuthButton isSolidHeader onNavigate={close} />
          </div>

          {/* PARTNER WITH US */}
          <Link
            to="/partnership"
            onClick={close}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7B5CFF] via-[#B845D9] to-[#F43F8E] px-6 py-3 font-display text-sm font-bold text-white shadow-pillGlow transition-all hover:brightness-110"
          >
            <span>Partner With Us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
