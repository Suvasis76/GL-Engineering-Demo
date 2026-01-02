

const spareParts = ["Compressor", "Condenser", "Evaporator", "PLC", "Dyer Filter"];

export const SparePartsList = () => {
  return (
    <div className="flex items-center justify-center mt-24 mb-24 px-4">
      <div className="text-center w-full max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          Our Spare List
        </h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-lg font-semibold text-gray-700">
          {spareParts.map((part, index) => (
            <li key={index} className="bg-white border border-gray-200 rounded-lg shadow-md p-4 text-center">
              {part}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
