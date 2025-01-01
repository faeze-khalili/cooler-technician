import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const CityContext = createContext();

export const CityProvider = ({ children }) => {
  const [cities, setCities] = useState([]);
  const [areas, setAreas] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [loading, setLoading] = useState(false);


  // فراخوانی API برای دریافت شهرها
  useEffect(() => {
    const fetchCities = async () => {
      setLoading(true);
      try {
        const response = await axios.get("http://localhost:8000/cities");
        if (Array.isArray(response.data.data)) {
          setCities(response.data.data);
        } else {
          console.error("Invalid data format:", response.data);
        }
      } catch (error) {
        console.error("Error fetching cities:", error);
      }
      finally{
        setLoading(false);
      }
    };

    fetchCities();
  }, []);

  // مدیریت تغییر شهر
  const handleCityChange = (cityName) => {
    setSelectedCity(cityName);

    const selectedCityData = cities.find((city) => city.city === cityName);
    if (selectedCityData && Array.isArray(selectedCityData.areas)) {
      setAreas(selectedCityData.areas);
      setSelectedAreas([]); // بازنشانی مناطق انتخاب‌شده
    } else {
      setAreas([]);
      setSelectedAreas([]);
    }
  };

  // مدیریت انتخاب مناطق
  const handleAreaChange = (areaName) => {
    let updatedAreas = [...selectedAreas];
    if (updatedAreas.includes(areaName)) {
      updatedAreas = updatedAreas.filter((name) => name !== areaName);
    } else {
      updatedAreas.push(areaName);
    }
    setSelectedAreas(updatedAreas);
  };

  return (
    <CityContext.Provider
      value={{
        cities,
        areas,
        selectedCity,
        selectedAreas,
        handleCityChange,
        handleAreaChange,
      }}
    >
      {children}
    </CityContext.Provider>
  );
};
