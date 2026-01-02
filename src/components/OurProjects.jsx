import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; // Import framer-motion
import vrf from "../../public/assets/projects/VRF-Installation-Project.jpeg";
import duct from "../../public/assets/projects/Ductable-AC-Installation.webp";
export const OurProjects = () => {
  const navigate = useNavigate();

  const projects = [
    {
      title: "VRF Installation Project",
      description:
        "A VRF (Variable Refrigerant Flow) Installation Project involves setting up a highly efficient HVAC system that uses refrigerant as the cooling and heating medium. It is commonly used in commercial buildings, hotels, and large residential complexes.",
      image: vrf, // Replace with actual image URLs
    },
    {
      title: "Ductable AC  Installation",
      description:
        "A Ductable AC installation involves assessing the space, designing duct layouts, installing indoor/outdoor units, and connecting ducts for efficient airflow.",
      image: duct, // Replace with actual image URLs
    },
  ];

  const [currentProject, setCurrentProject] = useState(0);
  const [showFullText, setShowFullText] = useState(false);
  const [direction, setDirection] = useState("next"); // Keeps track of the direction (next or previous)

  const handleNext = () => {
    setDirection("next");
    setCurrentProject((prev) => (prev + 1) % projects.length);
    setShowFullText(false);
  };

  const handlePrevious = () => {
    setDirection("previous");
    setCurrentProject(
      (prev) => (prev - 1 + projects.length) % projects.length
    );
    setShowFullText(false);
  };

  const toggleFullText = () => {
    setShowFullText((prev) => !prev);
  };

  const handleNavigateToMoreProjects = () => {
    navigate("/our-projects");
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="text-center w-full max-w-6xl relative">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 font-custom-times-new-roman">
          Our Projects
        </h2>

        {/* Go to More Projects Text */}
        <div
          onClick={handleNavigateToMoreProjects}
          className="hidden sm:block absolute top-4 right-4 text-blue-500 cursor-pointer hover:text-blue-700 font-bold font-custom-times-new-roman underline"
        >
          View More
        </div>

        {/* For Smaller Screens */}
        <div
          onClick={handleNavigateToMoreProjects}
          className="block sm:hidden mb-6 text-blue-500 cursor-pointer hover:text-blue-700 font-bold font-custom-times-new-roman underline"
        >
          View More Projects
        </div>

        <div className="flex flex-col items-center justify-center w-full gap-6 md:gap-8">
          {/* Motion Container for Content and Image */}
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between w-full h-auto md:h-[400px] border border-gray-300 rounded-lg shadow-lg p-4 md:p-6"
            key={currentProject}
            initial={{ x: direction === "next" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: direction === "next" ? "-100%" : "100%" }}
            transition={{ duration: 0.5 }} // Transition duration for the sliding effect
          >
            {/* Content Section */}
            <div className="flex-1 max-w-md text-left flex flex-col justify-center mb-4 md:mb-0">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 font-custom-times-new-roman">
                {projects[currentProject].title}
              </h3>
              <p className="text-gray-600 mt-4 text-sm md:text-base font-custom-open-sans">
                {showFullText
                  ? projects[currentProject].description
                  : projects[currentProject].description.slice(0, 100) + "..."}
              </p>
              <span
                onClick={toggleFullText}
                className="mt-6 inline-block cursor-pointer text-blue-500 font-bold underline hover:text-blue-700 font-custom-open-sans"
              >
                {showFullText ? "Show Less" : "Know More"}
              </span>
            </div>

            {/* Image Section */}
            <div className="flex-1 flex items-center justify-center">
              <img
                src={projects[currentProject].image}
                alt={projects[currentProject].title}
                className="rounded-lg shadow-lg w-full max-w-[300px] h-auto md:w-[300px] md:h-[300px] object-cover font-custom-times-new-roman"
              />
            </div>
          </motion.div>

          {/* Arrow Buttons with Hover Effect using Framer Motion */}
          <div className="flex gap-4 mt-6 md:mt-8">
            <motion.button
              onClick={handlePrevious}
              className="text-gray-800 bg-gray-200 hover:bg-gray-300 px-3 py-2 rounded-full"
              whileHover={{ scale: 1.2, rotate: -10 }} // Apply scale and rotation on hover
              whileTap={{ scale: 0.9 }} // Apply scaling effect on tap
              transition={{ duration: 0.3 }} // Transition duration for smoothness
            >
              &#8592;
            </motion.button>
            <motion.button
              onClick={handleNext}
              className="text-gray-800 bg-gray-200 hover:bg-gray-300 px-3 py-2 rounded-full"
              whileHover={{ scale: 1.2, rotate: 10 }} // Apply scale and rotation on hover
              whileTap={{ scale: 0.9 }} // Apply scaling effect on tap
              transition={{ duration: 0.3 }} // Transition duration for smoothness
            >
              &#8594;
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};
