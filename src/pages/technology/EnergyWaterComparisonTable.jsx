import React from "react";

const EnergyWaterComparisonTable = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full overflow-auto">
      <h2 className="text-center text-xl font-bold text-blue-800 mb-6">
        ۳. میزان صرفه‌جویی نمایان در مصرف برق و آب:
      </h2>

      <table className="table-auto w-full text-sm border border-gray-300 text-center">
        <thead className="bg-emerald-600 text-white">
          <tr>
            <th className="px-3 py-2 border">نوع کولر</th>
            <th className="px-3 py-2 border">ظرفیت اسمی (7000)</th>
            <th className="px-3 py-2 border">مصرف روزانه برق<br />(کیلووات ساعت)</th>
            <th className="px-3 py-2 border">مصرف آب<br />(لیتر در روز)</th>
            <th className="px-3 py-2 border">ساعت</th>
            <th className="px-3 py-2 border">روز</th>
            <th className="px-3 py-2 border">مصرف سالیانه<br />(کیلووات ساعت)</th>
          </tr>
        </thead>
        <tbody className="text-gray-800">
          <tr className="bg-gray-100">
            <td className="px-3 py-2 border font-medium">کولر آبی با موتور BLDC</td>
            <td className="px-3 py-2 border">۷۰۰۰</td>
            <td className="px-3 py-2 border">۷.۳۴</td>
            <td className="px-3 py-2 border">۵۵۱</td>
            <td className="px-3 py-2 border">۲۴</td>
            <td className="px-3 py-2 border">۱۲۰</td>
            <td className="px-3 py-2 border">۸۶۹</td>
          </tr>
          <tr>
            <td className="px-3 py-2 border font-medium">کولر آبی معمولی</td>
            <td className="px-3 py-2 border">۷۰۰۰</td>
            <td className="px-3 py-2 border">۱۴.۲۱</td>
            <td className="px-3 py-2 border">۸۹۲</td>
            <td className="px-3 py-2 border">۲۴</td>
            <td className="px-3 py-2 border">۱۲۰</td>
            <td className="px-3 py-2 border">۱۷۵۰</td>
          </tr>
        </tbody>
      </table>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 text-center">
        <div className="bg-secondary text-white py-3 px-4 rounded-lg font-semibold shadow hover:scale-105 transition">
          تا ۵۰ درصد کاهش مصرف انرژی
        </div>
        <div className="bg-secondary text-white py-3 px-4 rounded-lg font-semibold shadow hover:scale-105 transition">
          تا ۴۰ درصد کاهش مصرف آب
        </div>
      </div>
    </div>
  );
};

export default EnergyWaterComparisonTable;
