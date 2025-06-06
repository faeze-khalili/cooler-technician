
import React, { useState, useEffect } from "react";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { useFormContext } from "../../context/FormContext";
import { API_BASE_URL } from "../../services/Api";
import Api from "../../services/Api";
import { toast } from "react-toastify";


const StepFive = ({ onNext, onPrevious }) => {
  const { formData, updateFormData } = useFormContext();
  const [cities, setCities] = useState([]);
  const [regions, setRegions] = useState([]);
  const [selectedCityId, setSelectedCityId] = useState(formData.CityId || "");
  const [selectedRegionIds, setSelectedRegionIds] = useState(
    formData.ServiceAreaIds?.map(Number) || []
  );
    const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken");
    if (!token) {
      setError("❌ توکن یافت نشد، لطفاً دوباره وارد شوید.");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const response = await Api.get(`${API_BASE_URL}/Technician/cities-and-areas`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data) {
          setCities(response.data.cities || []);
          setRegions(response.data.serviceAreas || []);
        } else {
          setError("مشکلی در دریافت اطلاعات پیش آمده است.");
        }
      } catch (err) {
        setError("❌ خطا در دریافت اطلاعات از سرور.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCityChange = (e) => {
    const cityId = parseInt(e.target.value);
    setSelectedCityId(cityId);
    setSelectedRegionIds([]); // Reset selected areas when city changes
    setError(null);
  };

  const handleRegionChange = (regionId) => {
    const numericId = Number(regionId); // تبدیل به عدد
    setSelectedRegionIds((prev) =>
      prev.includes(numericId)
        ? prev.filter((id) => id !== numericId)
        : [...prev, numericId]
    );
    setError(null);
  };
  

  const handleNext = () => {
    if (!selectedCityId) {
      toast.error("❌ لطفاً ابتدا یک شهر را انتخاب کنید.");
      return;
    }
    if (selectedRegionIds.length === 0) {
      toast.error("❌ لطفاً حداقل یک منطقه کاری را انتخاب کنید.");
      return;
    }

    const selectedCity = cities.find((c) => c.Id === selectedCityId);
    const filteredRegions = regions.filter((r) => r.CityName === selectedCity?.Name);
    const selectedRegionNames = selectedRegionIds.map((id) => {
      return filteredRegions.find((area) => area.Id === id)?.Name;
    });

    // ذخیره اطلاعات کامل در context
    updateFormData("CityId", selectedCityId);
    updateFormData("CityName", selectedCity?.Name || "");
    updateFormData("ServiceAreaIds", selectedRegionIds);
    updateFormData("ServiceAreaNames", selectedRegionNames);

    onNext();
  };

  const selectedCity = cities.find((c) => c.Id === selectedCityId);
  const filteredRegions = regions.filter((r) => r.CityName === selectedCity?.Name);

  return (
    <div className="p-4 bg-white max-w-xl w-full mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        <p className="text-right text-primary-blue text-sm mb-4">
          لطفاً ابتدا شهر و سپس مناطق کاری مورد نظر را انتخاب کنید:
        </p>

        {error && <p className="text-red-500 text-center mb-3">{error}</p>}

        {loading ? (
          <p className="text-center text-gray-500">در حال دریافت اطلاعات...</p>
        ) : (
          <>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">انتخاب شهر:</label>
              <select
                value={selectedCityId || ""}
                onChange={handleCityChange}
                className="w-full border rounded-lg p-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-blue"
              >
                <option value="">-- انتخاب شهر --</option>
                {cities.map((city) => (
                  <option key={city.Id} value={city.Id}>
                    {city.Name}
                  </option>
                ))}
              </select>
            </div>

            {selectedCityId && (
              <>
                <label className="block text-gray-700 mb-2">مناطق کاری:</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 p-3 border rounded-lg shadow-inner">
                  {filteredRegions.map(({ Id, Name }) => (
                    <button
                      key={Id}
                      onClick={() => handleRegionChange(Id)}
                      className={`p-2 text-xs sm:text-sm font-medium text-center rounded-lg transition-all duration-200 ${
                        selectedRegionIds.includes(Id)
                          ? "bg-primary-blue text-white shadow"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {Name}
                    </button>
                  ))}
                </div>

                {selectedRegionIds.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {filteredRegions
                      .filter((r) => selectedRegionIds.includes(r.Id))
                      .map((r) => (
                        <span
                          key={r.Id}
                          className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs"
                        >
                          {r.Name}
                        </span>
                      ))}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>

      <div className="sticky bottom-0 left-0 right-0 bg-white border-t mt-4 pt-4 pb-4 px-4">
        <div className="flex flex-col gap-3 max-w-lg mx-auto">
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

