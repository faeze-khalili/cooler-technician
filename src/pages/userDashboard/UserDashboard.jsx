// import { useEffect, useState } from "react";
// import { useSelector } from "react-redux";
// import { useDashboard } from "../../hooks/useDashboard";

// import OrdersAccordion from "../../components/customer/OrdersAccordion";
// import HeaderUser from "../../components/navbar/HeaderUser";
// import UserInfoCard from "../../components/customer/UserInfoCard";
// import SupportButton from "../../components/customer/SupportButton";

// import { FaClipboardList } from "react-icons/fa";
// import ClipLoader from "react-spinners/ClipLoader"; // 🔄 Spinner

// const UserDashboard = () => {
//   const { user } = useSelector((state) => state.auth);

//   const {
//     orders,
//     currentOrder,
//     loading,
//     error,
//     loadAllOrders,
//     loadOrderDetail,
//   } = useDashboard();

//   const [activeOrderId, setActiveOrderId] = useState(null);

//   useEffect(() => {
//     loadAllOrders();
//   }, []);

//   const handleSelectOrder = async (orderId) => {
//     await loadOrderDetail(orderId);
//     setActiveOrderId(orderId);
//   };

//   return (
//     <div className="bg-gradient-to-r from-blue-50 to-blue-100 min-h-screen py-10">
//       <HeaderUser />

//       <div className="p-2 lg:p-6 max-w-5xl mx-auto space-y-6">
//         <section className="bg-white shadow-md rounded-lg p-4 lg:p-6" id="orders-section">
//           <h2 className="text-xl font-bold text-center text-blue-900 mb-4">پیگیری سفارشات</h2>

//           {loading ? (
//             <div className="flex justify-center py-10">
//               <ClipLoader size={30} color="#2563EB" />
//             </div>
//           ) : Array.isArray(orders) && orders.length > 0 ? (
//             <OrdersAccordion
//               orders={orders}
//               onSelect={handleSelectOrder}
//               selectedId={activeOrderId}
//               user={user}
//               currentOrder={currentOrder}
//             />
//           ) : (
//             <p className="text-center text-gray-600">هیچ سفارشی وجود ندارد.</p>
//           )}
//         </section>

//         {/* بخش اطلاعات کاربری */}
//         <section className="bg-white shadow-md rounded-2xl p-4 lg:p-6" id="user-info-section">
//           <h2 className="text-xl font-bold text-center text-blue-900 mb-6">👤 اطلاعات کاربر</h2>
//           <UserInfoCard />
//         </section>

//         {/* پشتیبانی */}
//         <section className="bg-white shadow-md rounded-lg p-4 lg:p-6 py-10" id="support-section">
//           <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
//             تماس با پشتیبانی
//           </h2>
//           <p className="text-center mb-4">
//             اگر سوالی دارید یا نیاز به کمک دارید، لطفاً با ما تماس بگیرید.
//           </p>
//           <SupportButton />
//         </section>
//       </div>
//     </div>
//   );
// };

// export default UserDashboard;
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useDashboard } from "../../hooks/useDashboard";

import OrdersAccordion from "../../components/customer/OrdersAccordion";
import HeaderUser from "../../components/navbar/HeaderUser";
import UserInfoCard from "../../components/customer/UserInfoCard";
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

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 min-h-screen py-4">
      <HeaderUser />

      <div className="p-2 lg:p-6 max-w-5xl mx-auto space-y-10 lg:mt-10">
        <section className="bg-white shadow-md rounded-lg p-4 lg:p-6" id="orders-section">
          <h2 className="text-xl font-bold text-center text-blue-900 mb-4">پیگیری سفارشات</h2>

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
        </section>

        {/* بخش اطلاعات کاربری */}
        <section className="bg-white shadow-md rounded-2xl p-4 lg:p-6" id="user-info-section">
          <h2 className="text-xl font-bold text-center text-blue-900 mb-6">👤 اطلاعات کاربر</h2>
          <UserInfoCard />
        </section>

        {/* پشتیبانی */}
        <section className="bg-white shadow-md rounded-lg p-4 lg:p-6 py-10" id="support-section">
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
