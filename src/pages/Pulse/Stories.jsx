import React from "react";

import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

export default function Stories() {
  const milestonesRef = useRef([]);
  const progressRef = useRef(null);
  const spineGlowRef = useRef(null);
  const timelineRef = useRef(null);

  const itemVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  useEffect(() => {
    // Intersection Observer (reveal animation)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            entry.target.classList.remove("opacity-0", "translate-y-8");
        });
      },
      { threshold: 0.2 },
    );

    milestonesRef.current.forEach((el) => el && observer.observe(el));

    // Reading Progress
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const total = document.body.scrollHeight - window.innerHeight;
      if (progressRef.current)
        progressRef.current.style.width = `${(scrolled / total) * 100}%`;

      // Spine Glow
      if (!timelineRef.current || !spineGlowRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const tlHeight = timelineRef.current.offsetHeight;
      const scrolledInside = Math.max(0, -rect.top);
      const pct = Math.min(100, (scrolledInside / tlHeight) * 120);
      spineGlowRef.current.style.height = `${pct}%`;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const milestones = [
    {
      year: "2002",
      tag: "Founding",
      title: "Prism Life Sciences is Born",
      body: "Incorporated with a singular conscience-led mission: to redefine the science of living and add life to every life it touches.",
      highlight: false,
    },
    {
      year: "2005",
      tag: "Milestone",
      title: "Your Milestone Here",
      body: "Share what Prism achieved in this chapter — product launches, partnerships, or breakthroughs.",
      blank: true,
    },
    {
      year: "2008",
      tag: "Milestone",
      title: "Your Milestone Here",
      body: "A key year in Prism's journey — add the story of this chapter.",
      blank: true,
    },
    {
      year: "2011",
      tag: "Milestone",
      title: "Your Milestone Here",
      body: "Describe this pivotal moment in Prism's evolution.",
      blank: true,
    },
    {
      year: "2014",
      tag: "Milestone",
      title: "Your Milestone Here",
      body: "Add Prism's story from this era — expansion, innovation, or impact.",
      blank: true,
    },
    {
      year: "2017",
      tag: "Milestone",
      title: "Your Milestone Here",
      body: "What defined Prism at this stage? Add the milestone.",
      blank: true,
    },
    {
      year: "2020",
      tag: "Milestone",
      title: "Your Milestone Here",
      body: "A landmark year for the world — what was Prism's response and achievement?",
      blank: true,
    },
    {
      year: "2023",
      tag: "Milestone",
      title: "Your Milestone Here",
      body: "Recent progress — what has Prism accomplished in the last few years?",
      blank: true,
    },
    {
      year: "2025",
      tag: "Today",
      title: "23 Years. 25M+ Lives Touched.",
      body: "From a single vision to 22+ countries and 500+ formulations — the Prism story is still being written. Feel The Switch.",
      highlight: true,
    },
  ];

  return (
    <div className="bg-linear-to-br from-dark via-[#1f1001]  to-dark text-white overflow-x-hidden font-sans ">
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        id="pulse-stories"
      >
        {/* Progress Bar */}

        <div
          ref={progressRef}
          className="fixed top-0 left-0 h-[3px] bg-linear-to-r from-orange to-navy z-[200] w-0 transition-all duration-100"
        />

        {/* HERO */}
        <section
          className=" flex flex-col justify-center items-center text-center border-b border-border/10
                        px-6 sm:px-10 lg:px-16 
                         
                        py-20 relative"
        >
          <div className="text-xs font-jakarta tracking-[0.2em] text-orange-500 font-bold uppercase mb-6 flex items-center gap-3">
            <span className="w-6 sm:w-8 h-px bg-orange/80"></span>
            Est. 2002
            <span className="w-6 sm:w-8 h-px bg-orange/80"></span>
          </div>

          <h1
            className="font-fraunces text-neutral-100 font-black leading-none 
                     text-[clamp(2.5rem,8vw,6rem)] 
                     tracking-[0.020em] mb-6"
          >
            Two decades of <br />
            <span className="text-orange-500 italic">adding life</span>
            <br /> to living.
          </h1>

          <p
            className="max-w-md sm:max-w-lg md:max-w-xl 
                    font-nunito text-white/60 
                    text-sm sm:text-base 
                    leading-relaxed mb-10 sm:mb-12"
          >
            From a single vision to a global force in life sciences — this is
            the story of Prism, told one milestone at a time.
          </p>

          <div className="text-xs tracking-[0.15em] text-orange/80 uppercase animate-bounce ">
            Scroll to explore ↓
          </div>
        </section>

        {/* TIMELINE */}
        <section
          ref={timelineRef}
          className="relative overflow-hidden max-w-6xl mx-auto px-6 sm:px-8 md:px-0 py-16 "
        >
          {/* Vertical Spine - LEFT on mobile, CENTER on desktop */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-navy-light to-transparent md:-translate-x-1/2 z-0" />

          {/* Glow */}
          <div
            ref={spineGlowRef}
            className="absolute left-8 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-dark to-orange-500/50 md:-translate-x-1/2 h-0 transition-all duration-100 z-0"
          />

          {milestones.map((m, i) => {
            const isLeft = i % 2 !== 0;

            return (
              <div
                key={i}
                ref={(el) => (milestonesRef.current[i] = el)}
                className=" py-10 opacity-0 translate-y-8 transition-all duration-700"
              >
                {/* MOBILE LAYOUT */}
                <div className="flex md:hidden items-start gap-6">
                  {/* Dot (Left Side) */}
                  <div className="relative z-20 -translate-[1.2px]">
                    <CenterDot highlight={m.highlight} />
                  </div>

                  {/* Card (Right Side) */}
                  <div className="flex-1">
                    <Card m={m} />
                  </div>
                </div>

                {/* DESKTOP LAYOUT (unchanged alternating) */}
                <div className="hidden px-6  md:grid md:grid-cols-[1fr_0px_1fr] xl:grid-cols-[1fr_80px_1fr]">
                  {isLeft ? (
                    <>
                      <div className="text-right pr-10">
                        <Card m={m} />
                      </div>
                      <CenterDot highlight={m.highlight} />
                      <div />
                    </>
                  ) : (
                    <>
                      <div />
                      <CenterDot highlight={m.highlight} />
                      <div className="text-left pl-10">
                        <Card m={m} />
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        {/* CTA */}
        <section
          className="text-center  overflow-hidden relative
                        py-20
                        border-t border-white/10 
                        px-6 sm:px-10 lg:px-16"
        >
          {/* Background Watermark */}
          <div
            className="
            pointer-events-none
            absolute
            -right-3
            md:-right-4
            lg:-right-5
            xl:-right-6
            -bottom-[11.5px]
            md:-bottom-[13px]
            lg:-bottom-4.5
            xl:-bottom-[24.5px]
            font-fraunces
            font-bold
            text-[5rem] md:text-[6rem] lg:text-[8rem] xl:text-[11rem] tracking-wide
            text-[#1A1A2E]
            leading-none
            select-none
          "
          >
            PRISM
          </div>
          <div className="max-w-3xl mx-auto">
            <h2
              className="font-fraunces 
                       text-3xl sm:text-4xl md:text-5xl 
                       font-black mb-6"
            >
              The next chapter <br />
              is <span className="text-orange-500 italic">yours to write.</span>
            </h2>

            <p
              className="font-jakarta text-white/50 
                      text-sm sm:text-base 
                      mb-8"
            >
              Join the Prism family and be part of a story that adds life to
              living.
            </p>

            <NavLink
              to="/People-First"
              className=" group font-jakarta inline-flex items-center gap-2 
                     bg-orange-500 hover:bg-orange-600 
                     px-8 sm:px-10 
                     py-3 sm:py-4 
                     rounded-lg font-bold 
                     text-sm sm:text-base
                     transition transform hover:-translate-y-1 hover:shadow-lg shadow-orange-500/30"
            >
              Join Our Team{" "}
              <span className=" group-hover:translate-x-1 transition-all duration-200">
                →
              </span>
            </NavLink>
          </div>
        </section>
      </motion.div>
    </div>
  );
}

function CenterDot({ highlight }) {
  return (
    <div className="flex flex-col items-center z-10">
      <div
        className={`w-5 h-5 rounded-full border-4 ${
          highlight
            ? "border-orange-500 shadow-[0_0_0_6px_rgba(255,107,43,0.15)]"
            : "border-blue-700 shadow-[0_0_0_6px_rgba(255,107,43,0.15)]"
        } bg-[#0A0F1E]`}
      />
    </div>
  );
}

function Card({ m }) {
  return (
    <div
      className={`rounded-2xl p-6 border transition-all duration-300 hover:scale-105 cursor-default
      ${
        m.highlight
          ? "border-orange-400/40 bg-orange-500/10"
          : m.blank
            ? "border-dashed border-white/10 bg-transparent"
            : "border-white/10 bg-white/5 hover:border-orange-400/30"
      }`}
    >
      <span className="text-xs font-jakarta uppercase tracking-widest text-orange-500 font-bold block mb-2">
        {m.tag}
      </span>
      <div className="text-4xl font-fraunces font-bold mb-2">{m.year}</div>
      <div className="font-bold font-jakarta mb-2">{m.title}</div>
      <p className="text-sm font-nunito text-white/60 leading-relaxed">
        {m.body}
      </p>
    </div>
  );
}
