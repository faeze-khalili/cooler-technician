import React from "react";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import HeroSection from "../../components/heroSection/HeroSection";
import CountdownSection from "../../components/countdownSection/countdownSection";
import Features from "../../components/features/Features";
import Newsletter from "../../components/newsletter/Newsletter"; 
 function Home() {
   return (
    <>
    <Navbar />
    <HeroSection />
    <CountdownSection />
    <Features />
    <Newsletter />
    <Footer />
  </>
   )
 }
 
 export default Home;