import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Mail, MapPin } from "lucide-react";
import { useSiteUI } from "../../context/SiteUIContext";

const SOLUTION_LINKS = [
  { label: "Web & eCommerce Platforms", service: "Website / eCommerce" },
  { label: "Flutter iOS & Android Apps", service: "Flutter Mobile App" },
  { label: "AI & Workflow Automation", service: "AI / Automation" },
  { label: "SharePoint Intranet & M365", service: "SharePoint / SPFx" },
];

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const { triggerContact, openLegalModal } = useSiteUI();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@techquitoes.com");
      toast.success("Copied hello@techquitoes.com to clipboard");
    } catch {
      toast.success("Email: hello@techquitoes.com");
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (email && email.includes("@")) {
      toast.success(`Subscribed ${email} to techquitoes briefings`);
      setNewsletterEmail("");
    }
  };

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="site-footer"
      className="relative z-10 w-full overflow-hidden bg-gradient-to-b from-[#6B1D7B] via-[#531769] to-[#3B1152] pb-12 pt-28 text-white sm:pt-32"
    >
      {/* Subtle Ambient Footer Glow */}
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-[280px] w-[480px] rounded-full bg-fuchsia-500/15 blur-3xl" />

      <div className="relative z-10 mx-auto w-[94%] max-w-[1440px] space-y-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_0.75fr_1.15fr] lg:gap-10">
          {/* Column 1: Brand Identity, Primary Contact & Socials */}
          <div className="space-y-4">
            <Link
              to="/"
              onClick={scrollToTop}
              aria-label="techquitoes Home"
              className="inline-flex items-center gap-2.5"
            >
              <svg
                viewBox="0 0 40 48"
                className="h-8 w-auto shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M27 5.5C14.5 4.5 7.5 13 7.5 23.5C7.5 33.5 14 39 20.5 42C23.2 43.5 23.8 46.5 24.5 47.5C25.5 41 28.5 34.5 30.5 26.5C31.6 21.5 30.5 17 28 17C26.2 17 25.2 19.5 25.2 24C25.2 28.5 23.4 30.5 20.8 30.5C15.4 30.5 12.8 25 12.8 17.5C12.8 9.5 17.2 10 27 10C29.3 10 30.3 9 30.3 7.5C30.3 6.2 29 5.6 27 5.5Z"
                  fill="#FFFFFF"
                />
              </svg>
              <span className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white">
                techquitoes
              </span>
            </Link>

            <p className="max-w-sm font-body text-xs leading-relaxed text-purple-100/85 sm:text-[13.5px]">
              Enterprise software engineering, cross-platform Flutter apps, AI
              automation, and Microsoft 365 SharePoint solutions engineered for
              measurable growth.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => triggerContact({ mode: "call" })}
                className="rounded-full bg-white px-5 py-2.5 font-display text-xs font-bold text-brand-plumDeep shadow-md transition-all hover:bg-purple-100"
              >
                Contact us
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-2 text-xs font-semibold text-purple-100 transition-all hover:bg-white/[0.15] hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-brand-coral" />
                <span>hello@techquitoes.com</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-200/70">
                Follow us
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="techquitoes on LinkedIn"
                  title="LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:border-[#0A66C2] hover:bg-[#0A66C2]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="techquitoes on Instagram"
                  title="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:border-pink-400/60 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2A5.8 5.8 0 0 1 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2M7.6 4A3.6 3.6 0 0 0 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6M17.25 5.5A1.25 1.25 0 0 1 18.5 6.75A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75A1.25 1.25 0 0 1 17.25 5.5M12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7M12 9A3 3 0 0 0 9 12A3 3 0 0 0 12 15A3 3 0 0 0 15 12A3 3 0 0 0 12 9Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Solutions */}
          <div className="space-y-3.5">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-purple-200">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-xs text-purple-100/85 sm:text-[13px]">
              {SOLUTION_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() =>
                      triggerContact({
                        mode: "brief",
                        prefill: `Interested in: ${item.service}`,
                      })
                    }
                    className="text-left transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company & Work */}
          <div className="space-y-3.5">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-purple-200">
              Company &amp; Work
            </h3>
            <ul className="space-y-2.5 text-xs text-purple-100/85 sm:text-[13px]">
              <li>
                <Link
                  to="/why-choose-us"
                  className="transition-colors hover:text-white"
                >
                  Why techquitoes
                </Link>
              </li>
              <li>
                <Link
                  to="/case-study"
                  className="transition-colors hover:text-white"
                >
                  Portfolio &amp; Case Studies
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    triggerContact({
                      mode: "brief",
                      prefill: "Interested in: Dedicated Engineering Pods",
                    })
                  }
                  className="text-left transition-colors hover:text-white"
                >
                  Dedicated Engineering Pods
                </button>
              </li>
              <li>
                <a
                  href="/#faq"
                  className="transition-colors hover:text-white"
                >
                  FAQs &amp; NDA Governance
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Quarterly Briefings Newsletter Card */}
          <div className="space-y-3.5 rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm sm:p-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-purple-200">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-coral" />
                <span>Executive Dispatch</span>
              </div>
              <h3 className="font-display text-base font-bold text-white">
                Quarterly Briefings
              </h3>
              <p className="font-body text-xs leading-relaxed text-purple-100/80">
                Architecture notes, AI updates &amp; product insights delivered
                once a quarter.
              </p>
            </div>

            <form
              onSubmit={handleNewsletterSubmit}
              className="flex items-center gap-2 pt-0.5"
            >
              <label htmlFor="footerNewsletterEmail" className="sr-only">
                Work email address
              </label>
              <input
                type="email"
                id="footerNewsletterEmail"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@company.com"
                required
                className="w-full min-w-0 rounded-full border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder-purple-200/60 focus:border-white focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-white px-4 py-2.5 font-display text-xs font-bold text-brand-plumDeep shadow-sm transition-colors hover:bg-purple-100"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-purple-200/85 sm:flex-row lg:pr-44">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
            <span>© 2026 techquitoes. All rights reserved.</span>
            <span className="opacity-40">·</span>
            <span className="inline-flex items-center gap-1 text-purple-100/90">
              <MapPin className="h-3 w-3 text-brand-coral" /> Indore, India
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openLegalModal("Privacy Policy")}
              className="transition-colors hover:text-white"
            >
              Privacy
            </button>
            <span className="opacity-40">|</span>
            <button
              type="button"
              onClick={() => openLegalModal("Mutual NDA & IP Security Policy")}
              className="transition-colors hover:text-white"
            >
              NDA &amp; Security
            </button>
            <span className="opacity-40">|</span>
            <button
              type="button"
              onClick={() => openLegalModal("Terms of Engagement")}
              className="transition-colors hover:text-white"
            >
              Terms
            </button>
            <a
              href="#top"
              onClick={scrollToTop}
              className="ml-1 inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/15 px-3.5 py-1.5 font-semibold text-white transition-colors hover:bg-white/25"
            >
              <span>Top ↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
