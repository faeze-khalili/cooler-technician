import React, { useMemo } from "react";
import {
  Chart,
  Series,
  ArgumentAxis,
  ValueAxis,
  Title,
  Tooltip,
  Legend,
  Export,
  Grid
} from "devextreme-react/chart";

const DeliveryChart = ({ data }) => {
  const items = data?.Items || [];

  const dailyCounts = useMemo(() => {
    const counter = {};

    for (let item of items) {
      const date = item?.DeliveryTimeDisplay?.split(" - ")?.[0]?.trim();
      if (!date) continue;
      counter[date] = (counter[date] || 0) + 1;
    }

    return Object.entries(counter).slice(-10).map(([date, count]) => ({
      date,
      count,
    }));
  }, [items]);

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-lg border border-blue-100 font-iranyekan">
      <h2 className="text-center font-bold text-lg text-blue-800 mb-6 flex items-center justify-center gap-2">
        📈 آمار تحویل در ۱۰ روز اخیر
      </h2>

      {dailyCounts.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          ⚠️ داده‌ای برای نمایش وجود ندارد
        </div>
      ) : (
        <Chart
          id="delivery-bar-chart"
          dataSource={dailyCounts}
          rtlEnabled
          palette="Soft"
          className="w-full"
        >
          <ArgumentAxis>
            <Grid visible={false} />
            <Title text="تاریخ (شمسی)" />
          </ArgumentAxis>

          <ValueAxis>
            <Title text="تعداد سفارش‌ها" />
          </ValueAxis>

          <Series
            valueField="count"
            argumentField="date"
            name="تعداد تحویل"
            type="bar"
            color="#34d399"
          />

          <Tooltip
            enabled
            customizeTooltip={(info) => ({
              text: `${info.argumentText} : ${info.value} سفارش`,
            })}
          />
          <Legend visible={false} />
          <Export enabled={false} />
        </Chart>
      )}
    </div>
  );
};

export default DeliveryChart;
