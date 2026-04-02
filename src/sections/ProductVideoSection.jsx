import { useRef, useState, useEffect } from "react";
import ProductPNG from "../assets/Products.png";
import video from "../assets/prism.mp4";
import { MdOutlinePlayCircle, MdOutlinePauseCircle } from "react-icons/md";

const ProductVideoSection = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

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

  return (
    <div className=" w-full border border-gray-100 rounded-2xl px-2 md:px-4 lg:p-8 shadow-2xs ">
      <h1 className="text-2xl sm:text-3xl md:text-4xl text-gray-900 font-inter font-bold mb-10">
        Products
      </h1>

      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-2 ">
        {/* Image */}
        <div className="flex justify-center w-full h-full lg:w-96">
          <img
            className="w-full max-w-md lg:max-w-full object-cover mix-blend-multiply"
            src={ProductPNG}
            alt=""
          />
        </div>

        {/* Video */}
        <div className="relative group overflow-hidden rounded-2xl w-full lg:w-170 ">
          <video
            ref={videoRef}
            className=" w-full h-42  sm:h-85 xl:h-100 object-cover transition-all"
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src={video} type="video/mp4" />
          </video>

          {/* Play/Pause Overlay */}
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black/10 transition-transform duration-300"
          >
            {isPlaying ? (
              <MdOutlinePauseCircle className="w-18 h-18 text-white scale-0 group-hover:scale-110 group-hover:rotate-360 transition-transform duration-400" />
            ) : (
              <MdOutlinePlayCircle className="w-18 h-18 text-white group-hover:scale-110 transition-transform duration-400" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductVideoSection;
