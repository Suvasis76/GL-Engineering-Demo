
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#232932] text-white py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Footer Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Content Section */}
          <div>
            <p className="text-sm sm:text-base leading-relaxed mb-4 lg:text-justify font-custom-open-sans">
              GL Engineering | Established 2017 Delivering excellence in cooling
              systems with a commitment to innovation and customer satisfaction.
              Trusted by industry leaders like Blue Star Ltd.
              <br />
              IFS Code: ICIC0000528 | GST No: 19AASFG5455F1ZY | IEC No: AASFG5455 |
              MSME: UDYAM-WB-04-0000293 | EPFO No: WBDGP1823588000 |
              ESIC No: 7400067846000099
            </p>
          </div>

          {/* Links Section */}
          <div className="md:pl-16">
            <h3 className="text-base sm:text-lg font-semibold mb-4 font-custom-times-new-roman">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="font-custom-open-sans hover:underline text-sm sm:text-base">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="font-custom-open-sans hover:underline text-sm sm:text-base">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/our-projects" className="font-custom-open-sans hover:underline text-sm sm:text-base">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/our-products" className="font-custom-open-sans hover:underline text-sm sm:text-base">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="font-custom-open-sans hover:underline text-sm sm:text-base">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="font-custom-times-new-roman text-base sm:text-lg font-semibold mb-4">
              Contact Us
            </h3>
            <p className="font-custom-open-sans text-sm sm:text-base mb-2">
              Phone: <a href="tel:+919748989652" className="hover:underline">+917003188824</a>
            </p>
            <p className="font-custom-open-sans text-sm sm:text-base mb-4">
              Email: <a href="mailto:glengineering.org@gmail.com" className="hover:underline">glengineering.org@gmail.com</a>
            </p>

            {/* Social Media Icons */}
            <div className="flex space-x-2 sm:space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-blue-600"
              >
                <FaFacebook className="text-xl sm:text-2xl" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="hover:text-blue-400"
              >
                <FaTwitter className="text-xl sm:text-2xl" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-blue-700"
              >
                <FaLinkedin className="text-xl sm:text-2xl" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-pink-600"
              >
                <FaInstagram className="text-xl sm:text-2xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-700 mt-8 pt-4 text-center">
          <p className="text-sm font-custom-open-sans">
            © {new Date().getFullYear()} GL Engineering. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
