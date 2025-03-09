import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // اسکرول رو به بالا ببر
  }, [pathname]); // وقتی مسیر تغییر کرد، اجرا کن

  return null;
};

export default ScrollToTop;
