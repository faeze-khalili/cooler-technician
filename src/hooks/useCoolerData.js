// src/hooks/useCoolerData.js
import { useState, useEffect } from "react";
import Api from "../services/Api";
import { API_BASE_URL } from "../services/Api";

let cachedCoolers = null; // حافظه ساده

const useCoolerData = () => {
  const [data, setData] = useState(cachedCoolers);
  const [loading, setLoading] = useState(!cachedCoolers);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cachedCoolers) return;

    const fetchData = async () => {
      try {
        const response = await Api.get(`${API_BASE_URL}/CustomerApi/coolers-and-cities`);
        if (!response.data.coolers || !Array.isArray(response.data.coolers)) {
          throw new Error("داده‌ها نامعتبر هستند");
        }
        cachedCoolers = response.data.coolers;
        setData(response.data.coolers);
      } catch (err) {
        console.error("❌ خطا در دریافت کولرها:", err);
        setError("خطا در دریافت اطلاعات کولرها");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
};

export default useCoolerData;
