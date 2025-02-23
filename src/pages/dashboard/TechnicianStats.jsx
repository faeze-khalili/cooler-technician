import React, { useState, useEffect } from "react";
import { useDashboard } from "../../context/DashboardContext";
import Chart, { Series, ArgumentAxis, ValueAxis, Tooltip, Legend } from "devextreme-react/chart";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { FaChartLine, FaMoneyBillWave, FaBolt } from "react-icons/fa"; // آیکن‌ها

const TechnicianStats = () => {
  const { completedOrders, totalIncome, loading } = useDashboard();
  const [timeRangeIncome, setTimeRangeIncome] = useState(0);
  const [efficiency, setEfficiency] = useState(0);
  const [selectedRange, setSelectedRange] = useState({ start: null, end: null });

  // داده‌های فیک در صورت عدم اتصال به بک‌اند
  useEffect(() => {
    if (completedOrders.length === 0) {
      console.warn("⚠️ استفاده از داده‌های فیک...");
      const fakeOrders = [
        { id: 1, date: "1402/12/01", price: 1500000 },
        { id: 2, date: "1402/12/05", price: 1800000 },
        { id: 3, date: "1402/12/08", price: 1200000 },
        { id: 4, date: "1402/12/15", price: 2500000 },
      ];
      setEfficiency(fakeOrders.length * 10);
      filterDataByTimeRange(fakeOrders);
    }
  }, [completedOrders]);

  // فیلتر بر اساس بازه زمانی
  useEffect(() => {
    if (selectedRange.start && selectedRange.end) {
      filterDataByTimeRange(completedOrders.length > 0 ? completedOrders : []);
    }
  }, [selectedRange, completedOrders]);

  const filterDataByTimeRange = (orders) => {
    const start = selectedRange.start?.toDate();
    const end = selectedRange.end?.toDate();

    const filteredOrders = orders.filter((order) => {
      const orderDate = new Date(order.date);
      return orderDate >= start && orderDate <= end;
    });

    const totalInRange = filteredOrders.reduce((acc, order) => acc + order.price, 0);
    setTimeRangeIncome(totalInRange);
  };

  return (
    <div className="p-6 bg-white shadow-lg rounded-lg max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center flex items-center justify-center">
        <FaChartLine className="text-blue-900 mr-2" /> تحلیل عملکرد تکنسین
      </h2>

      {loading ? (
        <p className="text-center text-gray-600">⏳ در حال بارگذاری...</p>
      ) : (
        <>
          {/* کارت‌های اطلاعات کلی */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-900 text-white p-4 rounded-lg shadow-md flex items-center">
              <FaMoneyBillWave className="text-3xl" />
              <div className="ml-4">
                <p className="text-sm">درآمد کل</p>
                <p className="text-xl font-bold">{totalIncome.toLocaleString()} تومان</p>
              </div>
            </div>

            <div className="bg-gray-700 text-white p-4 rounded-lg shadow-md flex items-center">
              <FaChartLine className="text-3xl" />
              <div className="ml-4">
                <p className="text-sm">درآمد بازه انتخابی</p>
                <p className="text-xl font-bold">{timeRangeIncome.toLocaleString()} تومان</p>
              </div>
            </div>

            <div className="bg-gray-50 text-blue-900 p-4 rounded-lg shadow-md flex items-center">
              <FaBolt className="text-3xl text-yellow-500" />
              <div className="ml-4">
                <p className="text-sm">صرفه‌جویی در برق</p>
                <p className="text-xl font-bold">{efficiency} وات</p>
              </div>
            </div>
          </div>

          {/* انتخاب بازه زمانی شمسی */}
          <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
            <div>
              <label className="text-gray-700 text-sm mb-1 block">تاریخ شروع</label>
              <DatePicker
                value={selectedRange.start}
                onChange={(date) => setSelectedRange((prev) => ({ ...prev, start: date }))}
                calendar={persian}
                locale={persian_fa}
                format="YYYY/MM/DD"
                className="border border-gray-300 rounded-md p-2 w-40"
              />
            </div>
            <div>
              <label className="text-gray-700 text-sm mb-1 block">تاریخ پایان</label>
              <DatePicker
                value={selectedRange.end}
                onChange={(date) => setSelectedRange((prev) => ({ ...prev, end: date }))}
                calendar={persian}
                locale={persian_fa}
                format="YYYY/MM/DD"
                minDate={selectedRange.start || "1400/01/01"}
                className="border border-gray-300 rounded-md p-2 w-40"
              />
            </div>
          </div>

          {/* نمودارها */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">📈 درآمد کل</h3>
              <Chart dataSource={[{ category: "کل", value: totalIncome }]}>
                <Series argumentField="category" valueField="value" type="bar" color="#4CAF50" />
                <ArgumentAxis />
                <ValueAxis />
                <Tooltip enabled={true} />
                <Legend visible={false} />
              </Chart>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">📆 درآمد در بازه انتخابی</h3>
              <Chart dataSource={[{ category: "بازه انتخابی", value: timeRangeIncome }]}>
                <Series argumentField="category" valueField="value" type="bar" color="#2196F3" />
                <ArgumentAxis />
                <ValueAxis />
                <Tooltip enabled={true} />
                <Legend visible={false} />
              </Chart>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">⚡ صرفه‌جویی در مصرف برق</h3>
              <Chart dataSource={[{ category: "صرفه‌جویی", value: efficiency }]}>
                <Series argumentField="category" valueField="value" type="bar" color="#FF9800" />
                <ArgumentAxis />
                <ValueAxis />
                <Tooltip enabled={true} />
                <Legend visible={false} />
              </Chart>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TechnicianStats;
