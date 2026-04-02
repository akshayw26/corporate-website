import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroVideo from "../assets/Prism.mp4";
import logo from "../assets/Logo.png";

export default function HeroVideo() {
  const videoRef = useRef(null);

  const logoWrapRef = useRef(null);
  const taglineRef = useRef(null);
  const ctaRowRef = useRef(null);
  const progressFillRef = useRef(null);
  const scrollCueRef = useRef(null);
  const replayBtnRef = useRef(null);

  const timers = useRef([]);
  const rafId = useRef(null);
  const startTime = useRef(null);

  const total = 15000; // keep your timing

  const captions = [
    "At Prism, we believe in the power of science to make life better.",
    "Adding life to living means more than medicine…",
    "…it means restoring hope, improving wellbeing, and helping people live better…",
    "…today and for generations to come.",
  ];

  // State for Motion-driven captions
  const [captionIndex, setCaptionIndex] = useState(-1);

  const timeline = [
    { t: 500, a: "caption", i: 0 },
    { t: 3000, a: "cap-exit", i: 0 },
    { t: 3400, a: "caption", i: 1 },
    { t: 7500, a: "cap-exit", i: 1 },
    { t: 8000, a: "caption", i: 2 },
    { t: 11500, a: "cap-exit", i: 2 },
    { t: 12000, a: "caption", i: 3 },
    { t: 14000, a: "cap-exit", i: 3 }, // hide last caption first
    { t: 14500, a: "logo" }, // then show logo / CTA
    { t: 15000, a: "done" },
  ];

  const exec = (action, index) => {
    if (action === "caption") {
      setCaptionIndex(index);
    }

    if (action === "cap-exit") {
      // hide the caption by setting index to -1
      setCaptionIndex(-1);
    }

    if (action === "logo") {
      logoWrapRef.current?.classList.add("visible");
      taglineRef.current?.classList.add("visible");
      ctaRowRef.current?.classList.add("visible");
      scrollCueRef.current?.classList.add("visible");
    }

    if (action === "done") {
      replayBtnRef.current?.classList.add("visible");
    }
  };

  const progress = () => {
    const tick = () => {
      if (!videoRef.current) return;
      const pct = Math.min(
        ((videoRef.current.currentTime * 1000) / total) * 100,
        100,
      );
      if (progressFillRef.current)
        progressFillRef.current.style.width = pct + "%";
      if (pct < 100) rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];

    if (rafId.current) cancelAnimationFrame(rafId.current);

    setCaptionIndex(-1);

    [logoWrapRef, taglineRef, ctaRowRef, scrollCueRef, replayBtnRef].forEach(
      (r) => r.current?.classList.remove("visible"),
    );

    if (progressFillRef.current) progressFillRef.current.style.width = "0%";

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const start = () => {
    reset();
    startTime.current = performance.now();
    videoRef.current?.play();

    timeline.forEach((e) =>
      timers.current.push(setTimeout(() => exec(e.a, e.i), e.t)),
    );

    progress();
  };

  useEffect(() => {
    const timeout = setTimeout(start, 400);
    return () => {
      clearTimeout(timeout);
      reset();
    };
  }, []);

  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      const video = videoRef.current;
      if (!section || !video) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const visible =
        rect.top < windowHeight * 0.7 && rect.bottom > windowHeight * 0.3;

      if (visible) {
        if (video.paused) {
          video.play().catch(() => {});
        }
      } else {
        if (!video.paused) {
          video.pause();
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run once on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] xl:h-[595px] overflow-hidden flex items-center justify-center bg-black"
      >
        {/* Video Background */}
        <div className="absolute inset-0 overflow-hidden bg-black">
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-[300px] sm:h-[400px] lg:h-[500px] xl:h-[595px] object-cover"
            src={heroVideo}
            loop
            muted
            autoPlay
            playsInline
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/10 to-black/50" />
        </div>

        {/* Captions */}
        <div className="absolute bottom-30 w-full text-center font-fraunces  z-10">
          <AnimatePresence mode="wait">
            {captionIndex >= 0 && (
              <motion.div
                key={captionIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 1 }}
                className="absolute w-full text-white/70 text-sm md:text-[clamp(1.2rem,2.5vw,2rem)]"
              >
                {captions[captionIndex]}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Center Content */}
        <div className="  relative z-10 flex flex-col items-center gap-6 text-center">
          <div
            // ref={logoWrapRef}
            className="opacity-0 scale-90 transition-all duration-1000"
          >
            <img
              src={logo}
              alt="Logo"
              className="h-[35px] md:h-[40px] lg:h-[45px]"
            />
          </div>

          <div
            // ref={taglineRef}
            className="text-[0.85rem] md:text-[1.1rem] font-bold tracking-[0.3em] uppercase text-orange-500 opacity-0 translate-y-2 transition-all duration-700"
          >
            Feel The Switch.
          </div>

          <div
            // ref={ctaRowRef}
            className="flex gap-4 mt-2 opacity-0 translate-y-3 transition-all duration-700"
          >
            <a
              href="#patient"
              className="bg-orange-500 hover:bg-orange-600 text-white px-3 md:px-8 py-3 rounded-md font-bold text-xs md:text-sm transition-all"
            >
              Our Impact Stories →
            </a>

            <a
              href="#portfolio"
              className="border border-white/40 hover:border-white hover:bg-white/10 text-white px-3 md:px-8 py-3 rounded-md font-bold text-sm transition-all"
            >
              Explore Products
            </a>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
          <div
            ref={progressFillRef}
            className="h-full w-0 bg-gradient-to-r from-blue-700 to-orange-500"
          />
        </div>

        {/* Scroll Cue */}
        <div
          ref={scrollCueRef}
          className="absolute  md:bottom-5 lg:bottom-6 right-8 lg:right-8 flex flex-col items-center gap-3 opacity- "
        >
          <span className="  hidden md:block md:text-xs lg:text-sm uppercase  tracking-widest text-white/50 [writing-mode:vertical-rl] ">
            Scroll
          </span>
          <div className="w-[1px]  md:h-6 lg:h-12 bg-linear-to-t  from-white/50 to-transparent animate-bounce rounded-full " />
        </div>

        {/* Replay Button */}
        <button
          ref={replayBtnRef}
          onClick={start}
          className="absolute top-6 cursor-pointer right-3 md:right-6 w-9 h-9 rounded-full bg-white/10 border border-white/40 text-white/60 hover:bg-white/20 hover:text-white opacity- transition-all "
        >
          ↻
        </button>
      </section>
    </>
  );
}
