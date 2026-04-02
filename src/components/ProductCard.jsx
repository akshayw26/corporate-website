import React from "react";
import { BiRightArrow } from "react-icons/bi";

const ProductCard = ({ data, variant = "product" }) => {
  return (
    <div className="h-full w-full px-2 py-2">
      <div className="flex flex-col h-full w-full min-h-[400px] border border-[#b6b4b4] rounded-2xl overflow-hidden transition-transform duration-300 shadow-sm">
        {/* Image */}
        <div className="relative z-20 overflow-hidden rounded-t-2xl group h-56 flex items-center justify-center bg-white">
          <img
            src={data.img}
            alt={data.title}
            className="w-full p-4 h-48 md:h-56 object-contain bg-white rounded-t-2xl mask-l-from-50% mask-r-from-50% animate-marquee group-hover:animate-none transition-all duration-300 ease-out"
          />
        </div>

        {/* Text Content */}
        <div className="flex flex-col justify-between p-4 flex-1 bg-neutral-50">
          <div className="flex flex-col gap-5 ">
            <h2
              className={`"font-roboto text-lg " ${
                variant === "product"
                  ? "font-semibold md:text-2xl"
                  : "font-medium text-[16px] lg:text-lg xl:text-xl max-w-prose hyphens-auto "
              }`}
            >
              {data.title}
            </h2>

            <p
              className={`${variant === "product" ? "font-roboto text-sm md:text-md max-w-prose text-justify hyphens-auto text-gray-700 line-clamp-3 " : "hidden"}`}
            >
              {data.description}
            </p>
          </div>

          <button
            className={`relative group flex items-center justify-between w-fit z-20 active:scale-100 hover:scale-105 px-3 py-1 mt-10  
                        cursor-pointer rounded-sm shadow-sm text-neutral-900
                        focus:outline-none focus:ring-[1.5px] focus:ring-[#828582]/40
                        bg-linear-to-l from-[#e9efe7] to-[#f3f8f2] 
                        transition-all duration-300 ease-out outline-gray-600 outline-2`}
          >
            <BiRightArrow
              className={`overflow-hidden mr-1 my-1 ${
                variant === "product"
                  ? "group-hover:translate-x-21"
                  : "group-hover:translate-x-18"
              } group-hover:rotate-180 transition-transform duration-300 cursor-pointer`}
            />

            <span className="text-[14px] font-roboto font-medium group-hover:-translate-x-5  transition-all duration-400 cursor-pointer">
              {data.buttonText}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
