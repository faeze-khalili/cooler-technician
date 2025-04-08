// components/OrdersLineChart.js
import React from "react";
import Chart, {
  ArgumentAxis,
  Series,
  Label,
  Legend,
  Title,
  Tooltip,
  CommonSeriesSettings,
  Grid,
  Export,
  Font,
} from "devextreme-react/chart";
import { useDashboard } from "../../../context/DashboardContext";

const OrdersLineChart = () => {
  const { monthlyOrdersData = [] } = useDashboard();

  // 📊 داده‌های نمودار (فیک برای نمونه)
  const data = monthlyOrdersData.length
    ? monthlyOrdersData
    : [
        { month: "فروردین", orders: 120 },
        { month: "اردیبهشت", orders: 200 },
        { month: "خرداد", orders: 150 },
        { month: "تیر", orders: 250 },
        { month: "مرداد", orders: 300 },
        { month: "شهریور", orders: 180 },
        { month: "مهر", orders: 230 },
        { month: "آبان", orders: 290 },
        { month: "آذر", orders: 320 },
        { month: "دی", orders: 280 },
        { month: "بهمن", orders: 310 },
        { month: "اسفند", orders: 350 },
      ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl mx-auto my-6">
     
      <Chart
        dataSource={data}
        palette={["#00a491", "#1662a3"]}
        className="max-h-[400px]"
      >
        <CommonSeriesSettings
          argumentField="month"
          valueField="orders"
          type="area"
        />
        <Series
          name="تعداد سفارشات"
          color="#00a491"
          opacity={0.6}
          point={{ size: 8 }}
        />
        <ArgumentAxis>
          <Label
            rotationAngle={0}
            font={{ family: "inherit", size: 14, weight: 500, color: "#333" }}
          />
          <Grid visible={true} />
        </ArgumentAxis>
        <Legend
          verticalAlignment="bottom"
          horizontalAlignment="center"
          font={{ family: "inherit", size: 14, weight: 500 }}
        />
        
        {/* ✅ اصلاح فونت تایتل */}
        <Title text="روند تعداد سفارشات در طول ماه">
          <Font family="Vazir" size={20} weight="normal" />
        </Title>

        <Tooltip
          enabled={true}
          customizeTooltip={(arg) => ({
            text: `ماه ${arg.argumentText}:\n${arg.valueText} سفارش`,
          })}
          font={{ family: "inherit", size: 14 }}
        />
        <Export enabled={true} />
      </Chart>
    </div>
  );
};

export default OrdersLineChart;
