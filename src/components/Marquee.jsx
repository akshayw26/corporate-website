import React from "react";

export default function Marquee() {
  const data = [
    "Feel The Switch.",
    "Redefining Science of Living",
    "Adding Life to Living",
    "Dermatology Leaders",
    "DUPA Principles",
    "Patient First",
    "Real Change. Enduring Change.",
  ];

  const leftColumn = data.filter((_, i) => i % 2 === 0);
  const rightColumn = data.filter((_, i) => i % 2 !== 0);

  return (
    <div className="bg-prism-purple text-white overflow-hidden">
      
      {/* ✅ MOBILE: 2 Column Opposite Scroll */}
      <div className="flex flex-col lg:hidden">

        {/* LEFT COLUMN → moves right */}
        <div className="overflow-hidden border-b-2 border-border py-3">
          <div className="flex whitespace-nowrap gap-4 animate-scroll-right">
            {[...leftColumn, ...leftColumn].map((text, index) => (
              <Item key={index} text={text} />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN → moves left */}
        <div className="overflow-hidden py-3">
          <div className="flex whitespace-nowrap gap-4 animate-scroll-left">
            {[...rightColumn, ...rightColumn].map((text, index) => (
              <Item key={index} text={text} />
            ))}
          </div>
        </div>
      </div>

      {/* ✅ DESKTOP: Normal Horizontal Marquee */}
      <div className="hidden lg:block py-4 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...data, ...data].map((text, index) => (
            <Item key={index} text={text} horizontal />
          ))}
        </div>
      </div>
    </div>
  );
}

function Item({ text, horizontal }) {
  return (
    <span
      className={`flex items-center 
      ${horizontal ? "pr-10 gap-4" : "gap-2"}
      text-[0.65rem] sm:text-sm md:text-base
      font-nunito font-semibold tracking-widest uppercase text-white/80`}
    >
      <span className="w-[6px] h-[6px] bg-prism-orange rounded-full shrink-0"></span>
      {text}
    </span>
  );
}