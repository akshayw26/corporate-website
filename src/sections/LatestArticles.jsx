import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { ArticleData } from "../data/ArticleData";
import { useRef, useEffect, useState } from "react";
import { MdArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";
import ProductCard from "../components/ProductCard";

const LatestArticles = () => {
  const containerRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = ArticleData.length;

  const scroll = (direction) => {
    const container = containerRef.current;
    if (!container) return;

    const scrollAmount = container.offsetWidth * 0.9;

    container.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = container.offsetWidth * 0.9;
      const index = Math.round(scrollLeft / cardWidth) + 1;
      setCurrentPage(index);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const itemVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const itemVariantsTextProduct = {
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
      className="w-full transform-gpu"
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="border-t border-[#E4E4E4] gap-10">
        <div className="flex justify-between flex-wrap gap-5 py-10">
          <h1 className="font-inter text-2xl md:text-3xl font-bold tracking-wide">
            Our Peoples Stories
          </h1>
          <button className="group cursor-pointer">
            <h1 className="font-inter text-lg md:text-xl tracking-wide active:scale-98 flex items-center font-semibold">
              More Stories
              <FaArrowRight className="ml-2 text-[#3E9961] scale-90 group-hover:translate-x-1 transition-transform duration-400" />
            </h1>
          </button>
        </div>

        <div
          ref={containerRef}
          className="flex md:hidden gap-2 overflow-x-auto snap-x snap-mandatory scroll-smooth  px-2 no-scrollbar"
        >
          {ArticleData.map((product) => (
            <motion.div
              key={product.id}
              className="snap-start shrink-0 w-[85%] h-110"
              whileHover={{ y: -2, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              <ProductCard data={product} variant="" />
            </motion.div>
          ))}
        </div>

        {/* Mobile Section */}
        <div className="md:hidden flex justify-between gap-6 mt-4 px-4 ">
          <div className="md:hidden flex justify-center mt-4">
            <span
              className={`text-sm font-medium  ${currentPage ? "text-gray-900" : ""}`}
            >
              {currentPage} / {totalPages}
            </span>
          </div>
          <div className="flex gap-6">
            <button
              onClick={() => scroll("prev")}
              className="p-2.5  rounded-full outline-2 outline-[#3E9961] bg-neutral-200 hover:bg-gray-300 transition"
            >
              <MdArrowBackIosNew className="w-4 h-4 pr-0.5 font-bold text-gray-900 act" />
            </button>

            <button
              onClick={() => scroll("next")}
              className="p-2.5  rounded-full outline-2 outline-[#3E9961] bg-neutral-200 hover:bg-gray-300 transition"
            >
              <MdArrowForwardIos className="w-4 h-4 pl-0.5 text-gray-900" />
            </button>
          </div>
        </div>

        {/* Desktop Product Cards */}
        <div className=" hidden  md:flex flex-row gap-6 md:gap-6 lg:gap-12 lg:p-2">
          {ArticleData.map((product) => (
            <motion.div
              className="flex-1"
              variants={itemVariantsTextProduct}
              key={product.id}
              whileHover={{ y: -2, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              <ProductCard data={product} variant="" />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default LatestArticles;
