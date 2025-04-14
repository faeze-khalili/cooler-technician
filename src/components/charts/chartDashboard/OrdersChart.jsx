// components/OrdersChart.js
import React from "react";
import PieChart, {
  Series,
  Label,
  Connector,
  Legend,
  Export,
  Tooltip,
  Font,
  Title,
} from "devextreme-react/pie-chart";

const OrdersChart = () => {
  // 📊 Fake Data for Orders
  const monthlyOrders = 1200; // Example: 1200 orders in the current month
  const totalOrders = 5000;  // Example: 5000 total orders

  // 📊 داده‌های نمودار
  const data = [
    { category: "سفارشات ماه جاری", value: monthlyOrders, color: "#00a491" },
    { category: "سفارشات کل", value: totalOrders - monthlyOrders, color: "#1662a3" },
  ];

  // 💡 مدیریت نمایش اطلاعات هنگام هاور
  const customizeTooltip = (arg) => ({
    text: `${arg.argumentText}: ${arg.percentText} (${arg.value} سفارش)`,
  });

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl mx-auto my-6">
      <PieChart
        id="pie-orders"
        dataSource={data}
        palette={["#00a491", "#1662a3"]}
        className="max-h-[400px]"
        type="doughnut"
        size={{ height: 300 }}
        innerRadius={0.4}
        title="تعداد سفارشات ماهانه"
      >
        <Series
          argumentField="category"
          valueField="value"
          colorField="color"
        >
          <Label visible={true} format="fixedPoint" customizeText={(e) => `${e.valueText} سفارش`}>
            <Font size={14} color="#fff" weight="bold" />
            <Connector visible={true} width={1} />
          </Label>
        </Series>
        <Legend
          horizontalAlignment="center"
          verticalAlignment="bottom"
          itemTextPosition="right"
        />
        <Title text="درصد سفارشات ماهانه نسبت به کل" />
        <Tooltip enabled={true} customizeTooltip={customizeTooltip} />
        <Export enabled={true} />
      </PieChart>
      <div className="text-center mt-4">
        <p className="text-gray-600">
          <span className="font-semibold text-[#00a491]">سفارشات ماه:</span>{" "}
          {monthlyOrders.toLocaleString()} سفارش
        </p>
        <p className="text-gray-600">
          <span className="font-semibold text-[#1662a3]">سفارشات کل:</span>{" "}
          {totalOrders.toLocaleString()} سفارش
        </p>
      </div>
    </div>
  );
};

export default OrdersChart;
