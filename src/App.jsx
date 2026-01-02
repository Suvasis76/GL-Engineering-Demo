import { BrowserRouter as Router, Routes, Route,Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import AboutUsPage from "./pages/AboutUsPage.jsx";
import Navbar from "./components/Navbar.jsx";
import EnquiryFormPage from "./pages/EnquiryFormPage.jsx";
import ContactUsPage from "./pages/ContactUsPage.jsx";
import { OurProjectsPage } from "./pages/OurProjectsPage.jsx";
import OurProductsPage from "./pages/OurProductsPage.jsx";


const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/enquiry-form" element={<EnquiryFormPage />} />
        <Route path="/contact-us" element={<ContactUsPage />} />
        <Route path="/our-projects" element={<OurProjectsPage />} />
        <Route path="/our-products" element={<OurProductsPage />} />
        <Route path="/inquiry-form" element={<EnquiryFormPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;