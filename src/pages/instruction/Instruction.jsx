import React from "react";
import Footer from "../../components/footer/Footer";
import Features from "../../components/features/Features";
import Banner from "../../components/banner/Banner";
import Navbar from "../../components/navbar/Navbar";

import BackToTopButton from "../../components/button/BackToTopButton";

import GlobalFloatingActions from "../../components/button/GlobalFloatingActions";
import Bg from "../../assets/img/waves.webp"; 
import VideoSection from "../../components/video/VideoSection";





function Instruction() {
  return (
    <>
      <div className="bg-blue-50"
       style={{ 
            backgroundImage: `url(${Bg})`,
            
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            
      
           }}>
        <Navbar />
        <Banner />
        <VideoSection />
        
        <Footer />
        <BackToTopButton />
        <GlobalFloatingActions />
      </div>
    </>
  );
}

export default Instruction;
