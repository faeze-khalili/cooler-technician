import React from "react";
import CircularGauge, {
  Geometry,
  Scale,
  RangeContainer,
  ValueIndicator,
  Title,
  Font,
  Range,
} from "devextreme-react/circular-gauge";
import { FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const MAX_ORDERS_PER_DAY = 5;

const OrdersGauge = ({ completedOrders }) => {
  const value = Math.min(completedOrders, MAX_ORDERS_PER_DAY);
  const percentage = (value / MAX_ORDERS_PER_DAY) * 100;

  const statusColor =
    percentage >= 100 ? "#22c55e" : percentage >= 50 ? "#facc15" : "#ef4444";

  const StatusIcon = percentage >= 100 ? FaCheckCircle : FaExclamationTriangle;

  return (
    <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-2xl shadow-xl h-[360px] flex flex-col justify-between my-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-bold text-gray-700">سفارشات امروز</h2>
        <span className="flex items-center gap-1 text-sm text-gray-500">
          <StatusIcon color={statusColor} />
          <span>{percentage >= 100 ? "تکمیل شد" : "در حال انجام"}</span>
        </span>
      </div>

      <CircularGauge
        id="orders-gauge"
        value={value}
        className="w-full h-full transition-all duration-700"
      >
        <Geometry startAngle={180} endAngle={0} />
        <Scale
          startValue={0}
          endValue={MAX_ORDERS_PER_DAY}
          tickInterval={1}
          label={{ font: { size: 12 } }}
        />
        <RangeContainer>
          <Range startValue={0} endValue={MAX_ORDERS_PER_DAY} color="#f3f4f6" />
        </RangeContainer>
        <ValueIndicator type="rangeBar" color="#1e40af" baseValue={0} />

        <ValueIndicator
          type="needle"
          color="#1e40af"
          spindleSize={8}
          spindleGapSize={4}
        />

        <Title text={`${MAX_ORDERS_PER_DAY} سفارش ${value} از`}>
            <Font size={20} weight={500} />
        </Title>
      </CircularGauge>

      <div className="text-center text-sm text-gray-600 mt-1">
        تکمیل {Math.round(percentage)}٪
      </div>
    </div>
  );
};

export default OrdersGauge;
