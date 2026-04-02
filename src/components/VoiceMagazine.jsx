import React from "react";
import vol from "../assets/voice-vol-1.jpg";
import vol2 from "../assets/voice-vol-2.jpg";
import { Link, NavLink } from "react-router-dom";

const VoiceMagazine = () => {
  return (
    <section className="px-6 sm:px-10 lg:px-20 mb-12 md:mb-16 lg:mb-20">
      <div
        className="
          relative
          overflow-hidden
          rounded-3xl
          px-6 sm:px-10 lg:px-16
          py-12 sm:py-14 lg:py-16
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-10 lg:gap-16
          items-center
          bg-gradient-to-br
          from-dark
          via-prism-purple
          to-dark
        "
      >
        {/* Background Watermark */}
        <div
          className="
            pointer-events-none
            absolute
            -right-8
            -bottom-5
            md:-bottom-8
            font-fraunces
            font-bold
            text-[4.5rem] sm:text-[10rem] lg:text-[14rem]
            text-white/5
            leading-none
            select-none
          "
        >
          VOICES
        </div>

        {/* Left Content */}
        <div className="relative z-10">
          <span
            className="
              inline-block
              font-jakarta
              bg-orange
              border-orange/50
              border-2
              text-white
              text-[0.7rem]
              font-extrabold
              tracking-[0.1em]
              uppercase
              px-3 py-1
              rounded
              mb-5
            "
          >
            Internal Magazine
          </span>

          <h2
            className="
              font-fraunces
              text-3xl sm:text-4xl lg:text-[1.9rem] xl:text-[2.5rem]
              font-bold
              text-white
              leading-[1.1]
              mb-4
            "
          >
            Voices — Stories from inside Prism
          </h2>

          <p className="text-white/65 text-sm  xl:text-base font-jakarta leading-[1.75] mb-8 max-w-[520px]">
            Our internal magazine celebrates the people, ideas, and experiences
            that make Prism more than a company. Featuring Ketan Soni, Pavel
            Cabrera, and stories from across the Prism universe.
          </p>

          <a
            href="#"
            className="
              inline-flex
              font-jakarta
              items-center
              border hover:border-orange border-white/20
              gap-2
              bg-white/10
              text-white
              px-6 py-3
              rounded-lg
              font-bold
              text-sm sm:text-base
              transition-all
              hover:-translate-y-1
              hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)]
            "
          >
            Browse All Editions →
          </a>
        </div>

        {/* Right Covers */}
        <div className="z-10 grid grid-cols-2 gap-4  ">
          {/* Cover 1 */}
          <NavLink
            to="https://prismile.com/eBook/Voice/vol-1/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className=" shadow-prism-purple-light/80 overflow-hidden  shadow-sm aspect-[3/4] relative rounded-xl flex flex-col items-center justify-center text-white text-center group cursor-pointer transition-all transform duration-800  "
          >
            <img
              className="rounded-xl w-full h-full object-cover"
              src={vol}
              alt="vol-1"
            />

            <div
              className="
        absolute inset-0 z-50
        bg-gradient-to-br
        from-dark/90
        to-prism-purple/90
        hover:from-dark/40
        hover:to-prism-purple/40
        transition-all duration-300 ease-in-out
        rounded-xl
        flex flex-col
        items-center
        backdrop-blur-[3px]
        hover:backdrop-blur-none
        justify-center
      "
            >
              <div className="text-[0.55rem] group-hover:opacity-0 md:text-[0.65rem] font-jakarta font-bold tracking-[0.12em] uppercase opacity-70 mb-2 transition-all  duration-350 ">
                Vol. 1 — The Inaugural Issue
              </div>

              <div className="font-fraunces group-hover:opacity-0 text-md sm:text-xl font-bold transition-all duration-400 ease-in ">
                The Friendship Issue
              </div>
            </div>
          </NavLink>

          {/* Cover 2 */}
          <NavLink
            to="https://prismile.com/eBook/Voice/vol-2/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="aspect-[3/4] relative rounded-xl shadow-prism-purple-light  shadow-sm  flex flex-col items-center justify-center text-white text-center group cursor-pointer transition-transform duration-800 overflow-hidden "
          >
            <img
              className="rounded-xl w-full h-full object-cover"
              src={vol2}
              alt="vol-3"
            />

            <div
              className="
        absolute inset-0 z-50
        bg-gradient-to-br
        from-[#8B1C1C]/90
        to-orange-600/90
        group-hover:from-[#8B1C1C]/20
        group-hover:to-orange-500/20
        transition-all duration-300 ease-in-out
        rounded-xl
        flex flex-col
        items-center
        justify-center
         backdrop-blur-[3px]
        hover:backdrop-blur-none
      "
            >
              <div className="text-[0.65rem] font-jakarta font-bold tracking-[0.12em] uppercase opacity-70 mb-2 transition-all duration-350 group-hover:opacity-0">
                Vol. 3 — Flavors
              </div>

              <div className="font-fraunces text-md sm:text-xl font-bold transition-all duration-400 ease-in group-hover:opacity-0">
                Gujarat Edition
              </div>
            </div>
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default VoiceMagazine;
