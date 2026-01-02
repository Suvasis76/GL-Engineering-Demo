
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa"; // Importing icons from react-icons
import Footer from "../components/Footer.jsx";

const ContactUsPage = () => {
  return (
    <>
      <div className="bg-gray-50 py-12 px-6 sm:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          {/* Page Title */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 text-center mb-6 font-custom-times-new-roman">
            Contact Us
          </h1>
          <p className="text-gray-600 text-center mb-6 text-sm sm:text-base font-custom-open-sans">
            We&apos;d love to hear from you! Here are our contact details and ways to get in touch.
          </p>

          {/* Contact Information and Location Section */}
          <div className="sm:grid sm:grid-cols-2 sm:gap-8 lg:gap-16">
            {/* Our Contact Information Section */}
            <div className="space-y-6 mb-8 sm:mb-0">
              <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4 font-custom-times-new-roman">
                Our Contact Information
              </h2>
              <p className="text-gray-600 font-custom-open-sans">
                <strong>Phone (Sales):</strong> +91 7003188824
              </p>
              <p className="text-gray-600 font-custom-open-sans">
                <strong>Phone (Service):</strong> +91 7604007146
              </p>
              <p className="text-gray-600 font-custom-open-sans">
                <strong>G L Engineering Office:</strong> +91 9748989652 / 53
              </p>
              <p className="text-gray-600 font-custom-open-sans">
                <strong>Email:</strong> glengineering.org@gmail.com
              </p>
              <p className="text-gray-600 font-custom-open-sans">
                <strong>GST No:</strong> 19AASFG5455F1ZY
              </p>
              <p className="text-gray-600 font-custom-open-sans">
                <strong>Business Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM
              </p>
            </div>

            {/* Our Location and Follow Us Section */}
            <div className="space-y-6">
              {/* Location Section */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4 font-custom-times-new-roman">
                  Our Locations
                </h2>
                <div className="space-y-4">
                  <p className="text-gray-600 font-custom-open-sans">
                    <strong>Suri Office:</strong> Rabindra Pally Dubrajpur Road, Suri - Birbhum, Pin Code: 731101
                  </p>
                  <a
                    href="https://www.google.com/maps?q=Rabindra+Pally+DUBRAJPUR+ROAD,+SURI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline font-custom-times-new-roman"
                  >
                    View on Google Maps
                  </a>
                  <p className="text-gray-600 font-custom-open-sans">
                    <strong>Kolkata Office:</strong> 171, Rabindra Nagar, Dankuni, Hooghly - 712311 (WB) India
                  </p>
                  <a
                    href="https://www.google.com/maps?q=171,+Rabindra+Nagar,+Dankuni,+Hooghly"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline font-custom-times-new-roman"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>

              {/* Follow Us Section */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4 font-custom-times-new-roman">
                  Follow Us
                </h2>
                <div className="flex space-x-6 justify-center sm:justify-start">
                  {/* Social Media Icons with Links */}
                  <a
                    href="https://facebook.com/yourcompany"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-3xl transition-all duration-300"
                  >
                    <FaFacebook />
                  </a>
                  <a
                    href="https://twitter.com/yourcompany"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-600 text-3xl transition-all duration-300"
                  >
                    <FaTwitter />
                  </a>
                  <a
                    href="https://instagram.com/yourcompany"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-600 hover:text-pink-800 text-3xl transition-all duration-300"
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="https://linkedin.com/company/yourcompany"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 hover:text-blue-900 text-3xl transition-all duration-300"
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form Redirection */}
          <div className="mt-12 text-center">
            <a
              href="/inquiry-form"
              className="inline-block bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 text-base sm:text-lg font-custom-times-new-roman"
            >
              Go to Inquiry Form
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactUsPage;
