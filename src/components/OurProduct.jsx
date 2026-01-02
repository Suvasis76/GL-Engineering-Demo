

const OurProduct = () => {
  // Chiller product data
  const products = [
    {
      title: "Scroll Chiller (Air Cooled/Water Cooled)",
      description:
        "Highly efficient scroll chillers designed for reliable cooling performance in various applications.",
    },
    {
      title: "Screw Chiller (Air Cooled/Water Cooled)",
      description:
        "Robust and energy-efficient screw chillers suitable for industrial and commercial use.",
    },
    {
      title: "Centrifugal Chiller",
      description:
        "High-capacity centrifugal chillers providing excellent efficiency and cooling solutions.",
    },
    {
      title: "Low Temperature Chiller",
      description:
        "Specialized low-temperature chillers for critical cooling requirements in industrial applications.",
    },
    {
      title: "Rotary Screw Chiller",
      description:
        "Advanced rotary screw chillers delivering high efficiency and consistent cooling performance.",
    },
    {
      title: "Glycol Chiller",
      description:
        "Precision-engineered glycol chillers ideal for breweries, wineries, and other cooling applications.",
    },
    {
      title: "Medical Chiller",
      description:
        "Medical-grade chillers ensuring precise temperature control for healthcare and lab environments.",
    },
    {
      title: "Brine Chiller",
      description:
        "Reliable brine chillers designed for food processing and industrial refrigeration needs.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-200 py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 text-center mb-12 font-custom-times-new-roman">
        Our Products
      </h2>

      {/* Products List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white border border-gray-300 rounded-lg shadow-md p-6"
          >
            {/* Product Title */}
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 font-custom-times-new-roman">
              {product.title}
            </h3>
            {/* Product Description */}
            <p className="text-gray-600 mt-4 text-sm sm:text-base font-custom-open-sans">
              {product.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurProduct;
