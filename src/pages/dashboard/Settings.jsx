import React, { useEffect, useState } from "react";
import axios from "axios";

const Settings = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    privatePhone: "",
    publicPhone: "",
    city: "",
    address: "",
    areas: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // دریافت اطلاعات تعمیرکار و پر کردن فرم
  useEffect(() => {
    const fetchTechnician = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:8000/users/1", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setFormData(response.data);
      } catch (err) {
        setError("خطا در دریافت اطلاعات.");
      } finally {
        setLoading(false);
      }
    };

    fetchTechnician();
  }, []);

  // مدیریت تغییرات فرم
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ارسال اطلاعات تغییر یافته
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);
    setError(null);

    try {
      const response = await axios.put("http://localhost:8000/users/1", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (response.status === 200) {
        setSuccess(true);
      }
    } catch (err) {
      setError("خطا در ذخیره اطلاعات.");
    }
  };

  if (loading) {
    return <p>در حال بارگذاری...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">تنظیمات</h1>
      <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded-lg shadow-lg">
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">نام کامل:</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">شماره خصوصی:</label>
          <input
            type="text"
            name="privatePhone"
            value={formData.privatePhone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">شماره عمومی:</label>
          <input
            type="text"
            name="publicPhone"
            value={formData.publicPhone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">شهر:</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">آدرس:</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          ذخیره تغییرات
        </button>
      </form>

      {success && <p className="text-green-500 mt-4">اطلاعات با موفقیت ذخیره شد.</p>}
      {error && <p className="text-red-500 mt-4">{error}</p>}
    </div>
  );
};

export default Settings;
