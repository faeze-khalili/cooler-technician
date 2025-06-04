import React from "react";
import Chart, {
  ArgumentAxis,
  ValueAxis,
  CommonSeriesSettings,
  Series,
  Legend,
  Tooltip,
  Export,
  Title,
  ScrollBar,
  Crosshair,
  ZoomAndPan,
  Grid,
  Label,
  Font
} from "devextreme-react/chart";

// ✅ داده‌های واقعی استخراج‌شده از تصویر
const chartData = [
  { hour: "0:00", classic: 500, bldc: 220, temp: 33 },
  { hour: "1:00", classic: 500, bldc: 190, temp: 31 },
  { hour: "2:00", classic: 500, bldc: 180, temp: 30 },
  { hour: "3:00", classic: 500, bldc: 180, temp: 29 },
  { hour: "4:00", classic: 500, bldc: 180, temp: 28 },
  { hour: "5:00", classic: 500, bldc: 200, temp: 29 },
  { hour: "6:00", classic: 500, bldc: 240, temp: 30 },
  { hour: "7:00", classic: 500, bldc: 270, temp: 32 },
  { hour: "8:00", classic: 500, bldc: 310, temp: 34 },
  { hour: "9:00", classic: 500, bldc: 360, temp: 36 },
  { hour: "10:00", classic: 750, bldc: 420, temp: 37 },
  { hour: "11:00", classic: 750, bldc: 440, temp: 39 },
  { hour: "12:00", classic: 750, bldc: 460, temp: 40 },
  { hour: "13:00", classic: 750, bldc: 460, temp: 41 },
  { hour: "14:00", classic: 750, bldc: 460, temp: 41 },
  { hour: "15:00", classic: 750, bldc: 460, temp: 41 },
  { hour: "16:00", classic: 750, bldc: 460, temp: 40 },
  { hour: "17:00", classic: 750, bldc: 440, temp: 39 },
  { hour: "18:00", classic: 750, bldc: 400, temp: 37 },
  { hour: "19:00", classic: 750, bldc: 340, temp: 35 },
  { hour: "20:00", classic: 600, bldc: 300, temp: 33 },
  { hour: "21:00", classic: 500, bldc: 270, temp: 31 },
  { hour: "22:00", classic: 500, bldc: 240, temp: 29 },
  { hour: "23:00", classic: 500, bldc: 220, temp: 28 },
];


const BldcComparisonChart = () => {
  return (
    <div className="w-full rounded-xl shadow p-4">

    <h3 className="text-center font-bold text-lg text-blue-800 mb-4">
      میزان صرفه جویی در مصرف برق
</h3>
    <Chart
      id="bldc-comparison"
      dataSource={chartData}
      rtlEnabled={true}
      palette="Bright"
      className="w-full max-w-6xl mx-auto"
    >
      {/* عنوان */}
      {/* <Title text="مقایسه مصرف انرژی کولرهای آبی پرمصرف قدیمی با کولرهای نسل جدید BLDC">
        <Font family="Vazir" size={18} weight={700} color="#1e293b" />
      </Title> */}

      {/* تنظیمات سری‌ها */}
      <CommonSeriesSettings argumentField="hour" />

      <Series
        valueField="classic"
        name="نرخ مصرف کولر آبی معمولی"
        type="bar"
        color="#f87171"
      />
      <Series
        valueField="bldc"
        name="نرخ مصرف کولرهای BLDC"
        type="bar"
        color="#4ade80"
      />
      <Series
        valueField="temp"
        name="دمای محیط در طول شبانه‌روز"
        type="spline"
        axis="tempAxis"
        color="#0ea5e9"
      />

      {/* محور افقی */}
      <ArgumentAxis>
        <Grid visible={true} />
        <Label rotationAngle={45}>
          <Font family="Vazir" size={12} />
        </Label>
      </ArgumentAxis>

      {/* محور مصرف انرژی */}
      <ValueAxis name="default">
        <Title text="نرخ مصرف انرژی (W)">
          <Font family="Vazir" size={14} />
        </Title>
      </ValueAxis>

      {/* محور دما */}
      <ValueAxis name="tempAxis" position="right" showZero={false}>
        <Title text="دمای محیط (°C)">
          <Font family="Vazir" size={14} />
        </Title>
      </ValueAxis>

      {/* راهنما */}
      <Legend verticalAlignment="bottom" horizontalAlignment="center">
        <Font family="Vazir" size={13} />
      </Legend>

      {/* امکانات جانبی */}
      <Tooltip enabled={true} shared={true} />
      <Export
        enabled={true}
        formats={["PNG", "JPEG", "PDF", "SVG"]}
        fileName="نمودار_مقایسه_BLDC"
      />
      <ScrollBar visible={true} />
      <ZoomAndPan argumentAxis="both" valueAxis="both" allowMouseWheel allowTouchGestures />
      <Crosshair enabled={true} color="#000" width={1} dashStyle="dot" />
    </Chart>
    </div>
  );
};

export default BldcComparisonChart;
