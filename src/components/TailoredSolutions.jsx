// import commercial_img from "assert";
import commercial_img from "/assets/office_env/commercial.jpg";
import hospitality_img from "/assets/office_env/hospitality.jpg";
import healthcare_img from "/assets/office_env/healthcare.jpg";
import residential_img from "/assets/office_env/residential.jpg";
import educational_img from "/assets/office_env/educational.jpg";

const TailoredSolutions = () => {
  const industries = [
    {
      title: "Commercial",
      description:
        "Energy-efficient solutions for commercial buildings using cutting-edge chiller technology.",
      image: `${commercial_img}`,
    },
    {
      title: "Hospitality",
      description:
        "Reliable cooling and heating systems for hotels and resorts.",
      image: `${hospitality_img}`,
    },
    {
      title: "Healthcare",
      description:
        "Chillers that ensure precise climate control for hospitals and clinics.",
      image: `${healthcare_img}`,
    },
    {
      title: "Residential",
      description:
        "Energy-efficient chiller systems tailored for residential properties.",
      image: `${residential_img}`,
    },
    {
      title: "Education",
      description:
        "Reliable cooling and heating solutions for educational institutions.",
      image: `${educational_img}`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#001331] py-12 px-4">
      <h2 className="text-4xl text-center text-white font-bold mb-6 font-custom-times-new-roman">
        Tailored Solutions for Various Industries
      </h2>
      <p className="text-center text-white mb-12 font-custom-open-sans text-base">
      At GL Engineering, Our chillers are engineered with leading technologies to provide energy efficient process and comfort cooling and heating that you can rely on.
      </p>
      {/* First Row (3 Cards) */}
      <div className="flex flex-wrap justify-center gap-8">
        {industries.slice(0, 3).map((industry, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-lg shadow-lg text-center flex flex-col justify-between h-[450px] w-[380px] hover:shadow-xl transition duration-300"
          >
            <div className="mb-6">
              <img
                src={industry.image}
                alt={industry.title}
                className="w-full h-[250px] object-cover rounded-lg font-custom-times-new-roman"
              />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 font-custom-times-new-roman">
              {industry.title}
            </h3>
            <p className="text-gray-600 font-custom-open-sans">{industry.description}</p>
          </div>
        ))}
      </div>

      {/* Second Row (2 Cards) */}
      <div className="flex flex-wrap justify-center gap-8 mt-8">
        {industries.slice(3, 5).map((industry, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-lg shadow-lg text-center flex flex-col justify-between h-[450px] w-[380px] hover:shadow-xl transition duration-300"
          >
            <div className="mb-6">
              <img
                src={industry.image}
                alt={industry.title}
                className="w-full h-[250px] object-cover rounded-lg font-custom-times-new-roman"
              />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb- font-custom-times-new-roman">
              {industry.title}
            </h3>
            <p className="text-gray-600 font-custom-open-sans">{industry.description}</p>
          </div>
        ))}
      </div>
      <p className="text-center text-white mt-12 font-custom-open-sans text-base text-xl">We provide Installation  Project job and Service</p>
    </div>
  );
};

export default TailoredSolutions;
