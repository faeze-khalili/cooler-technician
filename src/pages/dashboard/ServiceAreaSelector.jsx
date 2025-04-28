import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchServiceAreaList,
  addServiceArea,
  deleteServiceArea,
} from "../../redux/slices/serviceAreaSlice";

const ServiceAreaSelector = () => {
  const dispatch = useDispatch();

  const { cities, areas, loading, error } = useSelector((state) => state.serviceArea);
  const { data: profileData, loading: profileLoading, error: profileError } = useSelector((state) => state.profile);
  const token = useSelector((state) => state.auth.token);

  const [selectedCityId, setSelectedCityId] = useState(null);
  const [selectedAreas, setSelectedAreas] = useState([]);

  useEffect(() => {
    dispatch(fetchServiceAreaList());
  }, [dispatch]);

  const handleCityChange = (e) => {
    setSelectedCityId(parseInt(e.target.value));
    setSelectedAreas([]);
  };

  const toggleArea = (id) => {
    setSelectedAreas((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    const newAreas = selectedAreas.filter(
      (id) => !profileData.ServiceAreas.some((area) => area.Id === id)
    );

    for (let id of newAreas) {
      await dispatch(addServiceArea(id));
    }

    setSelectedAreas([]);
    await dispatch(fetchTechnicianProfile(token));
  };

  const handleDelete = async (id) => {
    await dispatch(deleteServiceArea(id));
    await dispatch(fetchTechnicianProfile(token));
  };

  const existingAreaIds =
  profileData?.ServiceAreas?.map((area) => area.ServiceAreaId) || [];

const filteredAreas = selectedCityId
  ? areas.filter(
      (area) =>
        area.CityId === selectedCityId && !existingAreaIds.includes(area.Id)
    )
  : [];


  if (profileLoading || loading) {
    return <p className="text-blue-600">در حال بارگذاری...</p>;
  }

  if (profileError || error) {
    return <p className="text-red-600">خطا: {profileError || error}</p>;
  }

  if (!cities || cities.length === 0) {
    return <p className="text-red-600">شهرها بارگذاری نشدند!</p>;
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-5xl mx-auto">
      <h2 className="text-xl font-bold mb-4">مناطق کاری</h2>

      <p className="my-4">مناطق کاری خود را انتخاب کنید:</p>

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
        {filteredAreas.length === 0 ? (
          <p className="text-gray-500 text-sm">
            منطقه جدیدی برای این شهر یافت نشد.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-2 mb-4 max-h-60 overflow-y-auto">
            {filteredAreas.map((area) => (
              <label
                key={area.Id}
                className="flex items-center gap-2 text-sm text-gray-700"
              >
                <input
                  type="checkbox"
                  checked={selectedAreas.includes(area.Id)}
                  onChange={() => toggleArea(area.Id)}
                  className="accent-blue-600"
                />
                {area.Name}
              </label>
            ))}
          </div>
        )}

        <button
          onClick={handleSubmit}
          className="bg-blue-600 mx-auto text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          disabled={selectedAreas.length === 0}
        >
          ثبت منطقه کاری جدید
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
                <span>
                  {area.Name}{" "}
                  <span className={`text-xs ${area.ApprovalStatus === "Approved" ? "text-green-600" : "text-yellow-600"}`}>
                    ({area.ApprovalStatus === "Approved" ? "تایید شده" : "در انتظار تایید"})
                  </span>
                </span>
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
