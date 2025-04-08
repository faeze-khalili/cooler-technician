import { Link } from "react-router-dom";
import { FaHome, FaExclamationTriangle } from "react-icons/fa";
import bannerImage from "../../assets/img/4044.webp";
import logo from "../../assets/img/farsi.svg";
const NotFound = () => {
  return (
    <div className="flex flex-col min-h-screen bg-blue-900 text-white">
      {/* 🔹 هدر */}
      <header className="py-4 bg-blue-800 text-center text-lg font-semibold shadow-md mx-auto w-full flex justify-center items-center">
        <Link to="/" className="hover:opacity-80 transition-opacity">
          <img
            src={logo}
            alt="Logo"
            className="h-12 w-auto sm:h-14 md:h-16 lg:h-19 object-contain"
            loading="lazy"
            width="196"
            height="66"
          />
        </Link>{" "}
      </header>

      {/* 🔹 محتوای اصلی */}
      <main className="flex flex-col items-center justify-center flex-grow text-center px-6 py-8">
        {/* 📌 آیکن هشدار 404 */}

        {/* 📌 تصویر 404 */}
        <img
          src={bannerImage}
          width="400"
          height="400"
          alt="صفحه پیدا نشد"
          className="w-full max-w-md mb-6"
          loading="lazy"
        />
        <FaExclamationTriangle className="text-secondary text-4xl mb-4" />

        {/* 📌 متن اصلی */}
        <h1 className="text-2xl font-bold py-4">صفحه‌ای که دنبالشی پیدا نشد!</h1>
        <p className="text-gray-300 mt-4 max-w-lg py-6">
          ممکنه لینک اشتباه باشه یا این صفحه حذف شده باشه. لطفاً برگرد به صفحه
          اصلی.
        </p>
        {/* 🔹 دکمه برگشت */}
        <Link
          to="/"
          className="mt-4 px-6 py-3 bg-white text-blue-900 rounded-full shadow-lg flex items-center gap-2 transition duration-300 hover:bg-gray-200 hover:scale-105"
        >
          <FaHome className="text-blue-900 text-lg" />
          برگشت به صفحه اصلی
        </Link>
      </main>

      {/* 🔹 فوتر */}
      <footer className="py-4 bg-blue-800 text-center text-sm text-gray-300">
        <p>&copy; 2025 تمامی حقوق محفوظ است.</p>
      </footer>
    </div>
  );
};

export default NotFound;
