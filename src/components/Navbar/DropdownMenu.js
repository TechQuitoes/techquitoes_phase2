import { Link, useLocation } from "react-router-dom";

const ICONS = {
  "Web & SaaS Development": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-[18px] w-[18px]"
    >
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M3 9h18"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  ),

  "Mobile App Development": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-[18px] w-[18px]"
    >
      <rect
        x="7"
        y="2"
        width="10"
        height="20"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M12 18h.01"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),

  "Cloud & Digital Growth": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-[18px] w-[18px]"
    >
      <path
        d="M7 18h10a4 4 0 0 0 .9-7.9A5 5 0 0 0 8.2 9 3.5 3.5 0 0 0 7 18z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  ),

  "Our Culture": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-[18px] w-[18px]"
    >
      <path
        d="M12 21s-7-4.35-9.5-9C0.8 8.3 2.6 5 6 5c2 0 3.4 1.1 4 2.2C10.6 6.1 12 5 14 5c3.4 0 5.2 3.3 3.5 7-2.5 4.65-9.5 9-9.5 9z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  ),

  "Our Approach": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-[18px] w-[18px]"
    >
      <path
        d="M4 19V9M10 19V5M16 19v-7M22 19H2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  ),
};

const DEFAULT_ICON = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="h-[18px] w-[18px]"
  >
    <circle
      cx="12"
      cy="12"
      r="8"
      stroke="currentColor"
      strokeWidth="1.4"
    />
  </svg>
);

const DropdownMenu = ({
  items,
  title,
  featured,
}) => {
  const { pathname } = useLocation();

  const handleHashScroll = (targetPath) => {
    if (!targetPath || !targetPath.includes("#")) return;
    const [basePath, hashId] = targetPath.split("#");
    if (hashId && pathname === (basePath || "/")) {
      document.getElementById(hashId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="
        flex w-[600px]
        overflow-hidden
        rounded-[26px]
        border theme-border
        theme-card
        shadow-[0_40px_90px_-20px_rgba(20,16,31,0.22)]
      "
    >

      {/* LEFT */}
      <div className="w-[330px] p-4">

        <p
          className="
            px-3 pb-2.5 pt-2
            text-[10px]
            font-bold
            tracking-[0.24em]
            text-violet-500/70
          "
        >
          {title}
        </p>

        <div className="space-y-1">
          {items.map((item) => (
            <Link
              to={item.path}
              key={item.label}
              onClick={() => handleHashScroll(item.path)}
              className="
                group/item
                flex items-center gap-3
                rounded-2xl
                px-3.5 py-3
                transition-colors duration-200
                hover:bg-violet-50/80
              "
            >
            
              {/* Icon */}
              <span
                className="
                  flex h-9 w-9
                  shrink-0
                  items-center justify-center
                  rounded-xl
                  theme-icon-bg
                  text-violet-600
                  transition-all duration-300
                  group-hover/item:bg-gradient-to-br
                  group-hover/item:from-violet-600
                  group-hover/item:to-indigo-500
                  group-hover/item:text-white
                  group-hover/item:shadow-[0_8px_20px_-4px_rgba(124,58,237,0.5)]
                "
              >
                {ICONS[item.label] ?? DEFAULT_ICON}
              </span>

              {/* Label */}
              <span
                className="
                  flex-1
                  text-[14px]
                  font-semibold
                  tracking-[-0.01em]
                  theme-text
                  transition-colors duration-200
                "
              >
                {item.label}
              </span>

              {/* Arrow */}
              <span
                className="
                  -translate-x-1
                  text-violet-500
                  opacity-0
                  transition-all duration-200
                  group-hover/item:translate-x-0
                  group-hover/item:opacity-100
                "
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>


      {/* RIGHT FEATURED PANEL */}
      <div
        className="
          relative
          w-[270px]
          overflow-hidden
          bg-gradient-to-b
          from-violet-50
          to-transparent
          dark:from-[#251e35]
          dark:to-[#211d2c]
          p-6
        "
      >

        {/* Glow */}
        <div
          className="
            pointer-events-none
            absolute -right-12 -top-12
            h-44 w-44
            rounded-full
            bg-violet-300/30
            blur-3xl
          "
        />

        <div
          className="
            pointer-events-none
            absolute -bottom-16 -left-10
            h-32 w-32
            rounded-full
            bg-indigo-200/40
            blur-3xl
          "
        />

        <div className="relative">

          <span
            className="
              text-[10px]
              font-bold
              tracking-[0.24em]
              text-violet-500/70
            "
          >
            FEATURED
          </span>

          <h4
            className="
              mt-2.5
              font-serif
              text-[17px]
              font-medium
              leading-snug
              theme-text
            "
          >
            {featured.title}
          </h4>

          <p
            className="
              mt-2
              text-[12.5px]
              leading-relaxed
              theme-text-secondary
            "
          >
            {featured.description}
          </p>

          <Link
            to={featured.href ?? "/"}
            onClick={() => handleHashScroll(featured.href)}
            className="
              group/cta
              mt-4
              inline-flex
              items-center
              gap-1.5
              text-[12.5px]
              font-semibold
              text-violet-600
              transition-colors duration-200
              hover:text-violet-800
            "
          >
            {featured.cta ?? "Learn more"}

            <span
              className="
                transition-transform duration-200
                group-hover/cta:translate-x-1
              "
            >
              →
            </span>
          </Link>

        </div>
      </div>
    </div>
  );
};

export default DropdownMenu;