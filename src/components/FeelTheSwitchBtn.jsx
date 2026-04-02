import React from "react";

const FeelTheSwitchBtn = () => {
  return (
    <div className=" text-white/60 relative z-20 mx-auto flex min-h-[50vh] w-full items-center justify-center px-4 sm:px-6">
      <button
        className="
      group relative flex items-center gap-3
      rounded-full px-6 py-2 sm:px-10 sm:py-2
      text-base sm:text-lg font-medium 
      font-inter 
      hover:bg-linear-to-br from-neutral-900 to-neutral-900
      backdrop-blur-xl
      border border-white/10
      shadow-[0_20px_40px_rgba(0,0,0,0.45)]
      ring-1 ring-white/10
      transition-all duration-300 ease-out
      hover:scale-105 
      active:scale-100 active:translate-y-px
      focus:outline-none focus:ring-2
      cursor-pointer
    "
      >
        <BiRightArrow
          className="
        relative z-10 text-xl
        transition-transform duration-300
        sm:group-hover:translate-x-40 group-hover:rotate-180
      "
        />

        <span
          className="
            
        relative z-10 tracking-wide
        transition-transform duration-300
        sm:group-hover:-translate-x-8
      "
        >
          Feel The Switch
        </span>
      </button>
    </div>
  );
};

export default FeelTheSwitchBtn;
