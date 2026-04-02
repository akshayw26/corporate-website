const stats = [
  {
    number: "23+",
    text: "Years of Pharmaceutical Excellence Across the Globe",
  },
  {
    number: "500+",
    text: "Formulations researched and brought to market",
  },
  {
    number: "22+",
    text: "Countries with an active Prism presence",
  },
  {
    number: "25M+",
    text: "Patient lives positively impacted by our medicines",
  },
];

export default function StatsRow() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-border bg-white">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="
            px-6 py-8
            sm:px-8 sm:py-10
            lg:px-10 lg:py-12
            border border-border
            hover:bg-prism-purple-pale
            transition-all duration-300
           
          "
        >
          {/* Number */}
          <div
            className="
              font-fraunces
              text-[2.5rem] sm:text-[3rem] lg:text-[3.5rem]
              font-black
              text-prism-purple
              leading-none mb-2 tracking-[-2px]
            "
          >
            {stat.number}
          </div>

          {/* Description */}
          <div
            className="
              text-[0.58rem] sm:text-base lg:text-md
              text-text-mid
              font-jakarta font-medium
              leading-relaxed
            "
          >
            {stat.text}
          </div>
        </div>
      ))}
    </div>
  );
}
