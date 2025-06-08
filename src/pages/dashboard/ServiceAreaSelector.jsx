import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchServiceAreaList,
  addServiceArea,
  deleteServiceArea,
  clearServiceAreaMessage 
} from "../../redux/slices/serviceAreaSlice";
import { fetchTechnicianProfile } from "../../redux/slices/profileSlice";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

const ServiceAreaSelector = () => {
  const dispatch = useDispatch();

  const {
    cities,
    areas: serviceAreas,
    loading,
    error,
    message,
  } = useSelector((state) => state.serviceArea);
  const {
    data: profileData,
    loading: profileLoading,
    error: profileError,
  } = useSelector((state) => state.profile);
  const token = useSelector((state) => state.auth.token);

  const [selectedCityName, setSelectedCityName] = useState("");
  const [selectedAreas, setSelectedAreas] = useState([]);

  useEffect(() => {
    dispatch(fetchServiceAreaList());
  }, [dispatch]);

 useEffect(() => {
  if (error) {
    showToastOnce(
      typeof error === "string" ? error : error.Message || "خطایی رخ داده است",
      "error",
      TOAST_IDS.ERROR
    );
    dispatch(clearServiceAreaMessage());
  }

  if (message) {
    showToastOnce(message, "success", TOAST_IDS.SUCCESS);
    dispatch(clearServiceAreaMessage());
  }

  if (profileError) {
    showToastOnce(profileError, "error", TOAST_IDS.ERROR);
  }
}, [error, message, profileError, dispatch]);


  const handleCityChange = (e) => {
    setSelectedCityName(e.target.value);
    setSelectedAreas([]);
  };

  const toggleArea = (id) => {
    setSelectedAreas((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

const handleSubmit = async () => {
  try {
    const payload = { ServiceAreaIds: selectedAreas };
    const response = await dispatch(addServiceArea({ ServiceAreaIds: selectedAreas })).unwrap();
    
    showToastOnce(response.Message || "مناطق با موفقیت اضافه شدند", "success", TOAST_IDS.SUCCESS);
    setSelectedAreas([]);
  } catch (err) {
    showToastOnce(`خطا در ثبت مناطق: ${err?.Message || "خطای ناشناخته"}`, "error", TOAST_IDS.ERROR);
  }
};


const handleDelete = async (id) => {
  try {
    const response = await dispatch(deleteServiceArea(id)).unwrap();
    await dispatch(fetchTechnicianProfile(token));
    showToastOnce(response.Message || "منطقه با موفقیت حذف شد", "success", TOAST_IDS.SUCCESS);
  } catch (err) {
    showToastOnce(`خطا در حذف منطقه: ${err?.Message || "خطای ناشناخته"}`, "error", TOAST_IDS.ERROR);
  }
};


  const existingAreaIds =
    profileData?.ServiceAreas?.map((area) => area.Id) || [];

  const filteredAreas =
    selectedCityName && Array.isArray(serviceAreas)
      ? serviceAreas.filter((area) => area.CityName === selectedCityName)
      : [];

  if (profileLoading || loading)
    return <p className="text-blue-600">در حال بارگذاری...</p>;

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">مناطق کاری</h2>
      <p className="text-sm text-gray-600 mb-4">
        شهر مورد نظر را انتخاب کرده و مناطق کاری دلخواه خود را مشخص کنید.
      </p>

      <label className="block mb-2 font-semibold text-gray-700">شهر:</label>
      <select
        value={selectedCityName}
        onChange={handleCityChange}
        className="w-full p-2 border rounded mb-6"
      >
        <option value="" disabled>
          انتخاب شهر
        </option>
        {cities.map((city) => (
          <option key={city.Id} value={city.Name}>
            {city.Name}
          </option>
        ))}
      </select>

      {selectedAreas.length > 0 && (
        <div className="mb-6 p-4 border border-blue-200 bg-blue-50 rounded">
          <h3 className="font-semibold text-blue-700 mb-2">
            مناطق انتخاب‌شده:
          </h3>
          <ul className="list-disc list-inside text-blue-800 text-sm space-y-1">
            {selectedAreas.map((id) => {
              const area = serviceAreas.find((a) => a.Id === id);
              return <li key={id}>{area?.Name}</li>;
            })}
          </ul>
        </div>
      )}

      <div>
        <label className="block mb-2 font-semibold text-gray-700">مناطق:</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
          {filteredAreas.map((area) => {
            const alreadySelected = existingAreaIds.includes(area.Id);
            const isChecked = selectedAreas.includes(area.Id);

            return (
              <div
                key={area.Id}
                className={`p-3 border rounded-lg shadow-sm transition-all duration-150 flex items-start gap-3 ${
                  alreadySelected
                    ? "bg-gray-100 opacity-50 cursor-not-allowed"
                    : isChecked
                    ? "bg-blue-50 border-blue-400"
                    : "hover:bg-gray-50"
                }`}
              >
                <input
                  type="checkbox"
                  className="mt-1 accent-blue-600"
                  checked={isChecked}
                  disabled={alreadySelected}
                  onChange={() => toggleArea(area.Id)}
                />
                <div className="text-sm">
                  <p className="font-medium text-gray-800">{area.Name}</p>
                  {alreadySelected && (
                    <p className="text-green-600 text-xs mt-1">
                      قبلاً انتخاب شده
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={handleSubmit}
          className={`mt-2 w-full sm:w-auto px-6 py-2.5 rounded-lg text-white font-semibold transition ${
            selectedAreas.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
          disabled={selectedAreas.length === 0}
        >
          ✅ ثبت مناطق کاری
        </button>
      </div>

      {profileData?.ServiceAreas?.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-3 text-gray-700">
            مناطق کاری شما:
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {profileData.ServiceAreas.map((area) => (
              <li
                key={area.Id}
                className="flex justify-between items-center bg-gray-100 p-3 rounded-lg shadow-sm"
              >
                <span className="text-gray-800">{area.Name}</span>
                <button
                  onClick={() => handleDelete(area.Id)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  حذف ✖️
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ServiceAreaSelector;
