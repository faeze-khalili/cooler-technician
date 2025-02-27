import React from "react";
import Footer from "../../components/footer/Footer";
import HeroSection from "../../components/heroSection/HeroSection";
import CountdownSection from "../../components/countdownSection/countdownSection";
import Features from "../../components/features/Features";
import Banner from "../../components/banner/Banner";
import Navbar from "../../components/navbar/Navbar";
import ChartSection from "../../components/charts/chartMainPage/ChartSection";
import IconFeature from "../../components/IconFeature/IconFeature";
import PromoBanner from "../../components/banner/PromoBanner";
import CallBanner from "../../components/banner/CallBanner";
import CircleProgressSection from "../../components/circleProgressSection/CircleProgressSection"
import FAQSection from "../../components/FAQSection/FAQSection";
import repairman from "../../assets/img/repair1.webp";
import FeaturesSection1 from "../../components/features1/FeaturesSection1";

import { API_BASE_URL, Api } from "../../services/Api";



const faqsData = [
  { question: "چگونه کولر را نصب کنیم؟", answer: "برای نصب کولر، باید از یک تکنسین مجرب کمک بگیرید." },
  { question: "آیا کولرهای کم‌مصرف واقعاً مؤثرند؟", answer: "بله، این کولرها مصرف برق کمتری دارند و هزینه برق شما را کاهش می‌دهند." },
  { question: "گارانتی محصولات چگونه است؟", answer: "تمامی محصولات دارای ۲ سال گارانتی تعویض و ۵ سال خدمات پس از فروش هستند." },
];
const promoData = {
  title: "قبل از ثبت نام حتما مدارک مورد نیاز را آماده کنید",
  description: "مدارک لازم جهت ثبت نام نصابان و تکنسین‌های محترم شامل موارد زیر می‌باشد:",
  features: [
    "سفته الکترونیک",
    "تصویر مدارک",
    "گارانتی محصول",
    "انجام هماهنگی‌ها",
    "تجربه‌ای عالی",
  ],
  image: repairman,
  phone: "021-123456789",
};

function Home() {
  return (
    <>
      <div className="bg-blue-50">
        <Navbar />
        <Banner />
        
        <IconFeature />
        <FeaturesSection1 />

        <CircleProgressSection />
        <CallBanner />

        <ChartSection />
        <PromoBanner
        title={promoData.title}
        description={promoData.description}
        features={promoData.features}
        image={promoData.image}
        phone={promoData.phone}
      />
        <Features />
        <FAQSection faqs={faqsData} />
    
        <Footer />
      </div>
    </>
  );
}

export default Home;

// import { useEffect, useRef } from "react";
// import { Map } from "@neshan-maps-platform/ol";
// import NeshanMap from "@neshan-maps-platform/react-openlayers";

// function Home() {
//   const mapRef = useRef(null);

//   const onInit = (map) => {
//     map.setMapType("osm-bright");
//     map.switchTrafficLayer(true);
//   };

//   useEffect(() => {
//     if (mapRef.current?.map) {
//       mapRef.current.map.switchTrafficLayer(true);
//       mapRef.current.map.setMapType("standard-night");
//     }
//   }, []);

//   return (
//     <div style={{ width: "100vh" }}>
//       {/* نقشه اول */}
//       <NeshanMap
//         mapKey="service.53fddd7cecd5488dad96cd4ca462e0ee"
//         defaultType="neshan"
//         center={{ latitude: 35.7665394, longitude: 51.4749824 }}
//         style={{ height: "48vh", width: "100%" }}
//         onInit={onInit}
//         zoom={13}
//         traffic={false}
//         poi={false}
//       ></NeshanMap>

//       <hr />

//       {/* نقشه دوم */}
//       <NeshanMap
//         ref={mapRef}
//         mapKey="web.88f76a585ca84997b043dcd4f995e503"
//         defaultType="dreamy"
//         style={{ height: "48vh", width: "100%" }}
//         traffic={false}
//         poi={false}
//       ></NeshanMap>
//     </div>
//   );
// }

// export default Home;
