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
  { month: "04 فروردین", energy: 100 },
  { month: "04 اردیبهشت", energy: 95 },
  { month: "04 خرداد", energy: 92 },
  { month: "04 تیر", energy: 94 },
  { month: "04 مرداد", energy: 80 },
  { month: "04 شهریور", energy: 85 },
  { month: "اردیبهشت 05", energy: 79 },
  {  month: "05 خرداد", energy: 90 },
  { month: "05 تیر", energy: 85 },
  { month: "05 مرداد", energy: 80 },
  { month: "05 شهریور", energy: 75 },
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
