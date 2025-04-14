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

const IncomChart = () => {
  // 📊 Fake Data
  const monthlyIncome = 5000000; // Example: 5,000,000 تومان
  const totalIncome = 20000000; // Example: 20,000,000 تومان

  // 📊 داده‌های نمودار
  const data = [
    { category: "درآمد ماه جاری", value: monthlyIncome, color: "#00a491" },
    { category: "درآمد کل", value: totalIncome - monthlyIncome, color: "#1662a3" },
  ];

  // 💡 مدیریت نمایش اطلاعات هنگام هاور
  const customizeTooltip = (arg) => ({
    text: `${arg.argumentText}: ${arg.percentText} (${arg.value.toLocaleString()} تومان)`,
  });

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl mx-auto my-6">
      <PieChart
        id="pie"
        dataSource={data}
        palette={["#00a491", "#1662a3"]}
        className="max-h-[400px]"
        type="doughnut"
        size={{ height: 300 }}
        innerRadius={0.4}
        title="درآمد ماهانه"
        font={{ family: "Vazir", size: 14, weight: 500, color: "#333" }}
      >
        <Series
          argumentField="category"
          valueField="value"
          colorField="color"
        >
          <Label visible={true} format="fixedPoint" customizeText={(e) => `${e.valueText} تومان`}>
            <Font size={14} color="#fff" weight="bold" />
            <Connector visible={true} width={1} />
          </Label>
        </Series>
        <Legend
          horizontalAlignment="center"
          verticalAlignment="bottom"
          itemTextPosition="right"
        />
        <Title text="درصد درآمد ماهانه نسبت به کل" />
        <Tooltip enabled={true} customizeTooltip={customizeTooltip} />
        <Export enabled={true} />
      </PieChart>
      <div className="text-center mt-4">
        <p className="text-gray-600">
          <span className="font-semibold text-[#00a491]">درآمد ماه:</span>{" "}
          {monthlyIncome.toLocaleString()} تومان
        </p>
        <p className="text-gray-600">
          <span className="font-semibold text-[#1662a3]">درآمد کل:</span>{" "}
          {totalIncome.toLocaleString()} تومان
        </p>
      </div>
    </div>
  );
};

export default IncomChart;
