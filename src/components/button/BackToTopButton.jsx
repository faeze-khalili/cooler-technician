import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa"; // 🚀 آیکن برگشت به بالا

const BackToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    visible && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-4 left-4 bg-blue-900 text-white p-6 rounded-full shadow-lg transition-transform duration-300 hover:scale-110 hover:bg-blue-700 opacity-80 hover:opacity-100 flex items-center justify-center"
      >
        <FaArrowUp className="w-5 h-5" /> {/* 🎯 استفاده از آیکن react-icons */}
      </button>
    )
  );
};

export default BackToTopButton;
