import React from "react";
import Footer from "../../components/footer/Footer";
import Features from "../../components/features/Features";
import PageBanner from "../../components/banner/PageBanner";
import ProjectPhoto from "../../assets/img/Electromotor.jpg";
import Navbar from "../../components/navbar/Navbar";
import Rules from "./Rules";
import BackToTopButton from "../../components/button/BackToTopButton";
import { useNavigate } from "react-router-dom";
import GlobalFloatingActions from "../../components/button/GlobalFloatingActions";
import Bg from "../../assets/img/waves.webp";
import VideoSection from "../../components/video/VideoSection";

function Instruction() {
  

  return (
    <>
      <div
        className="bg-blue-50"
        style={{
          backgroundImage: `url(${Bg})`,

          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Navbar />
        <PageBanner
          title="قوانین و مقررات"
          description="«کولرت رو نو کن، بدون خرید کولر!»"
          backgroundImage={ProjectPhoto}
        />{" "}
       <Rules />
        <Footer />
        <BackToTopButton />
        <GlobalFloatingActions />
      </div>
    </>
  );
}

export default Instruction;
