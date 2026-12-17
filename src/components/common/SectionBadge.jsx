import React from "react";

const VARIANT_CLASSES = {
  light:
    "border-[#DDD2FF] bg-white/80 text-[#7040C8] dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-200",
  pill:
    "border-[#DDD6FE] bg-[#F5F3FF] text-brand-violet dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-200",
  dark:
    "border-white/15 bg-white/10 text-purple-200",
  amber:
    "border-transparent bg-transparent px-0 py-0 text-amber-600 dark:text-amber-400",
};

const SectionBadge = ({
  children,
  icon: Icon,
  dotColor,
  variant = "pill",
  className = "",
}) => {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] ${
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.pill
      } ${className}`}
    >
      {dotColor && (
        <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      )}
      {Icon && <Icon className="h-4 w-4 shrink-0" />}
      <span>{children}</span>
    </div>
  );
};

export default SectionBadge;
