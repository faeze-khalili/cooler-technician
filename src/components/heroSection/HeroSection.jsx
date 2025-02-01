import React from "react";
import Container from "../container/Container";
import ButtonCom from "../button/ButtonCom";
import { FaBookReader } from "react-icons/fa";
// import background1 from "../../assets/img/back2.png";
import repair from "../../assets/img/repair.png";

const HeroSection = () => {
  return (
    <>
      <section
        className=" flex items-center justify-center py-12 px-4 text-center bg-cover"
        // style={{ backgroundImage: `url(${background1})` , opacity: 50}}
      >
        <Container>
          <div className="max-w-4xl mx-auto">
            <img src={repair} alt="Idea" className="w-32 mx-auto" />
            <h1 className="text-4xl font-bold text-primary mt-6">
              ایده‌پردازی و سرمایه‌گذاری
            </h1>
            <p className="text-gray-600 mt-4">
              رویداد اشتراک‌گذاری تجربیات و چالش‌های فناوری ایران
            </p>
            <ButtonCom className="m-4 mx-auto">
              <FaBookReader className="text-lg hover:text-secondary" />

              <span>مطالعه بیشتر</span>
            </ButtonCom>
          </div>
        </Container>
      </section>
    </>
  );
};

export default HeroSection;
