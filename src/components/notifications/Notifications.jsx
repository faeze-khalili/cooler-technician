import { useDashboard } from "../../context/DashboardContext";
import { FiBell } from "react-icons/fi"; // آیکن اعلان

const Notifications = () => {
  const { notifications, loading } = useDashboard();
  console.log("📢 اعلان‌ها در کامپوننت:", notifications); // ✅ باید مقدار داشته باشه


  if (loading) return <p>📡 در حال دریافت اعلان‌ها...</p>;

  return (
    <div className="bg-white p-6 mt-10 rounded-lg shadow-md border border-gray-200">
      {/* هدر اعلان‌ها */}
      <div className="flex items-center gap-2 text-blue-900 mb-4">
        <FiBell className="text-2xl" />
        <h3 className="text-lg font-semibold">اعلان‌ها</h3>
      </div>

      {/* لیست اعلان‌ها */}
      <ul className="space-y-3">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <li
              key={notif.id}
              className={`p-3 rounded-lg border-l-4 text-sm ${
                notif.type === "success"
                  ? "bg-green-50 border-green-500 text-green-700"
                  : notif.type === "info"
                  ? "bg-blue-50 border-blue-500 text-blue-700"
                  : "bg-yellow-50 border-yellow-500 text-yellow-700"
              }`}
            >
              {notif.message}
            </li>
          ))
        ) : (
          <p className="text-gray-500 text-center">📭 هیچ اعلانی موجود نیست</p>
        )}
      </ul>
    </div>
  );
};

export default Notifications;
