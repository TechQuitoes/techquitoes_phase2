import React from "react";
import ServiceLandingTemplate from "../components/service/ServiceLandingTemplate";
import {
  MOBILE_DELIVERABLES,
  MOBILE_FAQS,
  MOBILE_HERO_SLIDES,
  MOBILE_INTEGRATIONS,
  MOBILE_PROCESS_STEPS,
  MOBILE_REGIONAL_CHIPS,
  MOBILE_RELATED_SOLUTIONS,
  MOBILE_SUPPORT_COMMITMENTS,
  MOBILE_TECH_STACK,
  MOBILE_USE_CASES,
} from "../data/mobileAppData";

const MobileAppDevelopment = () => {
  return (
    <ServiceLandingTemplate
      breadcrumbParentLabel="Digital Solutions"
      breadcrumbParentPath="/web-saas-development"
      slides={MOBILE_HERO_SLIDES}
      primaryCtaText="Get Free App Quote"
      secondaryCtaText="See Mobile Case Studies"
      secondaryCtaSection={{ id: "portfolio", audience: "business" }}
      cardBarVariant="mobile"
      whatsIncluded={{
        badge: "Deep Integrations Included",
        title: "Every Flutter App Comes Connected to What Matters",
        subtitle:
          "Beyond sleek screens — we wire your mobile app into APIs, payments, live stores, maps, offline shops, and AI models from day one.",
        items: MOBILE_INTEGRATIONS,
      }}
      whoItsFor={{
        badge: "Who It's For",
        title: "Built for Online Stores, Field Teams & Offline Shops",
        subtitle:
          "One unified mobile architecture tailored to both consumer storefronts and internal operations — running smoothly on Android phones, iPhones, and tablets.",
        techStack: MOBILE_TECH_STACK,
        items: MOBILE_USE_CASES,
      }}
      localGlobal={{
        badge: "Local & Global Delivery",
        title: "Engineered in Indore — Published & Scaling Worldwide",
        subtitle:
          "From local retail chains across India to funded startups in the US, UK, Europe, and GCC — you get a single accountable Flutter pod handling UI/UX, REST APIs, app store compliance, and live production support.",
        regions: MOBILE_REGIONAL_CHIPS,
        commitments: MOBILE_SUPPORT_COMMITMENTS,
      }}
      servicesOverview={{
        badge: "Our Mobile Services",
        title: "One Complete Flutter Ecosystem for Mobile Growth",
        paragraphs: [
          <>
            Instead of hiring separate Android, iOS, backend API, and AI teams,{" "}
            <strong>techquitoes</strong> delivers the full mobile stack
            together. Your app shares one cohesive Flutter codebase across both
            stores while connecting cleanly to your existing website, ERP, or
            cloud database.
          </>,
          "Whether you run an online delivery marketplace, an offline retail shop needing tablet billing with automatic cloud sync, or a field-service workforce relying on live GPS maps, we architect every workflow for real-world speed and reliability.",
        ],
        deliverables: MOBILE_DELIVERABLES,
      }}
      process={{
        badge: "How We Work",
        title: "Simple, Transparent Process",
        subtitle: "Weekly mobile builds you can tap and test on your own device.",
        steps: MOBILE_PROCESS_STEPS,
      }}
      faqsConfig={{
        badge: "FAQ",
        title: "Frequently Asked Questions",
        subtitle:
          "Clear answers on Flutter, REST APIs, payment gateways, live GPS tracking, offline shops, and AI integration.",
        items: MOBILE_FAQS,
      }}
      relatedSolutions={{
        eyebrow: "Explore More",
        title: "Related Digital Solutions",
        items: MOBILE_RELATED_SOLUTIONS,
      }}
      finalCta={{
        title: "Launch Your Android & iOS App With One Team",
        subtitle:
          "Free architecture review, API planning, and transparent quote within 24 hours.",
      }}
      footerLinks={[
        { label: "Home", to: "/" },
        { label: "Web & SaaS", to: "/web-saas-development" },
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

export default MobileAppDevelopment;
