import React from "react";
import Chart, { 
  ArgumentAxis, 
  ValueAxis, 
  Series, 
  Tooltip, 
  Label, 
  Crosshair, 
  Legend, 
  Grid 
} from "devextreme-react/chart";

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
    <div className="relative w-full mx-auto h-[500px] rounded-lg flex justify-center">
      <Chart 
        id="chart" 
        dataSource={chartData} 
        className="w-full"
      >
        {/* تغییر رنگ محورهای نمودار */}
        <ArgumentAxis
          tick={{ color: "#1E3A8A", visible: true }} // ✅ تغییر رنگ Tick
        >
          <Label font={{ size: 12, color: "#1E3A8A" }} /> {/* تغییر رنگ متن محور */}
          <Grid visible={false} />
        </ArgumentAxis>

        <ValueAxis
          tick={{ color: "#1E3A8A", visible: true }} // ✅ تغییر رنگ Tick
        >
          <Label font={{ size: 12, color: "#1E3A8A" }} />
          <Grid visible={false} />
        </ValueAxis>

        <Series 
          argumentField="month" 
          valueField="energy" 
          type="line" 
          color="#F96E2A"
          point={{ visible: true, size: 8 }} 
        />

        <Tooltip enabled={true} shared={true} />
        <Crosshair enabled={true} />
        <Legend visible={true} verticalAlignment="bottom" horizontalAlignment="center" />
      </Chart>
    </div>
  );
};

export default ChartComponent;
