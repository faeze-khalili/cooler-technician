import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaCamera, FaUpload, FaUser } from "react-icons/fa"; // آیکون‌ها

const Profile = () => {
  const [technician, setTechnician] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profilePicture, setProfilePicture] = useState(null);
  const [previewPicture, setPreviewPicture] = useState(null);

  // 📌 داده‌های فیک در حالت توسعه
  const fakeTechnicianData = {
    fullName: "علی احمدی",
    PhoneNumber: "09123456789",
    city: "تهران",
    address: "تهران، خیابان ولیعصر، پلاک 20",
    areas: ["10", "12", "11"],
  };

  const fetchTechnician = async () => {
    try {
      setLoading(true);
      let response;
      if (process.env.NODE_ENV === "development") {
        console.log("📢 حالت توسعه: استفاده از داده‌های فیک");
        response = { data: fakeTechnicianData };
      } else {
        console.log("🌐 حالت تولید: دریافت اطلاعات از سرور");
        response = await axios.get("http://localhost:8000/userss/1");
      }
      setTechnician(response.data);
    } catch (err) {
      setError("خطا در دریافت اطلاعات.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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

    const formData = new FormData();
    formData.append("profilePicture", profilePicture);

    axios
      .post("http://localhost:8000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => alert("✅ عکس با موفقیت آپلود شد."))
      .catch(() => alert("❌ خطا در آپلود عکس."));
  };

  if (loading) {
    return (
      <p className="text-center text-xl text-blue-600 mt-10">
        ⏳ در حال بارگذاری...
      </p>
    );
  }

  if (error) {
    return <p className="text-red-500 text-center text-xl mt-10">{error}</p>;
  }

  return (
    <div className="flex flex-col justify-start min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <h1 className="text-xl md:text-2xl font-bold mb-8 text-blue-900 text-center shadow-sm">
        پروفایل تکنسین {technician.fullName}
      </h1>
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
        {/* 📷 عکس پروفایل */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-secondary shadow-2xl mb-4 hover:scale-105 transition-all">
            {previewPicture ? (
              <img
                src={previewPicture}
                alt="پیش‌نمایش عکس"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full bg-gray-300 text-gray-600">
                <FaUser size={60} />
              </div>
            )}
          </div>

          {/* ✅ دکمه انتخاب و آپلود عکس */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 bg-primary-blue text-white px-5 py-2 rounded-lg cursor-pointer hover:bg-blue-600 text-sm shadow-md">
              <FaCamera />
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
                className="flex items-center gap-2 bg-secondary text-white px-5 py-2 rounded-lg hover:bg-secondary text-sm shadow-md"
              >
                <FaUpload />
                آپلود
              </button>
            )}
          </div>
        </div>

        {/* ✅ اطلاعات پروفایل */}
        <div className="bg-white shadow-2xl rounded-lg p-6 w-full max-w-2xl animate-fade-in">
          <div className="space-y-6">
            {[
              { label: "نام کامل", value: technician.fullName },
              { label: "شماره تماس", value: technician.PhoneNumber },
              { label: "شهر", value: technician.city },
              { label: "آدرس", value: technician.address },
              { label: "مناطق", value: technician.areas.join(", ") },
            ].map((item, index) => (
              <div key={index} className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-700">
                  {item.label}:
                </span>
                <span className="text-blue-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
