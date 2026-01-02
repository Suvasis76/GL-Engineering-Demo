import { useState, useEffect } from 'react';
import { AiOutlineArrowUp } from 'react-icons/ai'; // Import the arrow icon from react-icons

const MoveToTop = () => {
  // State to manage the visibility of the button
  const [isVisible, setIsVisible] = useState(false);

  // Check the scroll position
  const checkScrollTop = () => {
    if (window.scrollY > 100) {
      setIsVisible(true); // Show button if scroll is greater than 100px
    } else {
      setIsVisible(false); // Hide button if scroll is less than 100px
    }
  };

  // Scroll the page to the top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add event listener on scroll
  useEffect(() => {
    window.addEventListener('scroll', checkScrollTop);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('scroll', checkScrollTop);
    };
  }, []);

  return (
    <div
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 p-3 bg-blue-600 text-white rounded-full cursor-pointer transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      style={{
        transition: 'opacity 0.3s ease-in-out',
      }}
    >
      <AiOutlineArrowUp className="h-6 w-6" /> {/* Using React Icon for the arrow */}
    </div>
  );
};

export default MoveToTop;
