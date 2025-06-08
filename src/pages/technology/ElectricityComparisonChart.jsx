import React from "react";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import BLDCEnergyChart from "./BLDCEnergyChart";
import Chart from "../../components/charts/chartMainPage/BldcComparisonChart";
import EnergyWaterComparisonTable from "./EnergyWaterComparisonTable";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

// --- مصرف برق ---
const electricityData = {
  labels: ["موتور القایی قدیمی", "موتور BLDC جدید"],
  datasets: [
    {
      label: "مصرف سالانه برق (kWh)",
      data: [2131, 1086],
      backgroundColor: ["#EF4444", "#00a491"],
      borderRadius: 8,
    },
  ],
};

// --- کنترل دما ---
const temperatureData = {
  labels: ["بدون کنترل هوشمند", "با کنترل هوشمند"],
  datasets: [
    {
      label: "زمان کارکرد موتور (ساعت/روز)",
      data: [12, 6],
      backgroundColor: ["#F59E0B", "#00a491"],
      borderRadius: 8,
    },
  ],
};

// --- کنترل دور موتور ---
const speedData = {
  labels: ["دور ثابت سنتی", "دور تطبیقی BLDC"],
  datasets: [
    {
      label: "توان مصرفی متوسط (وات)",
      data: [550, 280],
      backgroundColor: ["#3B82F6", "#00a491"],
      borderRadius: 8,
    },
  ],
};

const chartOptions = (title) => ({
  responsive: true,
  plugins: {
    legend: { display: true },
    title: {
      display: true,
      text: title,
      font: { size: 16 },
      color: "#1E3A8A",
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      title: { display: true, text: "مقدار", font: { size: 13 } },
    },
  },
});

const ElectricityComparisonChart = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="relative flex items-center my-5">
          <h3 className="relative text-lg lg:text-2xl px-8 py-4 shadow-lg font-bold text-blue-900 text-right rounded-lg">
دلایل کاهش مصرف برق در الکتروموتور های BLDC
          </h3>
          <div className="absolute h-16 right-0 w-2 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>
        </div>
        {/* توضیحات متنی */}
        <div className="bg-blue-50 border-r-4  p-6 rounded-xl shadow text-gray-700 text-justify leading-loose">
          <p className="mb-4">
            موتورهای جدید BLDC به میزان قابل توجهی مصرف انرژی الکتریکی را کاهش
            می‌دهند. بررسی‌های فنی این امر را ناشی از سه علت می‌داند:
          </p>
          <ul className="list-disc pr-6 space-y-3">
            <li>ساختار موتور بدون جاروبک با سیم‌پیچ ثابت و روتور مغناطیسی</li>
            <li>تنظیم دمای هوشمند به کمک ترموستات</li>
            <li>درایور هوشمند برای کنترل دقیق توان و جریان</li>
          </ul>
          <p className="mt-4">
            نمودارهای زیر بر اساس بررسی‌های فنی تهیه شده‌اند و کاهش ۵۰٪ مصرف برق
            پس از نصب موتورهای BLDC را تأیید می‌کنند.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
          {/* نمودار مصرف برق */}
          <div className=" p-6 rounded-xl shadow">
            <BLDCEnergyChart />
          </div>

          {/* نمودار کنترل دما */}
          {/* <div className="bg-gray-50 p-6 rounded-xl shadow">
            <Bar
              data={temperatureData}
              options={chartOptions("مقایسه دمای کارکرد موتور")}
            />
          </div>

          {/* نمودار دور موتور */}
          <div className=" p-6 rounded-xl shadow">
            <Chart />
          </div>
        </div>
        <div className="">
          <EnergyWaterComparisonTable />
        </div>

        {/* تحلیل نهایی */}
        <div className="bg-blue-50 border-r-4 p-6 rounded-xl shadow text-gray-700 text-justify leading-loose">
          <p className="mb-4">
            برچسب انرژی کولر آبی پس از تعویض موتور قدیمی با موتور جدید از G و F
            به ++A ارتقا خواهد یافت. در جدول بالا میزان مصرف برق یک کولر آبی با
            موتورهای قدیمی و جدید برای یک مصرف‌کننده عادی مقایسه شده است. میزان
            مصرف سالانه یک کولر آبی با موتور قدیمی القایی 2131 کیلووات ساعت بوده
            در حالی که میزان مصرف برق همین کولر با موتور BLDC حدود 1086 کیلووات
            ساعت در سال خواهد بود.
          </p>
          <p>
            اکنون اگر بخواهیم تاثیر فراگیر طرح تعویض را در سطح ملی بررسی کنیم،
            به چه نتیجه‌ای خواهیم رسید؟ بر اساس آمارها، میزان مصرف برق در
            سال‌های گذشته به طور متوسط ۷.۵٪ رشد داشته، در حالی که میانگین رشد
            ظرفیت عملی تولید سالانه تنها ۲.۳٪ بوده است. نتیجه این اختلاف، کمبود
            ۱۰٬۰۰۰ مگاواتی بین تولید و مصرف است که به آن ناترازی برق کشور گفته
            می‌شود.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ElectricityComparisonChart;
