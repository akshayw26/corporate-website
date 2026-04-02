import React, { useState } from "react";
import { motion } from "framer-motion";

const filters = [
  "All Products",
  "Dermatology",
  "Hair Care",
  "Nutraceuticals",
  "Sun Care",
];

const products = [
  {
    category: "Dermatology · Skin Barrier Science",
    name: "Prosoft AVA — Intelligent Moisture Therapy",
    detail:
      "Urea 10% · Lactic Acid 10% · Propylene Glycol · Liquid Paraffin · Vitamin E · Rose Water · Aloe Vera — 200ml",
    description:
      "Restores skin barrier integrity, supports gentle exfoliation, repairs dryness-induced damage, and delivers lasting relief for dry, itchy, and scaly skin. Because healthy skin isn't just hydrated — it's resilient.",
    img: "", // add base64 or image path
  },
  {
    category: "Hair Care · Dermatology",
    name: "Kurazol Shampoo — Strength Begins at the Root",
    detail:
      "Ketoconazole 2% · Zinc Pyrithione 1% · Enriched with Biotin — 150ml",
    description:
      "Supports stronger, healthier-looking hair from root to tip. Maintains scalp health while reinforcing hair vitality. Cleanse smart. Strengthen daily.",
    img: "",
  },
  {
    category: "Nutraceuticals · Wellness",
    name: "Glutapris — Feel the Switch",
    detail:
      "Glutathione · Anti-Melanin Formula · CaleMon Flavour — 20 Effervescent Tablets",
    description:
      "A modern wellness formulation crafted for visible radiance and everyday vitality. Science, taste, and convenience — making healthy habits easier to sustain. Because well-being should feel as good as it works.",
    img: "",
  },
  {
    category: "Sun Care · Dermatology",
    name: "UV BAN AQUA — Hybrid Sunscreen, Elevated Protection",
    detail: "SPF 50+ · Hyaluronic Acid 1% · Aqua-based Hybrid Formula — 50gm",
    description:
      "Broad-spectrum hybrid sunscreen combining chemical and physical UV filters. Zero white cast, lightweight, fast-absorbing. Smart protection. Seamless finish. Everyday confidence.",
    img: "",
  },
];

export default function PortfolioSection() {
  const itemVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const [activeFilter, setActiveFilter] = useState("All Products");

  return (
    <>
      {/* ━━━━━━━━━━━━━━━━━━ PORTFOLIO ━━━━━━━━━━━━━━━━━━ */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        id="portfolio"
        className="px-6 sm:px-10 lg:px-20 py-12 sm:py-16 lg:py-20 bg-[#FAFAFA]"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-[3px] bg-prism-orange rounded-sm" />
              <span className="text-xs md:text-sm font-jakarta font-bold tracking-[0.12em] uppercase text-prism-purple">
                Portfolio
              </span>
            </div>

            <h2 className="font-inter text-[1.7rem] md:text-[clamp(1.8rem,2.5vw,2.5rem)] leading-tight tracking-tight font-bold text-text-dark">
              Science You Can See. Care You Can Feel.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter, i) => (
              <button
                key={i}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full font-jakarta text-sm font-semibold border transition-all ${
                  activeFilter === filter
                    ? "bg-prism-purple text-white border-prism-purple"
                    : "bg-white text-text-mid border-border hover:bg-prism-purple hover:text-white hover:border-prism-purple"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <div
              key={i}
              className="bg-white border border-border font-jakarta rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(0,0,0,0.1)] cursor-pointer"
            >
              {/* Image Area */}
              <div className="h-[220px] bg-[#f5f5f5] border-b border-border flex items-center justify-center overflow-hidden">
                {product.img ? (
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl opacity-30">📦</span>
                )}
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-prism-teal mb-2">
                  {product.category}
                </div>

                <div className="font-bold text-sm text-text-dark leading-snug mb-2">
                  {product.name}
                </div>

                <div className="text-xs text-text-light mb-3">
                  {product.detail}
                </div>

                <div className="text-xs text-text-mid leading-relaxed">
                  {product.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View Complete Portfolio */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex font-jakarta items-center gap-2 bg-prism-purple text-white px-8 py-3 rounded-lg font-bold text-sm hover:bg-prism-purple-light hover:-translate-y-1 hover:shadow-lg transition-all"
          >
            View Complete Portfolio →
          </a>
        </div>
      </motion.div>

      {/* ━━━━━━━━━━━━━━━━━━ CTA BAND ━━━━━━━━━━━━━━━━━━ */}
      <div className="bg-prism-purple px-6 md:px-20 py-20 grid md:grid-cols-2 items-center gap-10">
        <div>
          <div className="font-fraunces text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight">
            Real change. Enduring change.
            <br />
            One step at a time.
          </div>
          <div className="text-white/70 mt-3 font-jakarta text-base">
            Connect with a Prism representative or our patient assistance team.
          </div>
        </div>

        <div className="flex font-jakarta flex-wrap md:justify-end gap-4">
          <a
            href="#"
            className="bg-white text-prism-purple px-8 py-3 rounded-lg font-extrabold text-sm hover:-translate-y-1 hover:shadow-lg transition-all"
          >
            Patient Assistance
          </a>

          <a
            href="#"
            className="border-2 border-white/40 text-white px-8 py-3 rounded-lg font-bold text-sm hover:border-white hover:bg-white/10 transition-all"
          >
            Find a Doctor
          </a>
        </div>
      </div>
    </>
  );
}
