import React, { useState, useEffect, useContext } from "react"; // توجه به وارد کردن useContext
import axios from "axios";
import { DashboardContext } from "../../context/DashboardContext"; // Import DashboardContext


const CompletedOrders = () => {
  const { sendNotification } = useContext(DashboardContext); // دسترسی به sendNotification
  const [completedOrders, setCompletedOrders] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const MAX_FILE_SIZE = 2 * 1024 * 1024; // حداکثر حجم فایل: 2 مگابایت
  const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/jpg"]; // فرمت‌های مجاز

  useEffect(() => {
    const fetchCompletedOrders = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:8000/completedOrders");
        setCompletedOrders(response.data);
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
      sendNotification(`✅ مستندات سفارش ${orderId} با موفقیت آپلود شد!`);

      alert("فایل با موفقیت آپلود شد.");
    } catch (error) {
      console.error("خطا در آپلود فایل:", error);
    }
  };

  if (loading) return <p>در حال بارگذاری...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (completedOrders.length === 0)
    return <p className="text-gray-500">هیچ سفارش تکمیل‌شده‌ای وجود ندارد.</p>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-semibold text-blue-900 mb-6">سفارشات تکمیل‌شده</h1>
      <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
        <table className="min-w-full table-auto">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="px-6 py-3 text-left">نام</th>
              <th className="px-6 py-3 text-left">شماره تماس</th>
              <th className="px-6 py-3 text-left">آدرس</th>
              <th className="px-6 py-3 text-left">تاریخ تکمیل</th>
              <th className="px-6 py-3 text-left">آپلود مستندات</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {completedOrders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-100">
                <td className="px-6 py-4">{order.fullName}</td>
                <td className="px-6 py-4">{order.phoneNumber}</td>
                <td className="px-6 py-4">{order.address}</td>
                <td className="px-6 py-4">
                  {order.completionDate
                    ? new Date(order.completionDate).toLocaleDateString("fa-IR")
                    : "نامشخص"}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-x-4">
                    <input
                      type="file"
                      onChange={(e) => handleFileUpload(e, order.id)}
                      className="p-2 border rounded w-full sm:w-auto"
                    />
                    {errors[order.id] && (
                      <p className="text-red-500 text-sm mt-2">{errors[order.id]}</p>
                    )}
                    <button
                      onClick={() => handleSubmitFiles(order.id)}
                      disabled={!!errors[order.id]}
                      className={`bg-blue-900 text-white px-4 py-2 rounded mt-2 sm:mt-0 sm:w-auto hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-300 ${errors[order.id] ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                      آپلود
                    </button>
                  </div>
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