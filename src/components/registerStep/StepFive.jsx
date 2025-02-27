import React, { useState, useEffect } from "react";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa"; // آیکون‌های فلش
import { useFormContext } from "../../context/FormContext"; // ✅ ایمپورت `useFormContext`

const regions = [
  "منطقه ۱", "منطقه ۲", "منطقه ۳", "منطقه ۴", "منطقه ۵", "منطقه ۶",
  "منطقه ۷", "منطقه ۸", "منطقه ۹", "منطقه ۱۰", "منطقه ۱۱", "منطقه ۱۲",
  "منطقه ۱۳", "منطقه ۱۴", "منطقه ۱۵", "منطقه ۱۶", "منطقه ۱۷", "منطقه ۱۸",
  "منطقه ۱۹", "منطقه ۲۰", "منطقه ۲۱", "منطقه ۲۲"
];

const StepFive = ({ onNext, onPrevious }) => {
  const { formData, updateFormData } = useFormContext(); // ✅ دریافت `formData` و `updateFormData`
  const [selectedRegions, setSelectedRegions] = useState(formData.regions || []);
  const [error, setError] = useState(null);

  useEffect(() => {
    updateFormData("regions", selectedRegions); // ✅ ارسال مقدار `regions` به `FormContext`
  }, [selectedRegions]); 

  const handleRegionChange = (region) => {
    setSelectedRegions((prev) =>
      prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region]
    );
    setError(null); // ✅ وقتی کاربر انتخاب کند، پیام خطا حذف شود
  };

  const handleNext = () => {
    if (selectedRegions.length === 0) {
      setError("❌ لطفاً حداقل یک منطقه کاری را انتخاب کنید.");
      return;
    }
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-md mx-auto shadow-md h-[80vh] flex flex-col">
      <p className="text-center mb-4 text-gray-600">لطفاً مناطق کاری مورد نظر را انتخاب کنید:</p>

      {/* ✅ نمایش خطا */}
      {error && <p className="text-red-500 text-center mb-2">{error}</p>}

      {/* بخش انتخاب مناطق با ارتفاع ثابت و اسکرول */}
      <div className="grid grid-cols-3 gap-2 p-3 border rounded-lg shadow-inner flex-grow overflow-y-auto max-h-[50vh]">
        {regions.map((region) => (
          <button
            key={region}
            onClick={() => handleRegionChange(region)}
            className={`p-2 text-sm font-medium text-center rounded transition-all ${
              selectedRegions.includes(region)
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {region}
          </button>
        ))}
      </div>

      {/* دکمه‌های مرحله قبل و بعد */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white p-4 flex justify-between gap-4">
        <Button type="button" onClick={onPrevious} className="rounded w-[45%]">
          <FaArrowRight />
          مرحله قبل
        </Button>
        <Button onClick={handleNext} className="rounded w-[45%]">
          مرحله بعدی <FaArrowLeft />
        </Button>
      </div>
    </div>
  );
};

export default StepFive;
