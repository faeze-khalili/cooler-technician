// components/customer/CustomerDashboard.js
import React from "react";
import OrderDetails from "./OrderDetails";
import TechnicianInfo from "./TechnicianInfo";
import OrderStatus from "./OrderStatus";
import SupportButton from "./SupportButton";

const CustomerDashboard = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded-xl shadow-xl space-y-6">
      <h2 className="text-3xl font-bold text-[#00a491] mb-4 text-center">
        داشبورد مشتری
      </h2>
      <OrderStatus />
      <OrderDetails />
      <TechnicianInfo />
      <SupportButton />
    </div>
  );
};

export default CustomerDashboard;
