import React from "react";
import { Chart, Series, ArgumentAxis, ValueAxis, Tooltip, Label } from "devextreme-react/chart";

const chartData = [
  { month: "فروردین", energy: 100 },
  { month: "اردیبهشت", energy: 95 },
  { month: "خرداد", energy: 90 },
  { month: "تیر", energy: 85 },
  { month: "مرداد", energy: 80 },
  { month: "شهریور", energy: 75 },
  { month: "مهر", energy: 70 },
  { month: "آبان", energy: 65 },
  { month: "آذر", energy: 60 },
  { month: "دی", energy: 55 },
  { month: "بهمن", energy: 50 },
  { month: "اسفند", energy: 45 },
];

const ChartComponent = () => {
  return (
    <div className="w-full h-[220px] sm:h-[320px] flex items-center">
      <Chart id="chart" dataSource={chartData} className="w-full">
        <ArgumentAxis>
          <Label font={{ size: 8 }} />
        </ArgumentAxis>
        <ValueAxis>
          <Label font={{ size: 8 }} />
        </ValueAxis>
        <Series argumentField="month" valueField="energy" type="line" color="#EF4444" />
        <Tooltip enabled={true} />
      </Chart>
    </div>
  );
};

export default ChartComponent;
