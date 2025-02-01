import React from "react";
import Footer from "../../components/footer/Footer";
import HeroSection from "../../components/heroSection/HeroSection";
import CountdownSection from "../../components/countdownSection/countdownSection";
import Features from "../../components/features/Features";
import Newsletter from "../../components/newsletter/Newsletter";
import Banner from "../../components/banner/Banner";
import Navbar from "../../components/navbar/Navbar";
import ChartSection from "../../components/charts/chartMainPage/ChartSection";

function Home() {
  return (
    <>
      <Navbar />
      <Banner />

      <Features />
      <ChartSection />

      <HeroSection />
      <CountdownSection />
      <Footer />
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
