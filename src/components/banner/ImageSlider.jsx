import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import { MdPause, MdPlayArrow } from "react-icons/md";
import Back from "../../assets/img/slider5.webp";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "swiper/css/effect-fade";

const SwiperImageSlider = ({
  images = defaultImages,
  autoSlide = true,
  slideInterval = 3000,
  className = "",
  effect = "slide", // slide, fade, cube, coverflow, flip
}) => {
  const [isPlaying, setIsPlaying] = useState(autoSlide);
  const [currentSlide, setCurrentSlide] = useState(0);
  const swiperRef = useRef(null);

  const toggleAutoplay = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      if (isPlaying) {
        swiperRef.current.swiper.autoplay.stop();
      } else {
        swiperRef.current.swiper.autoplay.start();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="w-full mx-auto">
      <div className={`group relative ${className}`}>
        {/* Slide Counter */}
        {/* {images.length > 1 && (
          <div className="absolute top-4 left-4 px-3 py-1.5 bg-black/50 backdrop-blur-md text-white text-sm rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 z-30">
            {currentSlide + 1} / {images.length}
          </div>
        )} */}

        {/* Play/Pause Button
        {images.length > 1 && (
          <button
            onClick={toggleAutoplay}
            className="absolute top-4 right-4 w-11 h-11 bg-black/50 backdrop-blur-md text-white rounded-full hover:bg-black/70 transition duration-300 z-30 border border-white/20 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 flex items-center justify-center"
            aria-label={isPlaying ? "توقف اسلایدشو" : "شروع اسلایدشو"}
          >
            {isPlaying ? (
              <MdPause className="w-5 h-5" />
            ) : (
              <MdPlayArrow className="w-5 h-5" />
            )}
          </button>
        )} */}

        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          spaceBetween={0}
          slidesPerView={1}
          loop={images.length > 1}
          autoplay={
            autoSlide
              ? {
                  delay: slideInterval,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          pagination={{
            el: ".swiper-pagination-custom",
            clickable: true,
            renderBullet: (index, className) => {
              return `<span class="${className} custom-bullet"></span>`;
            },
          }}
          effect={effect}
          fadeEffect={{
            crossFade: true,
          }}
          onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
          className="w-full h-auto"
        >
          {images.map((image, index) => (
            <SwiperSlide
              key={index}
              className="flex items-center justify-center"
              
            >
              <div
                className="relative w-full h-full flex items-center justify-center bg-cover bg-center bg-no-repeat object-contain"
              >
                <img
                  src={image.src}
                  alt={image.alt || `اسلاید ${index + 1}`}
                  className="relative z-10 max-w-full max-h-full object-contain"
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        {/* {images.length > 1 && (
          <>
            <button className="swiper-button-prev-custom absolute top-1/2 left-4 transform -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-md text-white rounded-full hover:bg-black/70 transition duration-300 z-20 border border-white/20 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 flex items-center justify-center">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button className="swiper-button-next-custom absolute top-1/2 right-4 transform -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-md text-white rounded-full hover:bg-black/70 transition duration-300 z-20 border border-white/20 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 flex items-center justify-center">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}

        {/* Custom Pagination */}
        {images.length > 1 && (
          <div className="swiper-pagination-custom absolute bottom-6 flex items-center justify-center gap-3 z-20"></div>
        )} 
      </div>

      <style jsx>{`
        .custom-bullet {
          width: 12px !important;
          height: 12px !important;
          border-radius: 50% !important;
          background: rgba(255, 255, 255, 0.7) !important;
          opacity: 1 !important;
          transition: all 0.3s ease !important;
          cursor: pointer !important;
          border: 2px solid transparent !important;
        }

        .custom-bullet:hover {
          background: rgba(255, 255, 255, 0.8) !important;
          transform: scale(1.2) !important;
        }

        .custom-bullet.swiper-pagination-bullet-active {
          background: linear-gradient(135deg, #667eea, #764ba2) !important;
          border-color: white !important;
          transform: scale(1.3) !important;
          box-shadow: 0 0 20px rgba(102, 126, 234, 0.6) !important;
        }
      `}</style>
    </div>
  );
};

export default SwiperImageSlider;
