import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import heroVideo from "../assets/Prism.mp4";
import VideoTextSection from "./VideoTextSection";

export default function Pulse() {
  const itemVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="pulse-about"
      className="  relative px-6 sm:px-10 lg:px-20 py-12 sm:py-16 lg:py-20 overflow-hidden "
    >
      {/* Background Glow */}
      <div className="absolute  -top-20 -left-20 w-[420px] h-[420px] bg-prism-purple-pale rounded-full blur-[140px] opacity-40"></div>
      <div className="absolute -bottom-20 -right-20 w-[420px] h-[420px] bg-prism-purple-pale rounded-full blur-[140px] opacity-40"></div>

      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative "
      >
        <VideoTextSection />
      </motion.div>
    </section>
  );
}
