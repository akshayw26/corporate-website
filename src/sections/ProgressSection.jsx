import Card from "../components/Card";
import { motion } from "framer-motion";

export default function ProgressSection() {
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
      id="pulse-about"
      className="px-6 sm:px-10 lg:px-20 py-12 sm:py-16 lg:py-20"
    >
      {/* Label */}
      <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-prism-purple mb-3 sm:mb-4">
        <span className="w-5 sm:w-6 h-[3px] bg-prism-orange rounded"></span>
        Progress
      </div>

      {/* Title */}
      <h2 className="font-inter font-bold text-[1.9rem] sm:text-3xl md:text-4xl lg:text-[clamp(1.8rem,2.5vw,2.5rem)] mb-4 sm:mb-6 max-w-full sm:max-w-2xl lg:max-w-3xl">
        Our Vision for <strong className="text-orange-600 font-roboto">2026</strong> and Beyond.
      </h2>

      {/* Body */}
      <p className="font-roboto text-text-dark/90 text-base sm:text-lg leading-relaxed sm:leading-relaxed max-w-full sm:max-w-2xl mb-8 sm:mb-10">
        Real change, enduring change, happens one step at a time. At Prism Life
        Sciences, we are building a forward-looking roadmap that places science,
        accessibility, and compassion at the very core of global healthcare. By
        uniting intelligent technologies with purpose-led action, we aim to
        create measurable impact — advancing innovation in the lab, excellence
        on the manufacturing floor, and meaningful progress in the communities
        we serve.
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-6 sm:mt-10">
        <Card
          icon="🧬"
          gradient="bg-gradient-to-br from-prism-purple to-prism-purple-light text-white"
          tag="R&D Pipeline"
          title="AI Across the R&D Value Chain"
          excerpt="We are embedding advanced AI and data intelligence across every stage of our research ecosystem — from molecule discovery and predictive modeling to clinical insights and lifecycle management."
          linkText="Read the article"
        />

        <Card
          icon="🏭"
          gradient="bg-gradient-to-br from-prism-sky to-prism-teal text-white"
          tag="Manufacturing"
          title="Skin Barrier Science Manufacturing Excellence"
          excerpt="Our manufacturing vision is anchored in next-generation skin barrier science, supported by world-class infrastructure and stringent quality systems."
          linkText="Read the article"
        />

        <Card
          icon="🌍"
          gradient="bg-gradient-to-br from-prism-orange to-yellow-300 text-white"
          tag="CSR & Literacy"
          title="Let Us Make Them Literate — A 1M Kid Mission"
          excerpt="Our flagship CSR mission strives to educate a million underprivileged children in India."
          linkText="Visit TTSS School"
        />
      </div>
    </motion.div>
  );
}
