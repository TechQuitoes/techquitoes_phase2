import React from "react";
import Hero from "../sections/Hero";
import AboutSection from "../sections/AboutSection";
import TeamCultureSection from "../sections/TeamCultureSection";
import CareersMarquee from "../sections/CareersMarquee";
import ServicesTabs from "../sections/ServicesTabs";
import OurDnaSection from "../sections/OurDnaSection";
import RecentWork from "../sections/RecentWork";
import FiveStepProcess from "../sections/FiveStepProcess";
import GlobalReachSection from "../sections/GlobalReachSection";
import FAQ from "../sections/FAQ";
import ContactSection from "../sections/ContactSection";
import AiWhatWeBuild from "../sections/ai/AiWhatWeBuild";
import AiFindSolution from "../sections/ai/AiFindSolution";
import AiReadyPlatforms from "../sections/ai/AiReadyPlatforms";
import AiSprintEstimator from "../sections/ai/AiSprintEstimator";
import AiWhyAndProcess from "../sections/ai/AiWhyAndProcess";
// import AiClientStories from "../sections/ai/AiClientStories";
import { useAudience } from "../context/AudienceContext";

const Body = () => {
  const { audience } = useAudience();
  const isAiSolution = audience === "startup";

  return (
    <div className="w-full">
      <Hero />

      {isAiSolution ? (
        <>
          <AiWhatWeBuild />
          <AiFindSolution />
          <AiReadyPlatforms />
          <AiSprintEstimator />
          <AiWhyAndProcess />
          {/* <AiClientStories /> */}
        </>
      ) : (
        <>
          <AboutSection />
          <TeamCultureSection />
          <CareersMarquee />
          <ServicesTabs />
          <OurDnaSection />
          <RecentWork />
          <FiveStepProcess />
          <GlobalReachSection />
        </>
      )}

      <FAQ />
      <ContactSection />
    </div>
  );
};

export default Body;
