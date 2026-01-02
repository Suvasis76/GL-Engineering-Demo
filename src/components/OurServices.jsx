
import { FaTools, FaClock, FaCheckCircle, FaCogs } from "react-icons/fa";

const services = [
  {
    title: "AMC/CMC Services",
    description:
      "Comprehensive and Annual Maintenance contracts to ensure smooth and efficient operation of your machines.",
    icon: <FaTools className="text-4xl text-blue-500" />,
  },
  {
    title: "24-Hour Breakdown Services",
    description:
      "Prompt response to breakdown calls within 24 hours to minimize downtime and disruptions.",
    icon: <FaClock className="text-4xl text-blue-500" />,
  },
  {
    title: "Monthly Machine Check-ups",
    description:
      "Regular maintenance visits to inspect and ensure the optimal performance of your machinery.",
    icon: <FaCheckCircle className="text-4xl text-blue-500" />,
  },
  {
    title: "Availability of Spare Parts",
    description:
      "A complete range of spare parts readily available to support seamless repairs and maintenance.",
    icon: <FaCogs className="text-4xl text-blue-500" />,
  },
];

export const OurServices = () => {
  return (
    <div className="flex items-center justify-center mt-24 px-4">
      <div className="text-center w-full max-w-6xl relative">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          Our Services
        </h2>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center bg-white border border-gray-200 rounded-lg shadow-md p-6"
            >
              {/* Icon */}
              <div className="mb-4">{service.icon}</div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm text-center">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
