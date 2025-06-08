import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useDashboard } from "../../hooks/useDashboard";

import OrderDetails from "../../components/customer/OrderDetails";
import OrderProgress from "../../components/customer/OrderProgress";
import OrdersAccordion from "../../components/customer/OrdersAccordion";
import HeaderUser from "../../components/navbar/HeaderUser";
import OrderSummaryBanner from "../../components/customer/OrderSummaryBanner";
import TechnicianInfo from "../../components/customer/TechnesianInfo";
import UserInfo from "../../components/customer/UserInfo";
import SupportButton from "../../components/customer/SupportButton";

import { FaClipboardList } from "react-icons/fa";

const UserDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const {
    orders,
    currentOrder,
    loading,
    error,
    loadAllOrders,
    loadOrderDetail,
  } = useDashboard();

  const [activeOrderId, setActiveOrderId] = useState(null);

  useEffect(() => {
    loadAllOrders();
  }, []);

  const handleSelectOrder = async (orderId) => {
    await loadOrderDetail(orderId);
    setActiveOrderId(orderId);
  };

  const orderInfo = currentOrder || {};

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 min-h-screen py-4">
      <HeaderUser />

      <div className="p-2 lg:p-6 max-w-5xl mx-auto space-y-6">
        <section
          className="bg-white shadow-md rounded-lg p-4 lg:p-6"
          id="orders-section"
        >
          <h2 className="text-xl font-bold text-center text-blue-900 mb-4">
            پیگیری سفارشات
          </h2>

          {Array.isArray(orders) && orders.length > 0 ? (
            <OrdersAccordion
              orders={orders}
              onSelect={handleSelectOrder}
              selectedId={activeOrderId}
              user={user}
              currentOrder={currentOrder}
            />
          ) : (
            <p className="text-center text-gray-600">هیچ سفارشی وجود ندارد.</p>
          )}
          <section
            className="bg-white shadow-md rounded-lg p-4 lg:p-6"
            id="user-info-section"
          >
            <OrderSummaryBanner
              orderInfo={{
                DeliveryCode: orderInfo?.DeliveryCode,
                InstallationCode: orderInfo?.InstallationCode,
                VisitTime: orderInfo?.VisitTime,
                DeliveryTime: orderInfo?.DeliveryTime,
              }}
              title="داشبورد"
              description="مدیریت و پیگیری سفارشات"
              icon={<FaClipboardList />}
              iconColor="text-blue-500"
              bgColor="bg-blue-100"
              textColor="text-blue-800"
              user={user}
            />

            {loading && (
              <p className="text-center text-blue-700">در حال بارگیری...</p>
            )}
            {error && (
              <p className="text-red-500 text-center">
                خطا در بارگذاری اطلاعات
              </p>
            )}
            {currentOrder && (
              <div className="mt-6">
                {typeof currentOrder?.Status === "number" && (
                  <OrderProgress currentStep={currentOrder.Status} />
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
                  <OrderDetails data={currentOrder} />

                  {currentOrder?.AssignedTechnician ? (
                    <TechnicianInfo
                      technician={currentOrder.AssignedTechnician}
                    />
                  ) : (
                    <p className="text-sm text-center text-gray-500">
                      نصاب هنوز تعیین نشده است.
                    </p>
                  )}
                </div>
              </div>
            )}
          </section>
        </section>

        {/* <section className="bg-white shadow-md rounded-lg p-4 lg:p-6" id="user-info-section">
          <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
            اطلاعات پروفایل کاربری
          </h2>

          {/* <UserInfo user={user} /> */}

        {/* <OrderSummaryBanner
          orderInfo={{
            DeliveryCode: orderInfo?.DeliveryCode,
            InstallationCode: orderInfo?.InstallationCode,
            VisitTime: orderInfo?.VisitTime,
            DeliveryTime: orderInfo?.DeliveryTime,
          }}
          title="داشبورد"
          description="مدیریت و پیگیری سفارشات"
          icon={<FaClipboardList />}
          iconColor="text-blue-500"
          bgColor="bg-blue-100"
          textColor="text-blue-800"
          user={user}
        />

        {loading && (
          <p className="text-center text-blue-700">در حال بارگیری...</p>
        )}
        {error && (
          <p className="text-red-500 text-center">خطا در بارگذاری اطلاعات</p>
        )}
        
        </section> */}

        <section
          className="bg-white shadow-md rounded-lg p-4 lg:p-6"
          id="support-section"
        >
          <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
            تماس با پشتیبانی
          </h2>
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
