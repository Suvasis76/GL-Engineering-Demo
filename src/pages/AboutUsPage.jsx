
import image1 from "/assets/about/about-img-1.jpg";
import image2 from "/assets/about/about-img-2.jpg";
import image3 from "/assets/about/about-img-3.jpg";
import image5 from "/assets/about/about-img-5.jpg";
import Footer from "../components/Footer.jsx";

const AboutUsPage = () => {
  return (
    <>
      <div className="w-full bg-gray-50 py-12 px-6 sm:px-12 lg:px-24">
        <div className="flex flex-col lg:flex-row items-center lg:items-start">
          {/* About Text Section */}
          <div className="lg:w-1/2 w-full mb-8 lg:mb-0">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 font-custom-times-new-roman">
              About Us
            </h2>

            <p className="text-gray-600 leading-relaxed font-custom-open-sans text-justify py-6 lg:pr-[100px]">
              GL Engineering was established in 2017 with a vision to excel in
              the cooling systems industry. We began our journey by
              collaborating with small industries, steadily building our
              expertise and reputation. Through tireless efforts and
              perseverance, we overcame numerous challenges and earned the trust
              of esteemed brands like BLUE STAR LTD.
              <br />
              <br />
              Today, we pride ourselves on our ability to deliver high-quality
              solutions for a wide range of cooling systems, extending beyond
              our initial partnership with Blue Star. Our commitment to
              excellence, innovation, and customer satisfaction continues to
              drive our growth and success.
            </p>

            <p className="text-gray-600 leading-relaxed font-custom-open-sans text-justify py-6 lg:pr-[100px]">
              <b>IFS Code</b>: ICIC0000528
              <br />
              <b>GST No</b>: 19AASFG5455F1ZY
              <br />
              <b>IEC No</b>: AASFG5455
              <br />
              <b>MSME</b>: UDYAM-WB-04-0000293
              <br />
              <b>EPFO No</b>: WBDGP1823588000
              <br />
              <b>ESIC No</b>: 7400067846000099
            </p>
          </div>

          {/* Image Grid Section */}
          <div className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
            <div className="h-72">
              <img
                src={image1}
                alt="About Image 1"
                className="w-full h-full object-cover rounded-lg shadow-md"
                loading="lazy"
              />
            </div>
            <div className="h-72">
              <img
                src={image2}
                alt="About Image 2"
                className="w-full h-full object-cover rounded-lg shadow-md"
                loading="lazy"
              />
            </div>
            <div className="h-72">
              <img
                src={image3}
                alt="About Image 3"
                className="w-full h-full object-cover rounded-lg shadow-md"
                loading="lazy"
              />
            </div>
            <div className="h-72">
              <img
                src={image5}
                alt="About Image 5"
                className="w-full h-full object-cover rounded-lg shadow-md"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AboutUsPage;
