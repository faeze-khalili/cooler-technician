import { useState, useEffect } from "react";
import Api, { API_BASE_URL } from "../services/Api";

let cachedTimeSlots = null;

const useTimeSlotsData = () => {
  const [data, setData] = useState(cachedTimeSlots);
  const [loading, setLoading] = useState(!cachedTimeSlots);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cachedTimeSlots) return;

    const fetchData = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const response = await Api.get(`${API_BASE_URL}/CustomerApi/coolers-and-cities`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const { availableTimeSlots } = response.data;

        if (!availableTimeSlots || !Array.isArray(availableTimeSlots)) {
          throw new Error("فرمت داده‌های دریافتی نامعتبر است!");
        }

        cachedTimeSlots = availableTimeSlots;
        setData(availableTimeSlots);
      } catch (err) {
        setError("خطا در دریافت اطلاعات زمان‌بندی.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
};

export default useTimeSlotsData;
