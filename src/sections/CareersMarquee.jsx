import React from "react";
import toast from "react-hot-toast";
import { useSiteUI } from "../context/SiteUIContext";
import {
  CAREER_RIBBON_BOTTOM,
  CAREER_RIBBON_TOP,
} from "../data/homeSectionsData";

const RibbonItems = ({
  items,
  dotColorClass,
  hoverColorClass,
  onSelectRole,
  ariaHidden = false,
}) => (
  <div
    className="flex shrink-0 items-center"
    aria-hidden={ariaHidden || undefined}
  >
    {items.map((item, idx) => (
      <React.Fragment key={`${item.text}-${idx}`}>
        {item.role ? (
          <button
            type="button"
            onClick={() => onSelectRole(item.role)}
            className={`cursor-pointer px-4 transition-colors hover:underline ${hoverColorClass}`}
          >
            {item.text}
          </button>
        ) : (
          <span className="px-4">{item.text}</span>
        )}
        <span className={`text-sm ${dotColorClass}`}>•</span>
      </React.Fragment>
    ))}
  </div>
);

const CareersMarquee = () => {
  const { triggerContact } = useSiteUI();

  const handleRoleClick = (role) => {
    toast.success(`Selected role: ${role}`);
    triggerContact({
      mode: "brief",
      prefill: `Career Application — Role: ${role}. Portfolio / GitHub / LinkedIn URL: `,
    });
  };

  return (
    <section
      id="careers-ticker"
      aria-label="Careers and Open Positions at techquitoes"
      className="tq-careers-ribbon-wrap relative w-full select-none overflow-hidden border-b border-purple-200/60 bg-[#F8F7FF] py-10 dark:border-white/10 dark:bg-[#120e21] sm:py-12"
    >
      <div className="relative flex h-24 items-center justify-center sm:h-28">
        {/* Back Ribbon */}
        <div className="absolute left-[-6%] right-[-6%] z-10 -rotate-[2.4deg] border-y border-purple-300/80 bg-gradient-to-r from-[#EDE9FE] via-[#F3E8FF] to-[#FCE7F3] py-2.5 text-[#2B1B4E] shadow-[0_8px_24px_rgba(109,40,217,0.12)] sm:py-3">
          <div className="tq-ribbon-track-right items-center font-display text-xs font-extrabold uppercase tracking-[0.14em] sm:text-[13.5px]">
            <RibbonItems
              items={CAREER_RIBBON_TOP}
              dotColorClass="text-[#DB2777]"
              hoverColorClass="hover:text-[#6D28D9]"
              onSelectRole={handleRoleClick}
            />
            <RibbonItems
              items={CAREER_RIBBON_TOP}
              dotColorClass="text-[#DB2777]"
              hoverColorClass="hover:text-[#6D28D9]"
              onSelectRole={handleRoleClick}
              ariaHidden
            />
          </div>
        </div>

        {/* Front Ribbon */}
        <div className="absolute left-[-6%] right-[-6%] z-20 rotate-[2.4deg] border-y border-purple-300/35 bg-gradient-to-r from-[#5B21B6] via-[#86198F] to-[#DB2777] py-2.5 text-white shadow-[0_12px_30px_rgba(109,40,217,0.32)] sm:py-3">
          <div className="tq-ribbon-track-left items-center font-display text-xs font-extrabold uppercase tracking-[0.14em] sm:text-[13.5px]">
            <RibbonItems
              items={CAREER_RIBBON_BOTTOM}
              dotColorClass="text-[#FDE68A]"
              hoverColorClass="hover:text-[#FDE68A]"
              onSelectRole={handleRoleClick}
            />
            <RibbonItems
              items={CAREER_RIBBON_BOTTOM}
              dotColorClass="text-[#FDE68A]"
              hoverColorClass="hover:text-[#FDE68A]"
              onSelectRole={handleRoleClick}
              ariaHidden
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersMarquee;
