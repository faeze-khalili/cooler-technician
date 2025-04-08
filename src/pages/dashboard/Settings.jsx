import React, { useEffect, useState } from "react";
import axios from "axios";
import Input from "../../components/registerStep/InputComponent"; 
import Button from "../../components/button/ButtonCom"; // فرض کنید این کامپوننت‌ها در مسیر مشخصی قرار دارند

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
    <div className="flex flex-col justify-start min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-4 text-blue-900">ویرایش اطلاعات</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg">
        <div className="mb-4">
          {/* <label className="block text-blue-900 mb-2">نام کامل:</label> */}
          <Input
            type="text"
            name="fullName"
            label="نام کامل"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          {/* <label className="block text-blue-900 mb-2">شماره خصوصی:</label> */}
          <Input
            type="text"
            name="privatePhone"
            label="شماره خصوصی"
            value={formData.privatePhone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          {/* <label className="block text-blue-900 mb-2">شماره عمومی:</label> */}
          <Input
            type="text"
            name="publicPhone"
            label="شماره عمومی"
            value={formData.publicPhone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          {/* <label className="block text-blue-900 mb-2">شهر:</label> */}
          <Input
            type="text"
            name="city"
            label="شهر"
            value={formData.city}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          {/* <label className="block text-blue-900 mb-2">آدرس:</label> */}
          <Input
            type="text"
            name="address"
            label="آدرس"
            value={formData.address}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <Button type="submit" className="px-4 py-2 rounded">
          ذخیره تغییرات
        </Button>
      </form>

      {success && <p className="text-green-500 mt-4">اطلاعات با موفقیت ذخیره شد.</p>}
      {error && <p className="text-red-500 mt-4">{error}</p>}
    </div>
  );
};

export default Settings;
