import { motion } from "framer-motion";

export default function Partnerships() {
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
      id="partnerships"
      className="
        bg-white
        px-6 sm:px-10 lg:px-20 py-12 sm:py-16 lg:py-20
      "
    >
      {/* Label */}
      <div className="flex items-center gap-2 mb-4">
        <span className="w-6 h-[3px] bg-prism-orange rounded-sm"></span>
        <span className="font-jakarta text-xs md:text-sm font-bold tracking-[0.12em] uppercase text-prism-purple">
          Partnerships
        </span>
      </div>

      {/* Title */}
      <h2
        className="
        font-inter
        text-[1.63rem]
        md:text-[clamp(1.8rem,2.5vw,2.5rem)]
        font-bold
        max-w-[720px]
        mb-5
        text-text-dark
      "
      >
        Advancing science through collaboration.
      </h2>

      {/* Body */}
      <p
        className="
        font-roboto
        text-[1rem] sm:text-[1.05rem]
        text-text-dark/90
        max-w-[600px]
        leading-[1.8]
      "
      >
        At Prism, we believe that working hand-in-hand with the medical
        fraternity is the only way to truly address disease. Our scientific
        partnerships span dermatology congresses, academic institutions, and
        medical societies.
      </p>

      {/* Split Layout */}
      <div
        className="
        grid
        grid-cols-1
        lg:grid-cols-2
        items-center
        gap-12 lg:gap-24
        mt-12 lg:mt-16
      "
      >
        {/* Left Content */}
        <div>
          <div className="font-jakarta text-[0.72rem] font-bold tracking-[0.1em] uppercase text-prism-purple mb-3">
            Featured Partnership
          </div>

          <h3
            className="
            font-fraunces
            text-2xl sm:text-3xl
            font-black
            tracking-[-0.5px]
            mb-4
            text-text-dark
          "
          >
            Dermacon 2020 — India's Premier Dermatology Congress
          </h3>

          <p
            className="
            font-jakarta
            text-text-mid
            leading-[1.75]
            mb-6
            text-[0.95rem] sm:text-base
          "
          >
            We participated in Dermacon, held in Pune, Maharashtra, bridging
            differences and generating goodwill across the medical fraternity.
            Because great dermatology begins with great conversations.
          </p>

          <a
            href="#"
            className="
              group
              inline-flex items-center justify-center
              gap-2
              bg-prism-purple
              text-white
              font-jakarta
              px-3 sm:px-5
              py-2 sm:py-3
              rounded-lg
              font-bold
              text-sm sm:text-base
              tracking-[0.01em]
              transition-all duration-200
              hover:bg-prism-purple-light
              hover:-translate-y-1
              hover:shadow-lg
              w-full sm:w-auto
            "
          >
            View Event Gallery{" "}
            <span className="group-hover:translate-x-1  transition-all duration-200">
              →
            </span>
          </a>
        </div>

        {/* Right Visual */}
        <div
          className="
          rounded-[20px]
          aspect-[4/3]
          flex items-center justify-center
          text-5xl sm:text-6xl
          bg-gradient-to-br
          from-prism-purple-pale
          to-blue-200
        "
        >
          🤝
        </div>
      </div>
    </motion.div>
  );
}
