// import React from "react";
// import TabPanel, { Item } from "devextreme-react/tab-panel";
// import CashPayment from "./CashPayment";
// import InstallmentPayment from "./InstallmentPayment";
// import { FaMoneyBillWave, FaUniversity } from "react-icons/fa";

// const PaymentTabs = () => {
//   return (
//     <div className="mx-auto bg-white text-blue-900 shadow-lg rounded-xl overflow-hidden border border-gray-300 w-full max-w-3xl">
//       <TabPanel
//         animationEnabled={true} // ✅ نمایش انیمیشن تغییر تب
//         swipeEnabled={true} // ✅ فعال کردن تغییر تب با سوایپ در موبایل
//         height="auto" // ✅ تنظیم ارتفاع خودکار بر اساس محتوای تب
//         width="100%" // ✅ جلوگیری از نمایش همزمان تب‌ها
//         scrollingEnabled={true} // ✅ فعال‌سازی اسکرول در تب‌ها
//         deferRendering={true} // ✅ جلوگیری از رندر همزمان همه تب‌ها
//         tabPosition="top"
//         className="p-4 font-vazir min-h-[250px] text-center"
//         selectedItemClassName="bg-[#F96E2A] text-white font-bold"
//         itemTitleRender={(data) => (
//           <div
//             className="flex items-center justify-center gap-2 px-4 py-3 w-full cursor-pointer transition rounded-t-md 
//             hover:bg-gray-100 active:bg-[#F96E2A] active:text-white border-b-4 border-transparent hover:border-[#F96E2A]"
//           >
//             {data.icon}
//             <span className="font-semibold">{data.title}</span>
//           </div>
//         )}
//       >
//         {/* ✅ تب پرداخت نقدی */}
//         <Item title="پرداخت نقدی" icon={<FaMoneyBillWave className="text-xl" />}>
//           <CashPayment />
//         </Item>

//         {/* ✅ تب پرداخت اقساطی */}
//         <Item title="پرداخت اقساطی" icon={<FaUniversity className="text-xl" />}>
//           <InstallmentPayment />
//         </Item>
//       </TabPanel>
//     </div>
//   );
// };

// export default PaymentTabs;
import React, { useState } from "react";
import CashPayment from "./CashPayment";
import InstallmentPayment from "./InstallmentPayment";
import { FaMoneyBillWave, FaUniversity } from "react-icons/fa";

const PaymentTabs = () => {
  const [activeTab, setActiveTab] = useState("cash"); // ✅ کنترل تب فعال

  return (
    <div className="mx-auto bg-white text-blue-900 rounded-xl overflow-hidden border border-gray-300 w-full max-w-3xl">
      {/* ✅ نوار تب‌ها */}
      <div className="flex border-b-2 border-gray-300">
        <button
          className={`flex-1 py-3 flex items-center justify-center gap-2 text-lg font-semibold transition-colors 
          ${activeTab === "cash" ? "bg-[#F96E2A] text-white" : "bg-blue-50 text-gray-800 hover:bg-gray-200"}`}
          onClick={() => setActiveTab("cash")}
        >
          <FaMoneyBillWave className="text-xl" />
          پرداخت نقدی
        </button>

        <button
          className={`flex-1 py-3 flex items-center justify-center gap-2 text-lg font-semibold transition-colors 
          ${activeTab === "installment" ? "bg-[#F96E2A] text-white" : "bg-blue-50 text-gray-800 hover:bg-gray-200"}`}
          onClick={() => setActiveTab("installment")}
        >
          <FaUniversity className="text-xl" />
          پرداخت اقساطی
        </button>
      </div>

      {/* ✅ محتوای تب‌ها */}
      <div className="p-4 min-h-[250px]">
        {activeTab === "cash" && <CashPayment />}
        {activeTab === "installment" && <InstallmentPayment />}
      </div>
    </div>
  );
};

export default PaymentTabs;
