import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
  const [technician, setTechnician] = useState(null); // اطلاعات کاربر
  const [loading, setLoading] = useState(true); // وضعیت لودینگ
  const [error, setError] = useState(null); // وضعیت خطا
  const [profilePicture, setProfilePicture] = useState(null); // عکس پروفایل
  const [previewPicture, setPreviewPicture] = useState(null); // پیش‌نمایش عکس

  // دریافت اطلاعات کاربر
  useEffect(() => {
    const fetchTechnician = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:8000/userss/1");
        setTechnician(response.data); // ذخیره اطلاعات کاربر
      } catch (err) {
        setError("خطا در دریافت اطلاعات.");
      } finally {
        setLoading(false);
      }
    };

    fetchTechnician();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(file);
      setPreviewPicture(URL.createObjectURL(file));
    }
  };

  const handleUpload = () => {
    if (!profilePicture) {
      alert("لطفاً ابتدا عکسی انتخاب کنید.");
      return;
    }

    // ارسال فایل به سرور (به صورت شبیه‌سازی شده)
    const formData = new FormData();
    formData.append("profilePicture", profilePicture);

    axios
      .post("http://localhost:8000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => alert("عکس با موفقیت آپلود شد."))
      .catch(() => alert("خطا در آپلود عکس."));
  };

  if (loading) {
    return <p className="text-center mt-10">در حال بارگذاری...</p>;
  }

  if (error) {
    return <p className="text-red-500 text-center mt-10">{error}</p>;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen ">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">پروفایل تعمیرکار {technician.fullName}</h1>

      {/* بخش تصویر پروفایل */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500 shadow-lg mb-4">
          {previewPicture ? (
            <img
              src={previewPicture}
              alt="پیش‌نمایش عکس پروفایل"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-gray-200">
              <span className="text-gray-500">عکس پروفایل</span>
            </div>
          )}
        </div>
        <label className="bg-blue-500 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-600">
          انتخاب عکس
          <input
            type="file"
            accept="image/*"
            capture="camera"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
        {profilePicture && (
          <button
            onClick={handleUpload}
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            آپلود عکس
          </button>
        )}
      </div>

      {/* اطلاعات پروفایل */}
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md text-center">
        <p className="mb-4">
          <strong>نام کامل:</strong> {technician.fullName}
        </p>
        <p className="mb-4">
          <strong>شماره خصوصی:</strong> {technician.privatePhone}
        </p>
        <p className="mb-4">
          <strong>شماره عمومی:</strong> {technician.publicPhone}
        </p>
        <p className="mb-4">
          <strong>شهر:</strong> {technician.city}
        </p>
        <p className="mb-4">
          <strong>آدرس:</strong> {technician.address}
        </p>
        <p>
          <strong>مناطق:</strong> {technician.areas.join(", ")}
        </p>
      </div>
    </div>
  );
};

export default Profile;
