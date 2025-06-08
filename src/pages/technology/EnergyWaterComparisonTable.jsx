import React from "react";
import { FaFan, FaBolt, FaTint, FaClock, FaCalendarAlt, FaChartLine } from "react-icons/fa";

const data = [
  {
    type: "کولر آبی با موتور القایی",
    capacity: "۷۰۰۰",
    electricity: "۱۴.۲۱",
    water: "۸۹۲",
    hours: "۲۴",
    days: "۱۵۰",
    yearly: "۲۱۳۱",
    color: "text-red-600",
    bg: "bg-red-50",
    icon: <FaFan className="text-red-600 text-xl" />,
  },
  {
    type: "کولر آبی با موتور BLDC",
    capacity: "۷۰۰۰",
    electricity: "۷.۳۴",
    water: "۵۵۱",
    hours: "۲۴",
    days: "۱۵۰",
    yearly: "۱۰۸۶",
    color: "text-blue-700",
    bg: "bg-blue-50",
    icon: <FaFan className="text-blue-700 text-xl" />,
  },
  {
    type: "میزان صرفه‌جویی",
    capacity: "-",
    electricity: "۶.۹۷ (۵۰٪)",
    water: "۳۴۱ (۳۸٪)",
    hours: "-",
    days: "-",
    yearly: "۱۰۴۵ (۵۰٪)",
    color: "text-green-700",
    bg: "bg-green-50",
    icon: <FaChartLine className="text-green-700 text-xl" />,
  },
];

const MobileCard = ({ row }) => (
  <div className={`p-4 rounded-xl shadow-md ${row.bg} ${row.color} transition-transform hover:scale-[1.02]`}>
    <div className="flex items-center gap-2 mb-2 font-bold text-lg">
      {row.icon}
      <span>{row.type}</span>
    </div>
    <ul className="space-y-1 text-sm">
      <li><FaBolt className="inline ml-2" /> <strong>مصرف برق:</strong> {row.electricity} کیلووات ساعت</li>
      <li><FaTint className="inline ml-2" /> <strong>مصرف آب:</strong> {row.water} لیتر در روز</li>
      <li><FaClock className="inline ml-2" /> <strong>ساعت کارکرد:</strong> {row.hours}</li>
      <li><FaCalendarAlt className="inline ml-2" /> <strong>روز کاری:</strong> {row.days}</li>
      <li><FaBolt className="inline ml-2" /> <strong>مصرف سالیانه:</strong> {row.yearly} کیلووات ساعت</li>
    </ul>
  </div>
);

const EnergyWaterComparisonTable = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full">
      <h2 className="text-center text-xl font-bold text-blue-800 mb-6">
        ۳. میزان صرفه‌جویی نمایان در مصرف برق و آب:
      </h2>

      {/* 💻 Desktop Table (hidden on mobile) */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="table-auto w-full text-sm border border-gray-300 text-center">
          <thead className="bg-emerald-600 text-white">
            <tr>
              <th className="px-3 py-2 border">نوع کولر</th>
              <th className="px-3 py-2 border">ظرفیت اسمی<br />(۷۰۰۰)</th>
              <th className="px-3 py-2 border">مصرف روزانه برق<br />(کیلووات ساعت)</th>
              <th className="px-3 py-2 border">مصرف آب<br />(لیتر در روز)</th>
              <th className="px-3 py-2 border">ساعت<br />کارکرد در روز</th>
              <th className="px-3 py-2 border">تعداد روز کاری<br />در سال</th>
              <th className="px-3 py-2 border">مصرف سالیانه<br />(کیلووات ساعت)</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {data.map((row, index) => (
              <tr key={index} className={`${row.bg} ${row.color}`}>
                <td className="px-3 py-2 border">{row.type}</td>
                <td className="px-3 py-2 border">{row.capacity}</td>
                <td className="px-3 py-2 border">{row.electricity}</td>
                <td className="px-3 py-2 border">{row.water}</td>
                <td className="px-3 py-2 border">{row.hours}</td>
                <td className="px-3 py-2 border">{row.days}</td>
                <td className="px-3 py-2 border">{row.yearly}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 📱 Mobile Card View */}
      <div className="block sm:hidden mt-4 space-y-4">
        {data.map((row, index) => (
          <MobileCard key={index} row={row} />
        ))}
      </div>


      {/* 🔻 Highlight Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 text-center">
        <div className="bg-secondary text-gray-50 py-3 px-4 rounded-lg shadow hover:scale-105 transition">
          کاهش مصرف برق تا ۵۰ درصد
        </div>
        <div className="bg-secondary text-gray-50 py-3 px-4 rounded-lg shadow hover:scale-105 transition">
          کاهش مصرف آب تا ۳۸ درصد
        </div>
      </div>
    </div>
  );
};

export default EnergyWaterComparisonTable;
