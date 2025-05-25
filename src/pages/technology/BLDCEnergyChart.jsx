import React from "react";
import {
  Chart,
  Series,
  ArgumentAxis,
  ValueAxis,
  Legend,
  Export,
  Tooltip,
  Title,
} from "devextreme-react/chart";

const BLDCEnergyChart = () => {
  const data = [
    { hour: "0:00", BLDC: 230, OldMotor: 500 },
    { hour: "1:00", BLDC: 180, OldMotor: 500 },
    { hour: "2:00", BLDC: 0, OldMotor: 500 },
    { hour: "3:00", BLDC: 0, OldMotor: 500 },
    { hour: "4:00", BLDC: 160, OldMotor: 500 },
    { hour: "5:00", BLDC: 200, OldMotor: 500 },
    { hour: "6:00", BLDC: 250, OldMotor: 500 },
    { hour: "7:00", BLDC: 300, OldMotor: 500 },
    { hour: "8:00", BLDC: 350, OldMotor: 500 },
    { hour: "9:00", BLDC: 400, OldMotor: 500 },
    { hour: "10:00", BLDC: 450, OldMotor: 750 },
    { hour: "11:00", BLDC: 460, OldMotor: 750 },
    { hour: "12:00", BLDC: 470, OldMotor: 750 },
    { hour: "13:00", BLDC: 480, OldMotor: 750 },
    { hour: "14:00", BLDC: 490, OldMotor: 750 },
    { hour: "15:00", BLDC: 480, OldMotor: 750 },
    { hour: "16:00", BLDC: 470, OldMotor: 750 },
    { hour: "17:00", BLDC: 440, OldMotor: 750 },
    { hour: "18:00", BLDC: 410, OldMotor: 750 },
    { hour: "19:00", BLDC: 370, OldMotor: 750 },
    { hour: "20:00", BLDC: 330, OldMotor: 750 },
    { hour: "21:00", BLDC: 290, OldMotor: 500 },
    { hour: "22:00", BLDC: 250, OldMotor: 500 },
    { hour: "23:00", BLDC: 220, OldMotor: 500 },
  ];

  return (
    <div className="w-full rounded-xl shadow p-4">
      <h3 className="text-center font-bold text-lg text-blue-800 mb-4">
        میزان صرفه‌جویی مصرف انرژی کولرهای BLDC
      </h3>

      <Chart
        id="bldc-energy-chart"
        dataSource={data}
        rtlEnabled={true}
        className="text-xs"
      >
        <ArgumentAxis title="ساعات شبانه‌روز" />
        <ValueAxis title="نرخ مصرف انرژی (W)" />

        <Series
          valueField="OldMotor"
          name="مصرف موتورهای قدیمی"
          argumentField="hour"
          type="area"
          color="#dc2626"
          opacity={0.3}
        />
        <Series
          valueField="BLDC"
          name="مصرف موتورهای BLDC"
          argumentField="hour"
          type="area"
          color="#22c55e"
          opacity={0.7}
        />

        <Legend verticalAlignment="bottom" horizontalAlignment="center" />
        <Tooltip enabled={true} />

        {/* ✅ فعال‌سازی Export */}
        <Export
          enabled={true}
          formats={['PNG', 'PDF', 'SVG']}
          fileName="نمودار_مصرف_BLDC"
          printingEnabled={true}
        />

      </Chart>
    </div>
  );
};

export default BLDCEnergyChart;
