import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative mt-0 bg-gradient-to-r from-blue-950 to-blue-900 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-right">
        
        {/* ستون اول: معرفی شرکت */}
        <div className="glassmorphism p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold text-white">مای ویز</h2>
          <p className="mt-3 text-gray-300 leading-relaxed">
            با خدمات حرفه‌ای ما، عملکرد کولر خود را بهینه کنید و در مصرف آب و برق صرفه‌جویی کنید.
            با استفاده از جدیدترین فناوری‌ها، هزینه‌های خود را کاهش دهید و از هوای خنک‌تر لذت ببرید.
          </p>
        </div>

        {/* ستون دوم: منوی سریع */}
        <div className="glassmorphism p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-white">دسترسی سریع</h3>
          <ul className="mt-4 space-y-3">
            <li><a href="#" className="text-gray-300 hover:text-white transition">صفحه اصلی</a></li>
            <li><a href="#" className="text-gray-300 hover:text-white transition">خدمات</a></li>
            <li><a href="#" className="text-gray-300 hover:text-white transition">درباره ما</a></li>
            <li><a href="#" className="text-gray-300 hover:text-white transition">تماس با ما</a></li>
          </ul>
        </div>

        {/* ستون سوم: راه‌های ارتباطی */}
        <div className="glassmorphism p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-white">ارتباط با ما</h3>
          <ul className="mt-4 space-y-3">
            <li className="flex items-center justify-center md:justify-start space-x-reverse space-x-2 text-gray-300">
              <FaPhoneAlt className="text-white" />
              <span>021-123456789</span>
            </li>
            <li className="flex items-center justify-center md:justify-start space-x-reverse space-x-2 text-gray-300">
              <FaEnvelope className="text-white" />
              <span>info@myways.ir</span>
            </li>
            <li className="flex items-center justify-center md:justify-start space-x-reverse space-x-2 text-gray-300">
              <FaMapMarkerAlt className="text-white" />
              <span>تهران، خیابان نمونه، پلاک 12</span>
            </li>
          </ul>
        </div>

      </div>

      {/* بخش کپی‌رایت */}
      <div className="mt-10 text-center text-gray-400 border-t border-gray-700 pt-5 text-sm">
        © {new Date().getFullYear()} | تمامی حقوق برای <span className="text-white">مای ویز</span> محفوظ است.
      </div>
    </footer>
  );
};

export default Footer;




