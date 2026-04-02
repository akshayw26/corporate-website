import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./sections/Navbar";
import HeroSection from "./pages/Home/HeroSection";
import "leaflet/dist/leaflet.css";
import Footer from "./sections/Footer";

import ProgressSection from "./sections/ProgressSection";
import PatientImpact from "./sections/PatientImpact";
import Partnerships from "./sections/Partnerships";
import Perspectives from "./sections/Perspectives";
import PeopleSection from "./sections/PeopleFirst";
import PresenceSection from "./sections/PresenceSection";
import PortfolioSection from "./sections/PortfolioSection";
import VoicesFeature from "./pages/Voice-Magazine/VoicesFeature";
import ScrollToTop from "./components/ScrollToTop";
import Stories from "./pages/Pulse/Stories";
import Pulse from "./sections/Pulse";
import Contact from "./pages/Contact/Contact";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        {/* Define routes here */}
        <Route path="/" element={<HeroSection />} />
        <Route path="/pulse" element={<Pulse />} />
        <Route path="/Progress" element={<ProgressSection />} />
        <Route path="/Patient-Impact" element={<PatientImpact />} />
        <Route path="/Partnerships" element={<Partnerships />} />
        <Route path="/Perspectives" element={<Perspectives />} />
        <Route path="/People-First" element={<PeopleSection />} />
        <Route path="/Presence" element={<PresenceSection />} />
        <Route path="/Portfolio" element={<PortfolioSection />} />
        <Route path="/Voices-Magazine" element={<VoicesFeature />} />
        <Route path="/Stories" element={<Stories />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
