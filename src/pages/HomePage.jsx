import { Banner } from "../components/Banner.jsx";
import AboutUs from "../components/AboutUs.jsx";
import OurClients from "../components/OurClients.jsx";
import Footer from "../components/Footer.jsx";
import EnquiryBar from "../components/EnquiryBar.jsx";
import { OurProjects } from "../components/OurProjects.jsx";
import OurProduct from "../components/OurProduct.jsx";
import TailoredSolutions from "../components/TailoredSolutions.jsx";
import {OurServices} from "../components/OurServices.jsx";
import MoveToTop from "../components/MoveToTop.jsx";
import {SparePartsList} from "../components/SparePartsList.jsx";

const HomePage = () => {
  return (
    <>
      <div className="overflow-hidden">
        <Banner />
        <AboutUs />
        <OurClients />
        <TailoredSolutions />
        <OurServices />
        <SparePartsList />
        <OurProduct />
        <OurProjects />
        <EnquiryBar />
        <Footer />
      </div>
      <MoveToTop />
    </>
  );
};

export default HomePage;
