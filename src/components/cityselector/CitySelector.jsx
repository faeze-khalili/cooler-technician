import React, { useContext } from "react";
import { CityContext } from "../../context/CityContext";

const CitySelector = () => {
  const {
    cities,
    areas,
    selectedCity,
    selectedAreas,
    handleCityChange,
    handleAreaChange,
  } = useContext(CityContext);

  return (
    <div>
      <select
        value={selectedCity}
        onChange={(e) => handleCityChange(e.target.value)}
        className="w-full mb-3 p-2 border rounded"
      >
        <option value="">انتخاب شهر</option>
        {cities.map((city) => (
          <option key={city.id} value={city.city}>
            {city.city}
          </option>
        ))}
      </select>

      <div className="mb-3">
        <label className="block mb-2">مناطق کاری:</label>
        {areas.length > 0 ? (
          areas.map((area) => (
            <div key={area.id}>
              <input
                type="checkbox"
                id={area.name}
                checked={selectedAreas.includes(area.name)}
                onChange={() => handleAreaChange(area.name)}
              />
              <label htmlFor={area.name}>{area.name}</label>
            </div>
          ))
        ) : (
          <p>هیچ منطقه‌ای موجود نیست.</p>
        )}
      </div>
    </div>
  );
};

export default CitySelector;
