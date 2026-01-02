import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import banner1 from "/assets/banner/banner-1.jpg";
import banner2 from "/assets/banner/banner-2.jpg";
import banner3 from "/assets/banner/banner-3.jpg";

const slides = [
  {
    id: 1,
    image: banner1,
    title: "Efficient Comfort, Engineered for You",
    description:
      "Providing innovative HVAC solutions tailored to your needs, ensuring maximum comfort and energy savings for every project.",
  },
  {
    id: 2,
    image: banner2,
    title: "Revolutionizing Cooling, One Industry at a Time",
    description:
      "From commercial spaces to healthcare and residential buildings, we specialize in energy-efficient chiller systems designed for every industry.",
  },
  {
    id: 3,
    image: banner3,
    title: "Reliable HVAC Solutions, Anytime, Anywhere",
    description:
      "With 24/7 support, AMC services, and expertly engineered installations, we keep your environment comfortable and your systems running smoothly.",
  },
];

export function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Autoplay effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) =>
        prevSlide === slides.length - 1 ? 0 : prevSlide + 1
      );
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh]">
        <AnimatePresence>
          {slides.map(
            (slide, index) =>
              index === currentSlide && (
                <motion.div
                  key={slide.id}
                  className="absolute w-full h-full"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                >
                  <img
                    src={slide.image}
                    alt={`Slide ${slide.id}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-30 flex items-center justify-center lg:justify-start lg:pl-16">
                    <div className="w-full sm:w-2/3 md:w-1/2 lg:w-1/3 p-4 sm:p-6 md:p-8 bg-white bg-opacity-70 text-center lg:text-left rounded-lg mx-auto lg:mx-0">
                      <h2 className="font-custom-times-new-roman text-logo-blue text-lg sm:text-xl md:text-2xl font-semibold mb-4">
                        {slide.title}
                      </h2>
                      <p className="font-custom-open-sans text-custom-gray text-xs sm:text-sm md:text-base text-justify">
                        {slide.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute inset-0 flex justify-between items-center px-4">
        <button
          onClick={() =>
            setCurrentSlide((prevSlide) =>
              prevSlide === 0 ? slides.length - 1 : prevSlide - 1
            )
          }
          className="text-white text-2xl bg-black bg-opacity-50 rounded-full p-2"
        >
          ❮
        </button>
        <button
          onClick={() =>
            setCurrentSlide((prevSlide) =>
              prevSlide === slides.length - 1 ? 0 : prevSlide + 1
            )
          }
          className="text-white text-2xl bg-black bg-opacity-50 rounded-full p-2"
        >
          ❯
        </button>
      </div>
    </div>
  );
}
