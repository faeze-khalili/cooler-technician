import React, { useState, useEffect } from "react";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { useFormContext } from "../../context/FormContext";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";

const StepFive = ({ onNext, onPrevious }) => {
  const { formData, updateFormData } = useFormContext();
  const [regions, setRegions] = useState([]); // ✅ لیست مناطق از API
  const [selectedRegionIds, setSelectedRegionIds] = useState(
    formData.ServiceAreaIds || []
  ); // ✅ ذخیره فقط Id مناطق
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cachedRegions = localStorage.getItem("serviceAreas");
    if (cachedRegions) {
      setRegions(JSON.parse(cachedRegions));
      setLoading(false);
      return;
    }
    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");

    if (!token) {
      setError("❌ توکن یافت نشد، لطفاً دوباره وارد شوید.");
      setLoading(false);
      return;
    }

    // ✅ دریافت داده‌ها از API
    const fetchRegions = async () => {
      try {
        const response = await Api.get(
          `${API_BASE_URL}/Technician/service-area`,
          {
            headers: { Authorization: `Bearer ${token}` }, // ✅ حالا توکن مقداردهی شده
          }
        );
        if (response.data && response.data.serviceArea) {
          setRegions(response.data.serviceArea);
          localStorage.setItem(
            "serviceAreas",
            JSON.stringify(response.data.serviceArea)
          );
        } else {
          setError("مشکلی در دریافت اطلاعات پیش آمده است.");
        }
      } catch (err) {
        setError("❌ خطا در دریافت اطلاعات از سرور.");
      } finally {
        setLoading(false);
      }
    };

    fetchRegions();
  }, []);

  useEffect(() => {
    updateFormData("ServiceAreaIds", selectedRegionIds); // ✅ ذخیره Id مناطق در کانتکست
  }, [selectedRegionIds]);

  const handleRegionChange = (regionId) => {
    setSelectedRegionIds((prev) =>
      prev.includes(regionId)
        ? prev.filter((id) => id !== regionId)
        : [...prev, regionId]
    );
    setError(null);
  };

  const handleNext = () => {
    if (selectedRegionIds.length === 0) {
      setError("❌ لطفاً حداقل یک منطقه کاری را انتخاب کنید.");
      return;
    }
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-lg mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        <p className="text-center mb-4 text-gray-600">
          لطفاً مناطق کاری مورد نظر را انتخاب کنید:
        </p>

        {/* ✅ نمایش خطا */}
        {error && <p className="text-red-500 text-center mb-2">{error}</p>}

        {/* ✅ نمایش لودینگ هنگام دریافت داده‌ها */}
        {loading ? (
          <p className="text-center text-gray-500">در حال دریافت اطلاعات...</p>
        ) : (
          <div className="grid grid-cols-3 gap-2 p-3 border rounded-lg shadow-inner flex-grow overflow-y-auto">
            {regions.map(({ Id, Name }) => (
              <button
                key={Id}
                onClick={() => handleRegionChange(Id)}
                className={`p-2 text-sm font-medium text-center rounded transition-all ${
                  selectedRegionIds.includes(Id)
                    ? "bg-primary-blue text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {Name}
              </button>
            ))}
          </div>
        )}

        {/* دکمه‌های مرحله قبل و بعد */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
          {/* <Button
            type="button"
            onClick={onPrevious}
            className="rounded w-[45%] border-blue-600"
          >
            <FaArrowRight />
            مرحله قبل
          </Button> */}
          <Button onClick={handleNext} className="rounded w-full">
            مرحله بعدی <FaArrowLeft />
          </Button>
          <a
            onClick={onPrevious}
            role="button"
            className="rounded w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
          >
            <FaArrowRight />
            مرحله قبل
          </a>
        </div>
      </div>
    </div>
  );
};

export default StepFive;
