import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaTelegramPlane,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import {
  FaHome,
  FaProjectDiagram,
  FaInfoCircle,
  FaQuestionCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import logoarj from "../../assets/img/arjlogo.png";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const currentYear = new Date().getFullYear();
  const links = [
    { label: "صفحه اصلی", path: "/", icon: <FaHome /> },
    { label: "معرفی طرح", path: "/projects", icon: <FaProjectDiagram /> },
    { label: "درباره ارج", path: "/about", icon: <FaInfoCircle /> },
    { label: "سوالات متداول", path: "/faq", icon: <FaQuestionCircle /> },
  ];

  return (
    <div className="relative mt-8">
      {/* موج بالا */}
      <div className="absolute top-[-80px] left-0 w-full overflow-hidden leading-[0] z-0">
        <svg
          className="relative block w-full h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path
            fill="#172554"
            d="M0,0L60,5.3C120,11,240,21,360,26.7C480,32,600,32,720,32C840,32,960,32,1080,26.7C1200,21,1320,11,1380,5.3L1440,0V100H1380C1320,100,1200,100,1080,100C960,100,840,100,720,100C600,100,480,100,360,100C240,100,120,100,60,100H0Z"
          ></path>
        </svg>
      </div>

      {/* دکمه تماس سریع */}
      <a
        href="tel:02144565496"
        className="absolute left-1/2 top-[-30px] transform -translate-x-1/2 z-10"
      >
        <button className="bg-white text-blue-900 font-semibold flex items-center gap-2 px-5 py-3 rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition">
          <FaPhoneAlt />
          تماس سریع
        </button>
      </a>

      {/* فوتر اصلی */}
      <footer className="bg-blue-950 text-white py-20 px-6 relative z-0">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center md:text-right">
          {/* معرفی */}
          <div
            className="bg-white/5 backdrop-blur-lg p-6 rounded-xl shadow-md border border-white/10"
            data-aos="fade-up"
          >
            <div className="flex flex-row">
              <img src={logoarj} alt="logo arj"
              className="w-16 h-auto" />
              <h2 className="text-2xl font-bold text-white">شرکت ارج</h2>
            </div>
            <p className="mt-4 text-gray-300 leading-loose text-sm">
              هموطن عزیز، از اعتماد شما صمیمانه سپاسگزاریم و مایه‌ افتخار ماست
              که با ارائه‌ خدمات حرفه‌ای و بهره‌گیری از فناوری‌های روز، در
              بهینه‌سازی عملکرد کولر آبی شما نقش کوچکی ایفا کنیم.
            </p>
          </div>

          {/* منو سریع */}
          <div
            className="bg-white/5 backdrop-blur-lg p-6 rounded-xl shadow-md border border-white/10"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h3 className="text-xl font-semibold text-white mb-4">
              دسترسی سریع
            </h3>
            <ul className="space-y-3 text-sm">
              {links.map(({ label, path, icon }, i) => (
                <li key={i} className="flex items-center gap-2  justify-center md:justify-start">
                  <span className="bg-blue-800 p-2 rounded-full">{icon}</span>

                  <Link
                    to={path}
                    className="text-gray-300 hover:text-white transition"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* تماس با ما */}
          <div
            className="bg-white/5 backdrop-blur-lg p-6 rounded-xl shadow-md border border-white/10"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <h3 className="text-xl font-semibold text-white mb-4">
              ارتباط با ما
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center space-x-reverse space-x-2 justify-center md:justify-start text-gray-300">
                <span className="bg-blue-800 p-2 rounded-full">
                  <FaPhoneAlt />
                </span>
                <span>021-44565495</span>
              </li>
              <li className="flex items-center space-x-reverse space-x-2 justify-center md:justify-start text-gray-300">
                <span className="bg-blue-800 p-2 rounded-full">
                  <FaEnvelope />
                </span>
                <span>info@noavar-tadbir.ir</span>
              </li>
              <li className="flex items-center space-x-reverse space-x-2 justify-center md:justify-start text-gray-300">
                <span className="bg-blue-800 p-2 rounded-full">
                  <FaMapMarkerAlt />
                </span>
                <span>
                شهرک فرهنگیان-آزادی - خیابان ش مصطفی خمینی - بزرگراه امیر سر لشگر ش حسین لشگری - صنعتی ارج                </span>
              </li>
            </ul>
          </div>

          {/* مجوزها */}
          <div
            className="bg-white/5 backdrop-blur-lg p-6 rounded-xl shadow-md border border-white/10"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <h3 className="text-xl font-semibold text-white mb-4">مجوزها</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                {/* <a href="https://trustseal.enamad.ir/Verify.aspx?id=YOUR_ID&p=YOUR_CODE" target="_blank" rel="noopener noreferrer">
                  <img src="/images/enamad.png" alt="اینماد" className="mx-auto md:mx-0 w-24 h-auto" />
                </a> */}
                <a
                  referrerPolicy="origin"
                  target="_blank"
                  href="https://trustseal.enamad.ir/?id=612712&Code=BVKvfh8kPYk9FdyRuuTlIkqZVqHZyraa"
                  rel="nofollow"
                >
                  <img
                    referrerPolicy="origin"
                    src="https://trustseal.enamad.ir/logo.aspx?id=612712&Code=BVKvfh8kPYk9FdyRuuTlIkqZVqHZyraa"
                    alt="نماد اعتماد الکترونیکی"
                    style={{
                      cursor: "pointer",
                      width: "100px",
                      height: "auto",
                    }}
                  />
                </a>
              </li>
              <li>تحت نظارت سازمان حمایت مصرف‌کنندگان</li>
            </ul>
          </div>
        </div>

        {/* کپی‌رایت و شبکه‌های اجتماعی */}
        <div className="mt-10 border-t border-white/20 pt-6 text-center text-gray-400 text-xs">
          <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6">
            <p>
              © {currentYear} | تمامی حقوق برای{" "}
              <span className="text-white font-semibold">شرکت نوآور تدبیر</span>{" "}
              محفوظ است.
            </p>
            <div className="flex items-center space-x-reverse space-x-4 mt-4 md:mt-0">
              <a
                href="https://instagram.com"
                target="_blank"
                className="text-gray-300 hover:text-white"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                className="text-gray-300 hover:text-white"
              >
                <FaTelegramPlane size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                className="text-gray-300 hover:text-white"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
