import React from "react";
import Footer from "../../components/footer/Footer";
import HeroSection from "../../components/heroSection/HeroSection";
import CountdownSection from "../../components/countdownSection/countdownSection";
import Features from "../../components/features/Features";
import Newsletter from "../../components/newsletter/Newsletter"; 
import Banner from "../../components/banner/Banner";
 function Home() {
   return (
    <>
    <Banner />
    <HeroSection />
    <CountdownSection />
    <Features />
    <Newsletter />
    <Footer />
  </>
   )
 }
 
 export default Home;