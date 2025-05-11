import { useState, useEffect, useRef } from "react";
import Api from "../services/Api";
import { API_BASE_URL } from "../services/Api";

const useCoolerData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const hasFetched = useRef(false); 

  useEffect(() => {
    if (hasFetched.current) return; 

    hasFetched.current = true;

    const fetchData = async () => {
      try {
        const response = await Api.get(`${API_BASE_URL}/Customer/coolers-and-cities`);
        if (!response.data.coolers || !Array.isArray(response.data.coolers)) {
          throw new Error("داده‌ها نامعتبر هستند");
        }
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
