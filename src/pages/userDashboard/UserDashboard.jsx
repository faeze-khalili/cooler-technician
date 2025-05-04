import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import { fetchOrders } from "../../redux/slices/userDashboardSlice";
import OrdersStatus from "../../components/customer/OrderStatus";
import SupportButton from "../../components/customer/SupportButton";
import TechnicianInfo from "../../components/customer/TechnesianInfo";
import OrderDetails from "../../components/customer/OrderDetails";
import OrderProgress from "../../components/customer/OrderProgress";
import HeaderUser from "../../components/navbar/HeaderUser";
import OrdersAccordion from "../../components/customer/OrdersAccordion";
import UserInfo from "../../components/customer/UserInfo";
import OrderSummaryBanner from "../../components/customer/OrderSummaryBanner";

const UserDashboard = () => {
  const [activeOrder, setActiveOrder] = useState("current-order");
  const [orderData, setOrderData] = useState({
    currentOrder: null,
    previousOrders: [],
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) {
      // navigate("/loginU");
    } else if (user?.role && user.role !== "customer") {
      // navigate("/loginU");
    }
  }, [user, navigate]);

  const handleSelectOrder = (orderType) => {
    setActiveOrder(orderType);
  };

  
  useEffect(() => {
    const getData = async () => {
      try {
        // await new Promise((res) => setTimeout(res, 1000)); // شبیه‌سازی delay
        const mockData = {
          currentOrder: {
            id: 101,
            title: "نصب موتور کولر ",
            date: "1404/02/01",
            status: "در حال انجام",
            description: "در انتظار قطعه یدکی",
          },
          previousOrders: [
            {
              id: 99,
              title: "نصب موتور کولر2",
              date: "1403/11/05",
              status: "اتمام یافته",
            },
            {
              id: 98,
              title: "تعمیر کولر",
              date: "1403/09/18",
              status: "لغو شده",
            },
          ],
        };
        setOrderData(mockData);
      } catch (error) {
        console.error("خطا در دریافت داده سفارش:", error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 min-h-screen py-4">
      <HeaderUser />
      <div className="p-2 lg:p-6 max-w-5xl mx-auto space-y-6">
        <OrderSummaryBanner
          orderInfo={{
            deliveryCode: "DV-654123",
            confirmationCode: "CN-879641",
            visitTime: "1403/02/05 - ساعت ۱۴:۰۰",
            deliveryTime: "1403/02/06 - ساعت ۱۷:۳۰",
          }}
          user={user}
        />
        <section
          id="orders-section"
          className="p-4 lg:p-6 bg-white shadow-md rounded-lg"
        >
          <h1 className="text-xl font-bold text-center text-blue-900 mb-6">
            پیگیری سفارش و مشاهده روند انجام سفارش
          </h1>

          {loading ? (
            <p className="text-center text-blue-700">در حال بارگیری...</p>
          ) : (
            <div className="flex flex-col gap-6">
              {/* <div className="w-full bg-white rounded-md p-2 lg:p-4 shadow-md mb-4">
                <OrdersAccordion onSelect={handleSelectOrder} />
              </div> */}

              <div className="w-full bg-white rounded-md p-2 lg:p-4 shadow-md">
                {activeOrder === "current-order" && (
                  <div id="current-order">
                    {/* <h2 className="text-xl font-semibold text-blue-900">
                      پیگیری سفارش فعلی
                    </h2> */}
                    <OrderProgress currentStep={3} />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
                      {orderData.currentOrder ? (
                        <OrderDetails data={orderData.currentOrder} />
                      ) : (
                        <p className="text-center text-gray-600">
                          هیچ سفارش فعالی وجود ندارد.
                        </p>
                      )}
                      <TechnicianInfo />
                    </div>
                  </div>
                )}

                {activeOrder === "new-order" && (
                  <div id="new-order">
                    <h2 className="text-xl font-semibold text-blue-900">
                      ایجاد سفارش جدید
                    </h2>
                    <p>
                      برای ایجاد سفارش جدید، به{" "}
                      <Link
                        to="/repair"
                        className="text-primary-blue hover:underline"
                      >
                        صفحه ثبت سفارش
                      </Link>{" "}
                      مراجعه کنید.
                    </p>
                  </div>
                )}

                {activeOrder === "previous-orders" && (
                  <div id="previous-orders">
                    <h2 className="text-xl font-semibold text-blue-900">
                      سفارش‌های پیشین
                    </h2>
                    {orderData.previousOrders.length ? (
                      <ul className="list-disc list-inside">
                        {orderData.previousOrders.map((order) => (
                          <li key={order.id} className="my-2">
                            {order.title} - {order.date}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>هیچ سفارشی یافت نشد.</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        <section
          id="profile-section"
          className="p-4 lg:p-6 bg-white shadow-md rounded-lg"
        >
          <h1 className="text-2xl font-bold text-center text-blue-900 mb-6">
            اطلاعات پروفایل کاربری
          </h1>
          <UserInfo user={user} />
          {user?.phone && (
            <p className="text-center text-blue-800 mt-4">
              شماره تماس: <span className="font-semibold">{user.phone}</span>
            </p>
          )}
        </section>

        <section
          id="support-section"
          className="p-4 lg:p-6 bg-white shadow-md rounded-lg"
        >
          <h1 className="text-2xl font-bold text-center text-blue-900 mb-6">
            تماس با پشتیبانی
          </h1>
          <p className="text-center mb-4">
            اگر سوالی دارید یا نیاز به کمک دارید، لطفاً با ما تماس بگیرید.
          </p>
          <SupportButton />
        </section>
      </div>
    </div>
  );
};

export default UserDashboard;
// src/pages/UserDashboard.jsx
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, useNavigate } from "react-router-dom";
// import { fetchOrders, fetchOrderDetails, resetOrderDetails } from "../../redux/slices/userDashboardSlice";
// import HeaderUser from "../../components/navbar/HeaderUser";
// import UserInfo from "../../components/customer/UserInfo";
// import SupportButton from "../../components/customer/SupportButton";

// const UserDashboard = () => {
//   const [selectedOrderId, setSelectedOrderId] = useState(null);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const { user } = useSelector((state) => state.auth);
//   const { orders, orderDetails, loadingOrders, loadingOrderDetails } = useSelector((state) => state.userDashboard);

//   useEffect(() => {
//     if (!user) {
//       // navigate("/loginU");
//     } else if (user.role !== "customer") {
//       // navigate("/loginU");
//     } else {
//       dispatch(fetchOrders());
//     }
//   }, [user, dispatch, navigate]);

//   const handleViewDetails = (orderId) => {
//     setSelectedOrderId(orderId);
//     dispatch(fetchOrderDetails(orderId));
//   };

//   const handleBackToList = () => {
//     setSelectedOrderId(null);
//     dispatch(resetOrderDetails());
//   };

//   if (loadingOrders) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <p className="text-xl text-blue-700">در حال بارگیری سفارشات...</p>
//       </div>
//     );
//   }

//   const currentOrders = orders.filter(order => order.Status === "در حال انجام");
//   const previousOrders = orders.filter(order => order.Status !== "در حال انجام");

//   return (
//     <div className="bg-gradient-to-r from-blue-50 to-blue-100 min-h-screen py-6">
//       <HeaderUser />
//       <div className="max-w-5xl mx-auto p-4 space-y-8">

//         {/* بخش اطلاعات کاربر */}
//         <section className="bg-white rounded-lg shadow-md p-6">
//           <h2 className="text-2xl font-bold text-blue-900 mb-4">اطلاعات کاربری</h2>
//           <UserInfo user={user} />
//           {user?.phone && (
//             <p className="mt-4 text-blue-800">
//               شماره تماس: <span className="font-semibold">{user.phone}</span>
//             </p>
//           )}
//         </section>

//         {/* بخش سفارشات */}
//         <section className="bg-white rounded-lg shadow-md p-6">
//           <h2 className="text-2xl font-bold text-blue-900 mb-4">سفارشات شما</h2>

//           {/* اگر جزئیات انتخاب شده */}
//           {selectedOrderId && orderDetails ? (
//             <div>
//               {loadingOrderDetails ? (
//                 <p className="text-center text-blue-700">در حال بارگیری جزئیات...</p>
//               ) : (
//                 <div>
//                   <h3 className="text-xl font-semibold mb-4">جزئیات سفارش</h3>
//                   <p><strong>عنوان سرویس:</strong> {orderDetails.ServiceTitle}</p>
//                   <p><strong>تاریخ بازدید:</strong> {orderDetails.VisitTime}</p>
//                   <p><strong>کد تایید:</strong> {orderDetails.ConfirmationCode}</p>
//                   <p><strong>وضعیت:</strong> {orderDetails.Status}</p>
//                   {/* هر فیلدی که از دیتات میخوای اینجا نشون بده */}
//                   <button
//                     onClick={handleBackToList}
//                     className="mt-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
//                   >
//                     بازگشت به لیست سفارشات
//                   </button>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <div className="space-y-6">

//               {/* سفارش فعلی */}
//               <div>
//                 <h3 className="text-lg font-semibold text-blue-800 mb-2">سفارشات در حال انجام</h3>
//                 {currentOrders.length ? (
//                   <ul className="space-y-2">
//                     {currentOrders.map((order) => (
//                       <li key={order.id} className="flex justify-between items-center border-b pb-2">
//                         <span>{order.ServiceTitle} - {order.VisitTime}</span>
//                         <button
//                           onClick={() => handleViewDetails(order.id)}
//                           className="text-primary-blue underline hover:text-blue-600"
//                         >
//                           مشاهده جزئیات
//                         </button>
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p>هیچ سفارش فعالی وجود ندارد.</p>
//                 )}
//               </div>

//               {/* سفارشات قبلی */}
//               <div>
//                 <h3 className="text-lg font-semibold text-blue-800 mb-2">سفارشات قبلی</h3>
//                 {previousOrders.length ? (
//                   <ul className="space-y-2">
//                     {previousOrders.map((order) => (
//                       <li key={order.id} className="flex justify-between items-center border-b pb-2">
//                         <span>{order.ServiceTitle} - {order.VisitTime}</span>
//                         <button
//                           onClick={() => handleViewDetails(order.id)}
//                           className="text-primary-blue underline hover:text-blue-600"
//                         >
//                           مشاهده جزئیات
//                         </button>
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p>هیچ سفارش قبلی ثبت نشده است.</p>
//                 )}
//               </div>

//             </div>
//           )}
//         </section>

//         {/* بخش پشتیبانی */}
//         <section className="bg-white rounded-lg shadow-md p-6 text-center">
//           <h2 className="text-2xl font-bold text-blue-900 mb-4">پشتیبانی</h2>
//           <p className="mb-4">اگر سوالی دارید، تیم پشتیبانی ما آماده کمک به شماست.</p>
//           <SupportButton />
//         </section>

//       </div>
//     </div>
//   );
// };

// export default UserDashboard;
