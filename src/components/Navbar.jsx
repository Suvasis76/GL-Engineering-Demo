import { useState } from "react";
import { Navbar } from "@material-tailwind/react";
import { Link, useLocation } from "react-router-dom";
import logo from "/assets/logo/LOGO.png";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa"; // Importing phone and email icons

const MainNavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const getLinkClass = (path) => {
    const baseClass = "text-custom-gray hover:text-blue-500";
    const activeClass = location.pathname === path ? "text-blue-500 font-semibold" : "";
    return `${baseClass} ${activeClass}`;
  };

  return (
    <div className="w-full font-custom-open-sans sticky top-0 z-50">
      {/* Contact Info Navbar */}
      <Navbar className="min-w-full bg-nav-top-color rounded-none shadow-none">
        <div className="flex flex-col sm:flex-row items-center justify-between px-4 sm:px-8 py-2 lg:p-0">
          {/* Phone Number with React Icon */}
          <div className="inline-flex items-center space-x-2">
            <FaPhoneAlt className="text-white h-5" /> {/* React Phone Icon */}
            <a href="tel:+919748989652" className="font-custom-open-sans text-white sm:mb-0">
              +919748989652
            </a>
          </div>

          {/* Marquee with Blue Star Logo (Visible only on large screens and above) */}
          <div className="hidden lg:flex">
            <marquee  direction="left" className="whitespace-nowrap ml-20 mr-20">
              <span className="inline-flex items-center ml-2">
                Authorized Dealer of &nbsp;&nbsp;&nbsp;
                <img src="/assets/logo/blue_star.png" alt="Blue Star Logo" className="h-6" />
              </span>
              <span className="inline-flex items-center ml-5">|</span>
              <span className="inline-flex items-center ml-5">
                AN ISO CERTIFIED COMPANY - ISO No. 9001:2015
              </span>
            </marquee>
          </div>

          {/* Email with React Icon */}
          <div className="inline-flex items-center space-x-2">
            <FaEnvelope className="text-white h-5" /> {/* React Email Icon */}
            <a href="mailto:glengineering.org@gmail.com" className="font-custom-open-sans text-white">
              glengineering.org@gmail.com
            </a>
          </div>
        </div>
      </Navbar>

      {/* Main Navbar */}
      <Navbar className="min-w-full bg-white shadow-md rounded-none py-0">
        <div className="flex justify-between items-center w-full px-4 sm:px-8 py-3 lg:p-0">
          {/* Logo */}
          <div>
            <img src={logo} alt="Company Logo" className="h-12 w-auto" />
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex space-x-8 p-0">
            <Link to="/" className={getLinkClass("/")}>Home</Link>
            <Link to="/about-us" className={getLinkClass("/about-us")}>About Us</Link>
            <Link to="/our-products" className={getLinkClass("/our-products")}>Products</Link>
            <Link to="/our-projects" className={getLinkClass("/our-projects")}>Projects</Link>
            <Link to="/contact-us" className={getLinkClass("/contact-us")}>Contact Us</Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden">
            <button onClick={toggleMenu} className="text-custom-gray">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Links */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"} overflow-hidden bg-gray-100 p-4`}
        >
          <Link to="/" className="block py-2 text-custom-gray hover:text-blue-500" onClick={toggleMenu}>Home</Link>
          <Link to="/about-us" className="block py-2 text-custom-gray hover:text-blue-500" onClick={toggleMenu}>About Us</Link>
          <Link to="/our-products" className="block py-2 text-custom-gray hover:text-blue-500" onClick={toggleMenu}>Products</Link>
          <Link to="/our-projects" className="block py-2 text-custom-gray hover:text-blue-500" onClick={toggleMenu}>Projects</Link>
          <Link to="/contact-us" className="block py-2 text-custom-gray hover:text-blue-500" onClick={toggleMenu}>Contact Us</Link>
        </div>
      </Navbar>
    </div>
  );
};

export default MainNavBar;
