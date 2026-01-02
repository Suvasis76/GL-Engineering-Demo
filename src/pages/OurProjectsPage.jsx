// import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer.jsx";

export const OurProjectsPage = () => {
  const galleryImages = Array.from(
    { length: 31 },
    (_, i) => `/assets/work/work-${i + 1}.jpeg`
  );

  return (
    <>
      <div className="min-h-screen bg-gray-200 py-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 text-center mb-12 font-custom-times-new-roman">
          Our Project Works
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="bg-white border border-gray-300 rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={image}
                alt={`Work Image ${index + 1}`}
                className="w-full h-64 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};
