import React from "react";
import { FaBolt, FaVolumeDown, FaClock } from "react-icons/fa";
import EcoolAdvantages from "./EcoolAdvantages";
import MotorComparison from "./MotorComparison";
import ElectricityComparisonChart from "./ElectricityComparisonChart";
import SavingStats from "./SavingStats";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";
import PageBanner from "../../components/banner/PageBanner";
import Header from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import Container from "../../components/container/Container";
import GlobalFloatingActions from "../../components/button/GlobalFloatingActions";
import BackToTopButton from "../../components/button/BackToTopButton";
import ElectroPhoto from "../../assets/img/Electromotor.jpg";

const TechnologyIntro = () => {
  const chartData = {
    labels: ["مصرف انرژی", "صدای تولیدی", "عمر مفید"],
    datasets: [
      {
        label: "موتورهای سنتی",
        data: [100, 80, 60],
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
      {
        label: "موتورهای BLDC",
        data: [40, 20, 90],
        backgroundColor: "rgba(54, 162, 235, 0.5)",
      },
    ],
  };

  return (
    <>
      <Header />
      <div className="bg-blue-50 min-h-screen">
        <PageBanner
          title="آشنایی با فناوری‌ جدید الکتروموتور کولر آبی"
          description="موتورهای بدون جاروبک، نسل جدید موتور های الکتریکی"
          backgroundImage={ElectroPhoto}
        />

        <Container>
          <section className="py-12 px-4">
            <div className="max-w-7xl mx-auto">
              {/* معرفی فناوری */}
              <MotorComparison />

              <EcoolAdvantages />
              <ElectricityComparisonChart />
              {/* <SavingStats /> */}
            </div>
          </section>
        </Container>
      </div>
      <Footer />
      <BackToTopButton />
      <GlobalFloatingActions />
    </>
  );
};

export default TechnologyIntro;
