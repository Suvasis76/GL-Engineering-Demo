import { motion } from "framer-motion";


const OurClients = () => {
  // Generate image paths dynamically from 1 to 31
  const logos = Array.from({ length: 31 }, (_, i) => `/assets/clients/img${i + 1}.png`);

  return (
    <div className="text-center pt-12">
      {/* Title */}
      <h2 className="text-4xl font-bold text-gray-800 mb-8 font-custom-times-new-roman">
        Our Clients
      </h2>

      {/* Logo Carousel */}
      <div className="w-full h-[200px] bg-gray-100 overflow-hidden relative">
        <motion.div
          className="flex items-center h-full"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            duration: 25, // Adjust speed as needed
            ease: "linear",
          }}
          style={{ display: "flex", whiteSpace: "nowrap" }}
        >
          {/* Duplicate logos for seamless looping effect */}
          {[...logos, ...logos].map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Client Logo ${index + 1}`}
              className="h-24 mx-4 object-contain"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default OurClients;
