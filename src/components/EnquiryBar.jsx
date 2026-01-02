
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation

const EnquiryBar = () => {
  const navigate = useNavigate(); // Initialize navigate hook

  // Function to handle the button click
  const handleEnquireNowClick = () => {
    navigate("/inquiry-form"); // Navigate to the inquiry form page
  };

  return (
    <div className="bg-[#44B5D1] h-auto py-6 px-4 sm:py-8 sm:px-6 md:py-12 md:px-8 flex flex-col md:flex-row items-center justify-between">
      {/* Left Content */}
      <div className="text-white text-center md:text-left md:w-2/3 space-y-3 md:space-y-4">
        <p className="font-custom-times-new-roman text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-tight">
          Need some guidance with your interiors?
        </p>
        <p className="font-custom-open-sans text-sm sm:text-base md:text-lg">
          Solutions for cooling emergencies.
        </p>
      </div>

      {/* Right Button */}
      <div className="mt-4 md:mt-0 md:w-1/3 flex justify-center md:justify-end">
        <button
          onClick={handleEnquireNowClick} // Trigger navigation on button click
          className=" font-custom-times-new-roman bg-white text-[#44B5D1] px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 text-sm sm:text-base md:text-lg font-semibold rounded-lg hover:bg-[#44B5D1] hover:text-white hover:shadow-lg transition-all duration-300 w-full sm:w-auto"
        >
          Enquire Now
        </button>
      </div>
    </div>
  );
};

export default EnquiryBar;
