import React from "react";
import { CloudCog } from "lucide-react";
import ServiceLandingTemplate from "../components/service/ServiceLandingTemplate";
import {
  CLOUD_DELIVERABLES,
  CLOUD_ECOSYSTEM_LINKS,
  CLOUD_FAQS,
  CLOUD_HERO_SLIDES,
  CLOUD_PILLARS,
  CLOUD_PROCESS_STEPS,
} from "../data/cloudGrowthData";

const CloudDigitalGrowth = () => {
  return (
    <ServiceLandingTemplate
      breadcrumbParentLabel="Digital Solutions"
      breadcrumbParentPath="/web-saas-development"
      slides={CLOUD_HERO_SLIDES}
      primaryCtaText="Request Free Infra & Growth Audit"
      secondaryCtaText="See Case Studies"
      secondaryCtaSection={{ id: "portfolio", audience: "business" }}
      cardBarIcon={CloudCog}
      whatsIncluded={{
        badge: "Infrastructure & Growth Stack",
        title: "Everything Needed to Host, Ship & Acquire Customers",
        subtitle:
          "No handoff gaps between DevOps engineers and marketing specialists — one unified ecosystem keeps your product fast, secure, and profitable.",
        items: CLOUD_PILLARS,
      }}
      servicesOverview={{
        sectionClass: "border-y border-purple-100 bg-[#FAF9FF]",
        badgeBgClass: "bg-white",
        cardClass: "bg-white",
        badge: "1 Ecosystem · Zero Gaps",
        title: "Every Digital Service Connected Under One Brand",
        paragraphs: [
          <>
            To position <strong>techquitoes</strong> as one complete ecosystem,
            our three service pillars cover the entire lifecycle:{" "}
            <strong>(1) Web, E-Commerce, CMS &amp; SaaS</strong>,{" "}
            <strong>(2) Flutter Mobile Apps &amp; APIs</strong>, and{" "}
            <strong>(3) Cloud Hosting, CI/CD &amp; Digital Marketing</strong>.
          </>,
          "Below is the full checklist of capabilities we also bundle or deliver as standalone pods — including SharePoint/M365, QA/security audits, analytics, and AI automation handoffs.",
        ],
        deliverables: CLOUD_DELIVERABLES,
      }}
      process={{
        sectionClass: "bg-white",
        badgeBgClass: "bg-purple-50",
        cardClass: "bg-slate-50",
        badge: "How We Work",
        title: "Simple, Transparent Process",
        steps: CLOUD_PROCESS_STEPS,
      }}
      faqsConfig={{
        sectionClass: "border-t border-purple-100 bg-[#FAF9FF]",
        badgeBgClass: "bg-white",
        badge: "FAQ",
        title: "Frequently Asked Questions",
        items: CLOUD_FAQS,
      }}
      relatedSolutions={{
        sectionClass: "border-t border-slate-200/70 bg-white",
        cardClass: "border-purple-100 bg-[#FAF9FF]",
        eyebrow: "Explore Full Ecosystem",
        title: "All Three Digital Solutions Pages",
        items: CLOUD_ECOSYSTEM_LINKS,
      }}
      finalCta={{
        title: "Scale Your Cloud, Pipelines & Growth Together",
        subtitle: "Free cloud cost & marketing funnel review within 24 hours.",
      }}
      footerLinks={[
        { label: "Home", to: "/" },
        { label: "1. Web & SaaS", to: "/web-saas-development" },
        { label: "2. Mobile Apps", to: "/mobile-app-development" },
        {
          label: "Book Discovery Call",
          homeSection: { id: "connect-section" },
        },
      ]}
    />
  );
};

export default CloudDigitalGrowth;
