import React from "react";
import { useState, useRef, useEffect } from "react";
import video from "../assets/prism.mp4";
import { motion } from "framer-motion";
import { MdOutlinePlayCircle, MdOutlinePauseCircle } from "react-icons/md";
import { NavLink } from "react-router-dom";

// --- Parallax Hook ---
const useParallax = (strength = 30) => {
  const [offsetY, setOffsetY] = useState(0);
  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY * strength * 0.001);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [strength]);
  return offsetY;
};

const VideoTextSection = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const parallaxY = useParallax(50);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoaded = () => {
      video.currentTime = 0.1;
    };

    video.addEventListener("loadedmetadata", handleLoaded);
    return () => video.removeEventListener("loadedmetadata", handleLoaded);
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const itemVariantsVideo = {
    hidden: { opacity: 0, y: 60, scale: 0.7 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const itemVariantsText = {
    hidden: { opacity: 0, y: 80, scale: 0.5 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      className="w-full"
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="relative overflow-hidden ">
        <div className="flex items-center gap-2 mb-6 rounded-2xl text-prism-purple sm:gap-3 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase  ">
          <span className="w-5 sm:w-6 h-[3px] bg-prism-orange rounded"></span>
          About Prism
        </div>
        {/* Content */}
        <div className="relative flex items-center  justify-center flex-col xl:flex-row-reverse gap-6">
          {/* Video with Parallax */}
          <motion.div
            style={{ y: parallaxY }}
            variants={itemVariantsVideo}
            className="group relative rounded-2xl shadow-2xs w-full overflow-hidden  "
          >
            <video
              ref={videoRef}
              className="w-full  object-contain transition-all"
              loop
              playsInline
              preload="metadata"
            >
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Play/Pause Overlay */}
            <button
              onClick={togglePlay}
              className="absolute bottom-3 md:bottom-6 cursor-pointer right-2 md:right-6 transition-all"
            >
              {isPlaying ? (
                <MdOutlinePauseCircle className="md:w-12 md:h-12 w-10 h-10 text-prism-purple-light transition-transform duration-400" />
              ) : (
                <MdOutlinePlayCircle className="md:w-12 md:h-12 w-10 h-10 text-prism-purple-light  transition-transform duration-400" />
              )}
            </button>
          </motion.div>

          {/* Text Content */}
          <motion.div
            variants={itemVariantsText}
            viewport={{ once: true, amount: 0.4 }}
            className="w-full xl:w-2/3 flex flex-col items-start gap-8 "
          >
            {/* <div className="flex items-center gap-2 mt-4 md:mt-0   rounded-2xl text-prism-purple sm:gap-3 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase  ">
              <span className="w-5 sm:w-6 h-[3px] bg-prism-orange rounded"></span>
              About Prism
            </div> */}
            <h2 className="font-inter font-bold text-[1.6rem] sm:text-3xl md:text-4xl lg:text-[2.3rem]  sm:leading-tight md:leading-tight tracking-tight  max-w-full sm:max-w-2xl lg:max-w-3xl">
              A company with a difference — born from conscience.
            </h2>
            <p className="text-text-dark/90 text-base sm:text-lg  font-roboto mb-2  ">
              “Prism Life Sciences isn't simply a pharmaceutical company — we
              are a purpose-driven organisation where science and soul converge.
              Every decision, from molecule to market, is guided by our DUPA
              principles and an unshakeable belief that medicine should serve
              the human spirit. Born from a deep sense of responsibility toward
              global well-being, Prism Life Sciences blends conscience-led
              innovation with advanced AI intelligence, next-generation drug
              delivery systems, and precision-driven formulations.”
            </p>
            <NavLink
              to="/Stories"
              className="group inline-flex items-center gap-3
                       bg-prism-purple text-white font-jakarta
                       px-5 py-3 rounded-xl font-bold text-base
                       transition-all duration-300
                       hover:bg-prism-purple-light
                       hover:-translate-y-0.5
                       "
            >
              Read Our Story
              <span className="group-hover:translate-x-1 transition-transform duration-200">
                →
              </span>
            </NavLink>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoTextSection;
