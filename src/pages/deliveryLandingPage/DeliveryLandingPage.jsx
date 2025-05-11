import React from "react";
import { Link } from "react-router-dom";
import { FaUserPlus, FaSignInAlt, FaHardHat, FaHome } from "react-icons/fa";
import logo from "../../assets/img/farsi.svg";
import Container from "../../components/container/Container";
import delivery from "../../assets/img/deliveryicon.png";

const DeliveryLandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e0f7f4] to-[#cfe8f6] flex flex-col">
      {/* Header Topbar */}
      <header className="w-full bg-white/60 backdrop-blur-md shadow-sm py-2">
        <Container>
          <div className="flex flex-row items-center justify-between px-2">
            {/* <div className="flex items-center gap-2 text-[#1662a3] font-bold text-xl">
              <FaHardHat size={24} />
              <span>DeliveryPanel</span>
            </div> */}
            {/* لوگو */}

            {/* لینک برگشت به خانه */}

                  <a href="/" className="hidden sm:flex items-center gap-2">
                    <img src={logo} alt="Logo" className="h-10 lg:h-10" />
                  </a>
                  <Link
                    to="/"
                    className="flex items-center gap-2 text-[#00a491] hover:text-[#00bfa6] transition text-base sm:text-lg"
                  >
                    <FaHome />
                    <span>صفحه اصلی</span>
                  </Link>
                  </div>
                </Container>
                </header>

                {/* Main content */}
      <main className="flex-grow flex items-center justify-center py-10 px-4">
        <Container>
          <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl px-6 sm:px-12 py-12 sm:py-16 max-w-4xl mx-auto text-center animate-fadeIn">
            {/* آیکن بالای کارت */}
            <div className="flex flex-col items-center justify-center mb-6">
              <div className=" text-white border-2 border-secondary rounded-full p-5 shadow-lg transform transition-transform hover:scale-105">
                <img
                  src={delivery}
                  alt="construction icon"
                  className="w-28 h-28"
                />
              </div>
            </div>

            {/* عنوان */}
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1662a3] mb-6 leading-tight tracking-tight">
              همکاری با ماموارن ارسال
            </h1>

            {/* توضیح */}
            <p className="text-base sm:text-lg text-gray-700 mb-10 leading-relaxed max-w-2xl mx-auto">
              ما به دنبال افراد توانمند، خلاق و باانگیزه هستیم تا در کنار هم
              خدماتی متمایز ارائه بدیم. اگر به توانایی‌های فنی خود ایمان دارید و
              می‌خواید در محیطی حرفه‌ای و رو به رشد فعالیت کنید، همین حالا به ما
              بپیوندید. با ثبت‌نام یا ورود به حساب کاربری خود، مسیر حرفه‌ای‌ت رو
              با ما شروع کن!
            </p>

            {/* دکمه‌ها */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
              {/* <Link
                to="/register"
                className="flex w-full sm:w-full items-center justify-center gap-2 bg-gradient-to-r from-[#00a491] to-[#00bfa6] text-white py-3 px-8 rounded-xl text-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <FaUserPlus />
                ثبت‌نام دلیوری
              </Link> */}

              <Link
                to="/loginD"
                className="flex w-full sm:w-full items-center justify-center gap-2 border-2 border-[#00a491] text-[#00a491] hover:bg-[#00a491] hover:text-white py-3 px-8 rounded-xl text-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <FaSignInAlt />
                ورود به پنل مامور ارسال
              </Link>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
};

export default DeliveryLandingPage;
