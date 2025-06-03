import React, { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FiUser, FiCheckCircle, FiPackage } from "react-icons/fi";
import { IoCheckmarkDoneOutline } from "react-icons/io5";
import { fetchPastOrders } from "../../redux/courier/courierThunks";
import DeliveryChart from "./DeliveryChart";

const DashboardHome = () => {
  const dispatch = useDispatch();
  const fetchedRef = useRef(false);
  const [localLoading, setLocalLoading] = useState(true);

  useEffect(() => {
    if (!fetchedRef.current) {
      dispatch(fetchPastOrders({ page: 1, pageSize: 10 })).finally(() =>
        setLocalLoading(false)
      );
      fetchedRef.current = true;
    }
  }, [dispatch]);

  const storedUser = localStorage.getItem("userInfo");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const fullName = user?.fullName || "پیک ناشناس";
  const phone = user?.phone || "شماره نامشخص";
  const pastItems = useSelector((state) => state.courier.past);
  const deliveredOrders = useSelector((state) => state.courier.totalCount);

  const todayOrders = useSelector((state) => state.courier.today) || [];

  const activeOrders = todayOrders.length;

  const cards = [
    {
      title: "پروفایل شما",
      icon: <FiUser className="text-blue-900 text-3xl" />,
      content: (
        <div className="flex justify-between items-center">
          <p className="font-semibold text-sm text-blue-900">{fullName}</p>
          <p className="text-xs text-blue-900" dir="ltr">
            {phone}
          </p>
        </div>
      ),
      bgClass: "bg-blue-100 border-blue-300",
      titleClass: "text-blue-800",
    },
    {
      title: "سفارشات فعال",
      icon: <FiPackage className="text-secondary text-3xl" />,
      content: (
        <p className="text-2xl font-bold text-secondary">{activeOrders}</p>
      ),
      bgClass: "green-100 border-secondary",
      titleClass: "text-secondary",
    },
    {
      title: "تحویل‌شده‌ها",
      icon: <FiCheckCircle className="text-blue-900 text-3xl" />,
      content: (
        <p className="text-2xl font-bold text-blue-900">{deliveredOrders}</p>
      ),
      bgClass: "bg-blue-100 border-blue-300",
      titleClass: "text-blue-900",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-5 sm:px-6 lg:px-8">
      <h2 className="text-lg font-bold text-blue-900 mb-6 flex items-center gap-2">
        <IoCheckmarkDoneOutline className="text-2xl text-blue-800" />
        داشبورد پیک
      </h2>

      {/* کارت‌ها */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(({ title, icon, content, bgClass, titleClass }, i) => (
          <div
            key={i}
            className={`rounded-xl p-4 shadow-sm border ${bgClass} transition hover:shadow-md`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className={`text-sm font-semibold ${titleClass}`}>
                {title}
              </span>
              {icon}
            </div>
            <div>{content}</div>
          </div>
        ))}
      </div>

      {/* چارت */}
      <div className="mt-10">
        {localLoading ? (
          <p className="text-center text-blue-600 animate-pulse py-12">
            ⏳ در حال بارگذاری اطلاعات سفارش‌ها...
          </p>
        ) : (
          <DeliveryChart data={{ Items: pastItems }} />
        )}
      </div>
    </div>
  );
};

export default DashboardHome;
