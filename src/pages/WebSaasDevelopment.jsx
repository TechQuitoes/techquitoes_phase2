import React from "react";
import ServiceLandingTemplate from "../components/service/ServiceLandingTemplate";
import {
  DELIVERABLES_CHECKLIST,
  HERO_SLIDES,
  INDUSTRY_ITEMS,
  PROCESS_STEPS,
  REGIONAL_CHIPS,
  RELATED_SOLUTIONS,
  SUPPORT_COMMITMENTS,
  TECH_STACK_CHIPS,
  WEB_SAAS_FAQS,
  WHATS_INCLUDED_ITEMS,
} from "../data/webSaasData";

const WebSaasDevelopment = () => {
  return (
    <ServiceLandingTemplate
      breadcrumbParentLabel="Digital Solutions"
      slides={HERO_SLIDES}
      primaryCtaText="Get a Free Quote"
      secondaryCtaText="See Our Work"
      secondaryCtaSection={{ id: "portfolio", audience: "business" }}
      cardBarVariant="browser"
      whatsIncluded={{
        badge: "What's Included",
        title: "Every Website, Store, CMS & SaaS Build Comes With",
        subtitle:
          "No hidden extras — the essentials for speed, Google visibility, content control, online payments, and multi-tenant scale are built in.",
        items: WHATS_INCLUDED_ITEMS,
      }}
      whoItsFor={{
        badge: "Who It's For",
        title: "Websites & Platforms for Every Kind of Business",
        subtitle:
          "From a crisp one-page business site to a full e-commerce store, SaaS portal, or enterprise intranet — we choose the right modern stack for your goals.",
        techStack: TECH_STACK_CHIPS,
        items: INDUSTRY_ITEMS,
      }}
      localGlobal={{
        badge: "Local & Global Delivery",
        title:
          "Based in Indore — Serving Businesses Across India & 140+ Countries",
        subtitle:
          "Whether you are a local business in Madhya Pradesh looking for on-site meetings, or a global startup/enterprise collaborating remotely across time zones, you get direct access to our engineering pod with clear English & Hindi communication.",
        regions: REGIONAL_CHIPS,
        commitments: SUPPORT_COMMITMENTS,
      }}
      servicesOverview={{
        badge: "Our Services",
        title: "One Unified Package for Web, Store, CMS & SaaS",
        paragraphs: [
          <>
            <strong>techquitoes</strong> combines website design, e-commerce
            engineering, CMS control, and SaaS architecture so you get one
            accountable team instead of juggling separate freelancers,
            designers, and hosting vendors.
          </>,
          "Whether you need a marketing site with a fast CMS to publish content daily, a D2C storefront with instant UPI/Stripe checkout, or a subscription-based SaaS platform with customer dashboards, we build it on a single scalable foundation.",
          "You receive clean source code, an intuitive admin panel to manage everything yourself, and dedicated post-launch support via WhatsApp, email, and scheduled sprint check-ins.",
        ],
        deliverables: DELIVERABLES_CHECKLIST,
      }}
      process={{
        badge: "How We Work",
        title: "Simple, Transparent Process",
        subtitle:
          "Fast turnaround and milestone-based delivery passed directly to you.",
        steps: PROCESS_STEPS,
      }}
      faqsConfig={{
        badge: "FAQ",
        title: "Frequently Asked Questions",
        subtitle:
          "Everything you need to know about timelines, pricing, SEO, domain/hosting, and post-launch support.",
        items: WEB_SAAS_FAQS,
      }}
      relatedSolutions={{
        eyebrow: "Explore More",
        title: "Related Digital Solutions",
        items: RELATED_SOLUTIONS,
      }}
      finalCta={{
        title: "Get Your Business Online & Growing",
        subtitle:
          "Free consultation, scope review, and transparent quote within 24 hours.",
      }}
      footerLinks={[
        { label: "Home", to: "/" },
        {
          label: "Portfolio",
          homeSection: { id: "portfolio", audience: "business" },
        },
        {
          label: "Book Discovery Call",
          homeSection: { id: "connect-section" },
        },
      ]}
    />
  );
};

export default WebSaasDevelopment;
