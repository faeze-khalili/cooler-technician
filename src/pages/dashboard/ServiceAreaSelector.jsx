import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchServiceAreaList,
  addServiceArea,
  deleteServiceArea,
} from "../../redux/slices/serviceAreaSlice";
import { fetchTechnicianProfile } from "../../redux/slices/profileSlice";

const ServiceAreaSelector = () => {
  const dispatch = useDispatch();

  // دریافت داده‌ها از Redux
  const { cities } = useSelector((state) => state.serviceArea);
  const {
    data: profileData,
    loading: profileLoading,
    error: profileError,
  } = useSelector((state) => state.profile);
  const { areas, loading, error } = useSelector((state) => state.serviceArea);

  const [selectedCityId, setSelectedCityId] = useState(null);
  const [selectedAreas, setSelectedAreas] = useState([]);

  // بارگذاری داده‌ها در ابتدا
  useEffect(() => {
    dispatch(fetchServiceAreaList());
    if (!profileData) {
      dispatch(fetchTechnicianProfile(localStorage.getItem("accessToken")));
    }
  }, [dispatch, profileData]);

  // بارگذاری مناطق کاری قبلی کاربر
  useEffect(() => {
    if (profileData && profileData.ServiceAreas) {
      const existingAreaIds = profileData.ServiceAreas.map((area) => area.Id);
      setSelectedAreas(existingAreaIds); // بارگذاری مناطق کاری قبلی
    }
  }, [profileData]);

  const handleCityChange = (e) => {
    setSelectedCityId(parseInt(e.target.value));
    setSelectedAreas([]); // وقتی شهر تغییر کرد، مناطق قبلی رو دوباره خالی کنیم
  };

  const toggleArea = (id) => {
    setSelectedAreas([id]);
  };

  const handleSubmit = () => {
    selectedAreas.forEach((id) => {
      if (!profileData.ServiceAreas.some((area) => area.Id === id)) {
        dispatch(addServiceArea(id));
      }
    });
  };

  const handleDelete = (id) => {
    dispatch(deleteServiceArea(id));
  };

  const filteredAreas = areas.filter((a) => a.CityId === selectedCityId);

  // بررسی وضعیت لودینگ و ارور
  if (profileLoading || loading) {
    return <p className="text-blue-600">در حال بارگذاری...</p>;
  }

  if (profileError || error) {
    return <p className="text-red-600">خطا: {profileError || error}</p>;
  }

  if (!cities || cities.length === 0) {
    return <p className="text-red-600">شهرها بارگذاری نشدند!</p>;
  }

  //   if (!filteredAreas || filteredAreas.length === 0) {
  //     return <p className="text-red-600">مناطق برای این شهر موجود نیست!</p>;
  //   }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">مناطق کاری</h2>

      <p className="my-4">
        مناطق مورد نظر خود را یکی یکی انتخاب کنید. یعنی بعد از انتخاب یک منظقه
        ثبت درخواست را بزنید سپس منتظر پیغام سرور بمانید
      </p>

      <label className="block mb-2 font-semibold">شهر:</label>
      <select
        value={selectedCityId || ""}
        onChange={handleCityChange}
        className="w-full p-2 border rounded mb-4"
      >
        <option value="" disabled>
          انتخاب شهر
        </option>
        {cities.map((city) => (
          <option key={city.Id} value={city.Id}>
            {city.Name}
          </option>
        ))}
      </select>

      <div>
        <label className="block mb-2 font-semibold">مناطق:</label>
        <div className="grid grid-cols-2 gap-2 mb-4 max-h-60 overflow-y-auto">
          {filteredAreas.map((area) => (
            <label key={area.Id} className="flex items-center gap-2">
              <input
                type="radio"
                checked={selectedAreas.includes(area.Id)}
                onChange={() => toggleArea(area.Id)}
              />
              {area.Name}
            </label>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="bg-primary-blue mx-auto text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          disabled={selectedAreas.length === 0}
        >
          ثبت منطقه کاری جدید{" "}
        </button>
      </div>

      {profileData?.ServiceAreas && profileData.ServiceAreas.length > 0 && (
        <div className="mt-6">
          <h3 className="font-bold mb-2">مناطق کاری قبلی:</h3>
          <ul className="space-y-2">
            {profileData.ServiceAreas.map((area) => (
              <li
                key={area.Id}
                className="flex justify-between items-center bg-gray-100 p-2 rounded"
              >
                <span>{area.Name}</span>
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
