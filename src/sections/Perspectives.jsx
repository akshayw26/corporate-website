import VoiceMagazine from "../components/voiceMagazine";

import { motion } from "framer-motion";

export default function Perspectives() {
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
    <>
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        id="perspectives"
        className="
        bg-bg-light
         px-6 sm:px-10 lg:px-20 py-12 sm:py-16 lg:py-20
      "
      >
        {/* Label */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-6 h-[3px] bg-prism-orange rounded-sm"></span>
          <span className="text-xs md:text-sm font-jakarta font-bold tracking-[0.12em] uppercase text-prism-purple">
            Perspectives
          </span>
        </div>

        {/* Title */}
        <h2
          className="
        font-inter  
        text-[1.8rem]
        md:text-[clamp(1.8rem,2.5vw,2.5rem)]
        font-bold
        mb-5
        text-text-dark
      "
        >
          Latest thinking, news, and launches.
        </h2>

        {/* Body */}
        <p
          className="
        text-[1rem] font-roboto sm:text-[1.05rem]
        text-text-dark/90
        max-w-[600px]
        leading-[1.8]
      "
        >
          Educational pieces, new product launches, industry insights, and
          stories from our people — all in one place.
        </p>

        {/* Card Grid */}
        <div
          className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-6
        mt-14
      "
        >
          {/* Card 1 */}
          <div
            className="
          bg-white
          border border-border
          rounded-2xl
          overflow-hidden
          transition-all duration-300
          hover:-translate-y-2
          hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]
          cursor-pointer
        "
          >
            <div
              className="
            w-full
            aspect-[16/9]
            flex items-center justify-center
            text-4xl
            bg-gradient-to-br
            from-[#1a1a2e]
            to-prism-purple
          "
            >
              🧬
            </div>

            <div className="p-6">
              <div className="text-[0.72rem] font-jakarta font-bold tracking-[0.1em] uppercase text-prism-purple mb-3">
                R&D Insight
              </div>

              <div className="font-bold font-jakarta text-text-dark leading-[1.4] mb-3">
                AI Across the R&D Value Chain: Manufacturing, Digital Labs and
                Self-Sharpening Tools
              </div>

              <div className="text-[0.88rem] font-jakarta text-text-mid leading-[1.65] mb-5">
                How artificial intelligence is reshaping Prism's research and
                production capabilities from the lab to the shelf.
              </div>

              <a
                href="#"
                className="
                text-[0.85rem]
                font-jakarta
                font-bold
                text-prism-purple
                inline-flex
                items-center
                gap-2
                transition-all
                hover:gap-4
              "
              >
                Read the article →
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div
            className="
          bg-white
          border border-border
          rounded-2xl
          overflow-hidden
          transition-all duration-300
          hover:-translate-y-2
          hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]
          cursor-pointer
        "
          >
            <div
              className="
            w-full
            
            aspect-[16/9]
            flex items-center justify-center
            text-4xl
            bg-gradient-to-br
            from-[#0a3d2e]
            to-prism-teal
          "
            >
              🩺
            </div>

            <div className="p-6">
              <div className="text-[0.72rem] font-jakarta font-bold tracking-[0.1em] uppercase text-prism-purple mb-3">
                Clinical Education
              </div>

              <div className="font-bold font-jakarta text-text-dark leading-[1.4] mb-3">
                Defining a Clearer Path Forward in CIDP: Why Language Matters
              </div>

              <div className="text-[0.88rem] font-jakarta text-text-mid leading-[1.65] mb-5">
                Understanding Chronic Inflammatory Demyelinating Polyneuropathy
                begins with the words we use to describe it to patients.
              </div>

              <a
                href="#"
                className="
                text-[0.85rem]
                font-jakarta
                font-bold
                text-prism-purple
                inline-flex
                items-center
                gap-2
                transition-all
                hover:gap-4
              "
              >
                Read the article →
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div
            className="
          bg-white
          border border-border
          rounded-2xl
          overflow-hidden
          transition-all duration-300
          hover:-translate-y-2
          hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]
          cursor-pointer
        "
          >
            <div
              className="
            w-full
            aspect-[16/9]
            flex items-center justify-center
            text-4xl
            bg-gradient-to-br
            from-[#3d1a00]
            to-prism-orange
          "
            >
              🌱
            </div>

            <div className=" p-6">
              <div className=" font-jakarta text-[0.72rem] font-bold tracking-[0.1em] uppercase text-prism-purple mb-3">
                Partnership
              </div>

              <div className="font-bold font-jakarta text-text-dark leading-[1.4] mb-3">
                Our Human-Centric Approach to Partnership Amidst an Evolving
                Biotech Landscape
              </div>

              <div className="text-[0.88rem] font-jakarta text-text-mid leading-[1.65] mb-5">
                Why Prism believes that every business relationship, like every
                patient relationship, must begin with empathy.
              </div>

              <a
                href="#"
                className="
                font-jakarta
                text-[0.85rem]
                font-bold
                text-prism-purple
                inline-flex
                items-center
                gap-2
                transition-all
                hover:gap-4
              "
              >
                Read the article →
              </a>
            </div>
          </div>
        </div>
      </motion.div>
      <VoiceMagazine />
    </>
  );
}
