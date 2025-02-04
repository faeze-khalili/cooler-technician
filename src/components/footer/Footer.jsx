import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-950 to-blue-900 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-right">
        
        {/* ستون اول: لوگو و توضیحات */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400">نام شرکت</h2>
          <p className="mt-2 text-gray-300">
            ارائه‌دهنده برترین خدمات هاستینگ و پشتیبانی 24/7 برای تجربه‌ای حرفه‌ای و مطمئن.
          </p>
        </div>

        {/* ستون دوم: منوی سایت */}
        <div>
          <h3 className="text-xl font-bold text-yellow-400">منوی سایت</h3>
          <ul className="mt-2 space-y-2">
            <li><a href="#" className="hover:text-yellow-300">صفحه اصلی</a></li>
            <li><a href="#" className="hover:text-yellow-300">خدمات</a></li>
            <li><a href="#" className="hover:text-yellow-300">درباره ما</a></li>
            <li><a href="#" className="hover:text-yellow-300">تماس با ما</a></li>
          </ul>
        </div>

        {/* ستون سوم: راه‌های ارتباطی */}
        <div>
          <h3 className="text-xl font-bold text-yellow-400">راه‌های تماس</h3>
          <ul className="mt-2 space-y-2">
            <li className="flex items-center justify-center md:justify-end space-x-reverse space-x-2">
              <FaPhoneAlt className="text-yellow-400" />
              <span>021 41948</span>
            </li>
            <li className="flex items-center justify-center md:justify-end space-x-reverse space-x-2">
              <FaEnvelope className="text-yellow-400" />
              <span>info@yourcompany.com</span>
            </li>
            <li className="flex items-center justify-center md:justify-end space-x-reverse space-x-2">
              <FaMapMarkerAlt className="text-yellow-400" />
              <span>تهران، خیابان مثال، پلاک 12</span>
            </li>
          </ul>
        </div>

      </div>

      {/* کپی‌رایت */}
      <div className="mt-8 text-center text-gray-400 border-t border-gray-600 pt-4 text-sm">
        تمامی حقوق محفوظ است © {new Date().getFullYear()} - نام شرکت
      </div>
    </footer>
  );
};

export default Footer;



