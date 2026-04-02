import React from "react";
import { motion } from "framer-motion";

export default function PatientImpact() {
  const categories = [
    {
      icon: "🧴",
      title: "Dermatology",
      highlight:
        "Skin Barrier Science · Anti-fungals · Advanced Moisturisation",
      desc: `Flagship brands like LURAY, ZOTERB, and NOLASMA are redefining topical therapy by restoring skin integrity, controlling fungal infections, and delivering long-lasting hydration with clinically aligned actives.`,
    },
    {
      icon: "🦴",
      title: "Orthopedics",
      highlight: "Bone Health · Pain Management · Joint Support",
      desc: `Through evidence-based solutions such as Calciosan, we support skeletal strength, faster recovery, and improved mobility — enabling patients to move better and live stronger at every stage of life.`,
    },
    {
      icon: "🧠",
      title: "Neurology",
      highlight: "Nervous System Support · Chronic Care",
      desc: `Combining targeted nutrients with scientifically balanced formulations to support nerve health, cognitive resilience, and improved quality of life in chronic neurological and neuro-metabolic care settings.`,
    },
    {
      icon: "🫀",
      title: "Cardiology",
      highlight: "Heart Health · Metabolic Wellness",
      desc: `Our Telmi range supports modern cardiovascular care with precision — focused on blood pressure management and metabolic balance, reflecting our commitment to physician-trusted therapies for long-term cardiac health.`,
    },
    {
      icon: "💊",
      title: "Chronic Disease",
      highlight: "Long-Term Management Solutions",
      desc: `Engineered for sustained efficacy, convenient dosing, and dependable outcomes — supporting physicians and patients in managing lifestyle-driven and long-duration diseases with consistency and confidence.`,
    },
    {
      icon: "🌿",
      title: "Nutraceuticals",
      highlight: "Vitamins · Supplements · Everyday Wellness",
      desc: `Proenervit CDZ and the Spark Daily wellness pill bridge nutritional gaps and support daily vitality — built on high-quality micronutrients and optimised bioavailability for preventive health and modern lifestyles.`,
    },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      id="patient"
      className="bg-bg-light px-6 sm:px-10 lg:px-20 py-12 sm:py-16 lg:py-20 "
    >
      {/* Label */}
      <div className="flex items-center gap-2 mb-4">
        <span className="w-6 h-[3px] bg-prism-orange rounded"></span>
        <span className="text-xs md:text-sm font-jakarta font-bold tracking-[0.12em] uppercase text-prism-purple">
          Patient Impact
        </span>
      </div>

      {/* Title */}
      <h2 className=" font-inter text-3xl md:text-[clamp(1.8rem,2.5vw,2.5rem)] font-bold max-w-3xl mb-5 text-text-dark">
        Where Our Impact Runs Deepest.
      </h2>

      {/* Description */}
      <p className="font-roboto text-[1rem] sm:text-[1.05rem] text-text-dark/90 max-w-2xl leading-[1.8]">
        From dermatology to chronic disease management, our formulations are
        transforming everyday health outcomes. At Prism Life Sciences,
        innovation is measured not just in molecules developed, but in lives
        meaningfully improved. These are the therapeutic categories where our
        impact runs deepest.
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-border rounded-2xl overflow-hidden mt-12 lg:mt-14">
        {categories.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 sm:p-8 lg:p-10 cursor-pointer transition duration-200 hover:bg-prism-purple-pale"
          >
            <span className="text-[2.2rem] sm:text-[2.5rem] mb-4 block">
              {item.icon}
            </span>

            <div className="font-jakarta text-[1rem] sm:text-[1.05rem] font-bold text-text-dark mb-1">
              {item.title}
            </div>

            <div className="font-jakarta text-[0.75rem] sm:text-[0.78rem] text-prism-purple font-bold mb-2">
              {item.highlight}
            </div>

            <div className="font-jakarta text-[0.82rem] sm:text-[0.85rem] text-text-light leading-[1.65]">
              {item.desc}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Line */}
      <p className="font-jakarta text-center mt-10 lg:mt-12 text-sm sm:text-base text-text-mid italic max-w-3xl mx-auto leading-[1.8]">
        Across every category, our focus remains constant:{" "}
        <strong>
          science that performs, technology that elevates, and care that truly
          reaches the patient.
        </strong>
      </p>
    </motion.div>
  );
}
