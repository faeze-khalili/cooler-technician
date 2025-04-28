import React, { useState, useEffect } from "react";
import { TbAirConditioning } from "react-icons/tb";
import CountUp from "react-countup";
import "./coolerStyles.css";
import { FaTools, FaCheckCircle, FaPowerOff, FaFan } from "react-icons/fa";
import newcooler from "../../assets/img/newcooler.webp";
import oldcooler from "../../assets/img/oldcooler.webp";
import OldButtoms from "../../assets/img/Old-Buttoms.svg";
import Buttonnew from "../../assets/img/New-Buttoms.svg";

const MAX_WATER = 2000;
const MAX_ELECTRICITY = 2000;
const MAX_TEMP = 50;

const CoolerComparisonBanner = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [newCooler, setNewCooler] = useState({
    water: 0,
    electricity: 0,
    temp: 28,
  });
  const [oldCooler, setOldCooler] = useState({
    water: 0,
    electricity: 0,
    temp: 28,
  });
  const [newCoolerRunning, setNewCoolerRunning] = useState(false);
  const [oldCoolerRunning, setOldCoolerRunning] = useState(false);

  useEffect(() => {
    let newInterval, oldInterval;

    if (isRunning) {
      newInterval = setInterval(() => {
        setNewCooler((prev) => ({
          water: Math.min(prev.water + 1, MAX_WATER),
          electricity: Math.min(prev.electricity + 1, MAX_ELECTRICITY),
          temp: Math.max(prev.temp - 0.1, 16),
        }));
      }, 1000);

      oldInterval = setInterval(() => {
        setOldCooler((prev) => ({
          water: Math.min(prev.water + 3, MAX_WATER),
          electricity: Math.min(prev.electricity + 3, MAX_ELECTRICITY),
          temp: Math.min(prev.temp + 0.2, 28),
        }));
      }, 1000);
    }

    return () => {
      clearInterval(newInterval);
      clearInterval(oldInterval);
    };
  }, [isRunning]);

  const handleToggle = () => setIsRunning((prev) => !prev);

  const renderThermometer = (temp, type = "new") => {
    const heightPercent = ((MAX_TEMP - temp) / MAX_TEMP) * 100;
    const color = type === "new" ? "#1662a3" : "#902";

    return (
      <div className="flex flex-col items-center space-y-2">
        <div className="relative w-10 h-32 bg-gray-300 rounded-full overflow-hidden">
          <div
            className="absolute bottom-0 w-full rounded-full"
            style={{
              height: `${heightPercent}%`,
              backgroundColor: color,
              transition: "height 1s ease",
            }}
          />
        </div>
        <div className="text-center font-bold text-gray-700">
          {type === "new" ? "❄️" : "🔥"}{" "}
          <CountUp end={temp} decimals={1} duration={1} />
          °C
        </div>
      </div>
    );
  };

  const renderCounter = (label, value, max, color = "#ffffff") => {
    const percentage = Math.min((value / max) * 100, 100);
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-gray-700 font-semibold">{label}:</span>
          <div className="counter-box font-digital">
            <CountUp end={value} duration={1} separator="," />
          </div>
          {value >= max && (
            <FaCheckCircle
              className="text-secondary animate-ping-slow"
              size={20}
            />
          )}
        </div>
        <div className="w-full bg-gray-300 rounded-full h-2 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${percentage}%`, backgroundColor: color }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="mt-1 py-10 px-6 md:px-16 rounded-lg shadow-2xl max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
        🔍 مقایسه کولرهای نسل جدید و قدیم
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-right">
        {/* کولر جدید */}
        <div
          className={`bg-white p-6 rounded-xl border-4 transition-all duration-500 ${
            isRunning
              ? "border-secondary animate-gentle-wiggle"
              : "border-gray-300"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-secondary">کولر جدید</h3>
            {isRunning && (
              <FaFan className="text-secondary animate-spin" size={40} />
            )}
          </div>

          <div className="relative">
            <img
              src={newcooler}
              width={200}
              height={200}
              className="mx-auto"
              alt="کولر جدید"
            />
            <div className="absolute bottom-2 left-2">
              <img
                src={Buttonnew}
                alt="دکمه کولر جدید"
                className={`w-20 h-20 transition-all ${
                  isRunning ? "filter-green" : "filter-gray"
                }`}
              />
            </div>
          </div>

          <div className="flex  justify-between gap-4 items-center my-4">
            {renderThermometer(newCooler.temp, "new")}

            {/* <ul className="text-sm text-gray-700 mb-4 space-y-1">
              <li>✅ مصرف آب و برق کمتر</li>
              <li>✅ سرمای بیشتر</li>
              <li>✅ دمای یکنواخت با ترموستات</li>
            </ul> */}

            <div className="space-y-4 w-2/3 text-sm font-medium text-gray-800">
              {renderCounter("آب", newCooler.water, MAX_WATER, "#1662a3")}
              {renderCounter(
                "برق",
                newCooler.electricity,
                MAX_ELECTRICITY,
                "#1662a3"
              )}
            </div>
          </div>
        </div>

        {/* کولر قدیمی */}
        <div
          className={`bg-white p-6 rounded-xl border-4 transition-all duration-500 ${
            isRunning ? "border-red-400 animate-hard-wiggle" : "border-gray-300"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-red-700">کولر قدیمی</h3>
            {isRunning && (
              <FaFan className="text-red-500 animate-spin" size={40} />
            )}
          </div>
          <div className="relative">
            <img
              src={oldcooler}
              width={200}
              height={200}
              className="mx-auto"
              alt="کولر جدید"
            />
            <div className="absolute bottom-2 left-2">
              <img
                src={OldButtoms}
                alt="دکمه کولر قدیمی"
                className={`w-20 h-20 transition-all ${
                  isRunning ? "filter-green" : "filter-gray"
                }`}
              />
            </div>
          </div>

          <div className="flex justify-between gap-4 my-4">
            {renderThermometer(oldCooler.temp, "old")}

            {/* <ul className="text-sm text-gray-700 mb-4 space-y-1">
            <li>❌ مصرف بیشتر آب و برق</li>
            <li>❌ سرمای کمتر</li>
            <li>❌ پنل کنترل قدیمی</li>
          </ul> */}

            <div className="space-y-4 w-2/3 text-sm font-medium text-gray-900">
              {renderCounter("آب", oldCooler.water, MAX_WATER, "#902")}
              {renderCounter(
                "برق",
                oldCooler.electricity,
                MAX_ELECTRICITY,
                "#902"
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center flex justify-center">
        <button
          onClick={handleToggle}
          className={`flex items-center justify-center gap-2 px-10 py-3 rounded-full font-bold text-white text-lg shadow-xl transition-all ${
            isRunning
              ? "bg-red-600 hover:bg-red-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          <FaPowerOff size={22} className="text-white" />
          {isRunning ? "خاموش کردن کولرها" : "روشن کردن کولرها"}
        </button>
      </div>
    </div>
  );
};

export default CoolerComparisonBanner;
