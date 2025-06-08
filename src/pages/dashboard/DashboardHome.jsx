import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import OrdersGauge from "../../components/charts/chartDashboard/OrdersGauge";
import AssignmentFetcher from "./AssignmentFetcher.jsx";
import { FiHelpCircle } from "react-icons/fi";
import InstallationHelpModal from "./InstallationHelpModal";

const DashboardHome = () => {
  const { data: user, loading, error } = useSelector((state) => state.profile);
  const [isActive, setIsActive] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  useEffect(() => {
    if (user) setIsActive(user.IsActive);
  }, [user]);

  if (loading)
    return (
      <p className="text-center text-blue-500">در حال بارگذاری اطلاعات...</p>
    );
  if (error)
    return (
      <p className="text-center text-red-500">خطا در دریافت اطلاعات: {error}</p>
    );
  if (!user)
    return <p className="text-center text-red-500">شما لاگین نیستید!</p>;

  return (
    <div className="p-6 grid ">
      <div className="flex flex-col items-center justify-start mb-4">
        <button
          onClick={() => setShowHelpModal(true)}
          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
        >
          <FiHelpCircle /> راهنمای نصب برای نصاب
        </button>
      </div>
      <div className="flex flex-col items-center justify-center mb-6">
        <AssignmentFetcher />
      </div>

      <div className="grid gap-6 my-6">
        <OrdersGauge completedOrders={user.TotalCompletedRequests} />
      </div>

      <InstallationHelpModal
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
    </div>
  );
};

export default DashboardHome;
