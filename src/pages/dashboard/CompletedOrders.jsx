import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaUpload, FaCheckCircle, FaFileAlt, FaCloudUploadAlt } from "react-icons/fa";

const CompletedOrders = () => {
  const [completedOrders, setCompletedOrders] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const MAX_FILE_SIZE = 2 * 1024 * 1024;
  const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/jpg"];

  // 📝 داده‌های فیک در حالت توسعه
  const fakeCompletedOrders = [
    {
      id: 1,
      fullName: "علی رضایی",
      phoneNumber: "09123456789",
      address: "تهران، میدان آزادی",
      completionDate: new Date().toISOString(),
    },
    {
      id: 2,
      fullName: "مینا محمدی",
      phoneNumber: "09121112233",
      address: "اصفهان، میدان نقش جهان",
      completionDate: new Date().toISOString(),
    },
    {
      id: 3,
      fullName: "حسین احمدی",
      phoneNumber: "09331234567",
      address: "شیراز، بلوار زند",
      completionDate: new Date().toISOString(),
    },
  ];

  useEffect(() => {
    const fetchCompletedOrders = async () => {
      try {
        setLoading(true);
        if (process.env.NODE_ENV === "development") {
          console.log("📢 حالت توسعه: استفاده از داده‌های فیک");
          setCompletedOrders(fakeCompletedOrders);
        } else {
          const response = await axios.get("http://localhost:8000/completedOrders");
          setCompletedOrders(response.data);
        }
      } catch (err) {
        setError("خطا در دریافت اطلاعات.");
      } finally {
        setLoading(false);
      }
    };

    fetchCompletedOrders();
  }, []);

  const validateFile = (file) => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      return "فرمت فایل نامعتبر است. فقط JPEG یا PNG مجاز است.";
    }
    if (file.size > MAX_FILE_SIZE) {
      return "حجم فایل نباید بیشتر از 2 مگابایت باشد.";
    }
    return null;
  };

  const handleFileUpload = (e, orderId) => {
    const file = e.target.files[0];
    if (file) {
      const validationError = validateFile(file);
      if (validationError) {
        setErrors((prev) => ({ ...prev, [orderId]: validationError }));
        return;
      }
      setErrors((prev) => ({ ...prev, [orderId]: null }));
      setUploadedFiles((prev) => ({ ...prev, [orderId]: file }));
    }
  };

  const handleSubmitFiles = async (orderId) => {
    const file = uploadedFiles[orderId];
    if (!file) {
      alert("لطفاً یک فایل انتخاب کنید.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      await axios.post(`http://localhost:8000/upload/${orderId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("فایل با موفقیت آپلود شد.");
    } catch (error) {
      setError("خطا در آپلود فایل.");
    }
  };

  if (loading) return <p>در حال بارگذاری...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (completedOrders.length === 0)
    return <p className="text-gray-500">هیچ سفارش تکمیل‌شده‌ای وجود ندارد.</p>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-semibold text-blue-900 mb-6">سفارشات تکمیل‌شده</h2>
      <div className="overflow-x-auto bg-white shadow-xl rounded-lg">
        <table className="min-w-full table-auto">
          <thead className="bg-gradient-to-r from-blue-950 to-blue-900 border-2 shadow-lg border-white/20 text-white">
            <tr>
              <th className="px-6 py-4 text-right">نام</th>
              <th className="px-6 py-4 text-right">شماره تماس</th>
              <th className="px-6 py-4 text-right">آدرس</th>
              <th className="px-6 py-4 text-right">تاریخ تکمیل</th>
              <th className="px-6 py-4 text-right">آپلود مستندات</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {completedOrders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-100">
                <td className="px-6 py-4">{order.fullName}</td>
                <td className="px-6 py-4">{order.phoneNumber}</td>
                <td className="px-6 py-4">{order.address}</td>
                <td className="px-6 py-4">
                  {new Date(order.completionDate).toLocaleDateString("fa-IR")}
                </td>
                <td className="px-6 py-4 flex items-center gap-2">
                  <label className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-200 transition">
                    <FaCloudUploadAlt className="text-[#1662a3]" />
                    <span className="text-gray-700">انتخاب فایل</span>
                    <input
                      type="file"
                      onChange={(e) => handleFileUpload(e, order.id)}
                      className="hidden"
                    />
                  </label>
                  {uploadedFiles[order.id] && (
                    <span className="text-gray-600">{uploadedFiles[order.id].name}</span>
                  )}
                  <button
                    onClick={() => handleSubmitFiles(order.id)}
                    disabled={!!errors[order.id]}
                    className={`flex items-center gap-2 bg-[#00a491] text-white px-4 py-2 rounded-lg hover:bg-[#1662a3] transition ${
                      errors[order.id] ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    <FaUpload />
                    ارسال
                  </button>
                  {errors[order.id] && (
                    <p className="text-red-500 text-xs mt-1">{errors[order.id]}</p>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompletedOrders;
