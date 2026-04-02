import React from "react";

import VideoHero from "../../components/HeroVideo";

import Marquee from "../../components/Marquee";
import StatsRow from "../../components/StatsRow";
import ProgressSection from "../../sections/ProgressSection";
import PatientImpact from "../../sections/PatientImpact";
import Partnerships from "../../sections/Partnerships";
import Perspectives from "../../sections/Perspectives";
import PeopleFirst from "../../sections/PeopleFirst";
import PresenceSection from "../../sections/PresenceSection";
import PortfolioSection from "../../sections/PortfolioSection";
import Pulse from "../../sections/Pulse";
import VideoTextSection from "../../sections/VideoTextSection";

// --- Animation Variants ---

const HeroSection = () => {
  return (
    <div className="">
      {" "}
      {/* Main Video Hero */}
      <div className="w-full mx-auto overflow-hidden">
        <VideoHero />
        <Marquee />
        <StatsRow />
        <Pulse/>
        <ProgressSection />
        <PatientImpact />
        <Partnerships />
        <Perspectives />
        <PeopleFirst />
        <PresenceSection />
        <PortfolioSection />
      </div>
    </div>
  );
};

export default HeroSection;
