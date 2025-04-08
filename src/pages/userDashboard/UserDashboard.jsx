import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import OrdersStatus from "../../components/customer/OrderStatus";
import SupportButton from "../../components/customer/SupportButton";
import TechnicianInfo from "../../components/customer/TechnesianInfo";
import OrderDetails from "../../components/customer/OrderDetails";
import OrderProgress from "../../components/customer/OrderProgress";
import HeaderUser from "../../components/navbar/HeaderUser";
import OrdersAccordion from "../../components/customer/OrdersAccordion";
import { User } from "devextreme-react/cjs/chat";
import UserInfo from "../../components/customer/UserInfo";
// import { fetchOrderData } from "../../api/orders"; // تابع دریافت داده از بک‌اند

const UserDashboard = () => {
  const [activeOrder, setActiveOrder] = useState("current-order");
  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(true);

  // تابع به‌روزرسانی محتوای فعال
  const handleSelectOrder = (orderType) => {
    setActiveOrder(orderType);
  };

  // گرفتن داده‌ها از بک‌اند
  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchOrderData();
        setOrderData(data);
      } catch (error) {
        console.error("Error fetching order data:", error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 min-h-screen py-4">
      <HeaderUser />
      <div className="p-4 lg:p-8 max-w-5xl mx-auto space-y-6">
        <section
          id="orders-section"
          className="p-4 lg:p-6 bg-white shadow-md rounded-lg"
        >
          <h1 className="text-2xl font-bold text-center text-blue-900 mb-6">
            پیگیری سفارش و مشاهده روند انجام سفارش
          </h1>

          {loading ? (
            <p className="text-center text-blue-700">در حال بارگیری...</p>
          ) : (
            <div className="flex flex-col gap-6">
              <div className="w-full h-auto bg-white rounded-md p-2 lg:p-4 shadow-md mb-4">
                <OrdersAccordion onSelect={handleSelectOrder} />
              </div>

              <div className="lg:w-full bg-white rounded-md p-2 lg:p-4 shadow-md">
                {activeOrder === "current-order" && (
                  <>
                    <div id="current-order">
                      <h2 className="text-xl font-semibold text-blue-900">
                        پیگیری سفارش فعلی
                      </h2>

                      <OrderProgress currentStep={3} />
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
                        <OrderDetails data={orderData.currentOrder} />
                        <TechnicianInfo />
                      </div>
                      {/* <OrdersStatus /> */}
                    </div>
                  </>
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
                    {orderData.previousOrders?.length ? (
                      <ul>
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

        {/* اطلاعات تکنیسین */}
        <section
          id="profile-section"
          className="p-4 lg:p-6 bg-white shadow-md rounded-lg"
        >
          <h1 className="text-2xl font-bold text-center text-blue-900 mb-6">
            اطلاعات پروفایل کاربری
          </h1>
          <UserInfo />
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
        {/* پشتیبانی */}
      </div>
    </div>
  );
};

export default UserDashboard;
