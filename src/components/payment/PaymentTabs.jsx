import React from "react";
import TabPanel, { Item } from "devextreme-react/tab-panel";
import CashPayment from "./CashPayment";
import InstallmentPayment from "./InstallmentPayment";
import { FaMoneyBillWave, FaUniversity } from "react-icons/fa";

const PaymentTabs = () => {
  return (
    <div className="mx-auto bg-white text-blue-900 shadow-lg rounded-xl overflow-hidden border border-gray-300 w-full max-w-3xl">
      <TabPanel
        animationEnabled={true}
        swipeEnabled={true}
        height="auto"
        scrollingEnabled={true}
        tabPosition="top"
        className="p-4 font-vazir min-h-[250px]"
        itemTitleRender={(data) => (
          <div className="flex items-center justify-center gap-2 px-4 py-3 w-full cursor-pointer transition rounded-t-md">
            {data.icon}
            <span className="font-semibold">{data.title}</span>
          </div>
        )}
        selectedItemClassName="bg-[#F96E2A] text-white font-bold"
      >
        {/* ✅ تب پرداخت نقدی */}
        <Item
          title="پرداخت نقدی"
          icon={<FaMoneyBillWave className="text-xl" />}
        >
          <CashPayment />
        </Item>

        {/* ✅ تب پرداخت اقساطی */}
        <Item
          title="پرداخت اقساطی"
          icon={<FaUniversity className="text-xl" />}
        >
          <InstallmentPayment />
        </Item>
      </TabPanel>
    </div>
  );
};

export default PaymentTabs;

