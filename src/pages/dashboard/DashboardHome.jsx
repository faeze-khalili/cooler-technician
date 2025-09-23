import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import OrdersGauge from "../../components/charts/chartDashboard/OrdersGauge";
import AssignmentFetcher from "./AssignmentFetcher.jsx";
import { FiHelpCircle } from "react-icons/fi";
import InstallationHelpModal from "./InstallationHelpModal";
import { getInstallCount } from "../../utils/dailyInstallCounter";
import {
  IoLocationSharp,
  IoTime,
  IoMap,
  IoDocumentText,
  IoImage,
  IoPerson,
  IoPlay,
  IoStop,
  IoCheckmarkCircle,
} from "react-icons/io5";
import { Card } from "../../components/ui/Card.jsx";
import { Button } from "../../components/auth/Button.jsx";
import { Badge } from "../../components/ui/Badge.jsx";

const DashboardHome = () => {
  const { data: user, loading, error } = useSelector((state) => state.profile);
  const [isActive, setIsActive] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [todayCount, setTodayCount] = useState(0);
  const [isWorking, setIsWorking] = useState(false);
  // const user = useSelector((state) => state.profile.data);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const userName = userInfo?.fullName || localStorage.getItem("fullName");
  const userId = userInfo?.UserId;
  useEffect(() => {
    if (userId) {
      const count = getInstallCount(userId);
      setTodayCount(count);
    }
  }, [user]);

  useEffect(() => {
    if (user) setIsActive(user.IsActive);
  }, [user]);

  if (loading)
    return (
      <p className="mt-6 text-center text-blue-500">در حال بارگذاری اطلاعات...</p>
    );
  if (error)
    return (
      <p className="mt-6 text-center text-red-500">خطا در دریافت اطلاعات: {error}</p>
    );
  if (!user)
    return <p className="mt-6 text-center text-red-500">شما لاگین نیستید!</p>;

  return (
    <div className="p-2 space-y-6 my-4">
      {/* <div className="flex px-4 items-center justify-end mb-4">
        <button
          onClick={() => setShowHelpModal(true)}
          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
        >
          <FiHelpCircle /> راهنمای نصب برای نصاب
        </button>
      </div> */}
     <Card className="p-6 bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 text-white rounded-3xl shadow-xl border-0 relative overflow-hidden">
  <div className="relative flex items-center justify-between">
    <div className="w-1/2">
      <h2 className="text-xl mb-1">سلام {user?.FullName}</h2>
      <p className="text-blue-100 text-sm opacity-90">
        به پنل تکنسین خوش آمدید
      </p>
      {/* نمایش امتیاز با آیکون ستاره */}
      <div className="flex items-center mt-2">
        <span className="text-blue-100 text-sm ml-2">امتیاز:</span>
        <div className="flex items-center">
          {user?.Rating && (
            <>
              {[...Array(parseInt(user.Rating.length))].map((_, index) => (
                <span key={index} className="text-yellow-300 text-lg">
                  ⭐
                </span>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
    <div className="w-1/3 backdrop-blur-sm rounded-2xl">
      <div className="profile-picture">
        {user?.Photo ? (
          <img
            src={`data:image/jpeg;base64,${user.Photo}`}
            alt="پروفایل"
            className=""
            width="100%"
            height="100%"
          />
        ) : (
          <div className="default-profile-icon">👤</div>
        )}
      </div>
    </div>
  </div>
</Card>
      {/* Status Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 rounded-2xl shadow-sm border-0 bg-gradient-to-br from-green-50 to-green-100/50 hover:shadow-md transition-all duration-300">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl flex items-center justify-center shadow-sm">
              <IoLocationSharp className="text-white text-lg" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-600 mb-1.5 font-medium">
                موقعیت GPS
              </p>
              <Badge className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1 rounded-full border-0">
                فعال
              </Badge>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl shadow-sm border-0 bg-gradient-to-br from-blue-50 to-blue-100/50 hover:shadow-md transition-all duration-300">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-sm">
              <IoTime className="text-white text-lg" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-600 mb-1.5 font-medium">
                وضعیت کاری
              </p>
              <Badge
                className={`text-xs px-3 py-1 rounded-full border-0 transition-all duration-300 ${
                  isWorking
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {isWorking ? "در حال کار" : "آماده کار"}
              </Badge>
            </div>
          </div>
        </Card>
      </div>
      <div className="flex flex-col items-center justify-center mb-6">
        <AssignmentFetcher />
      </div>

      <div className="grid gap-6 my-6">
        <OrdersGauge completedOrders={todayCount} />
      </div>

      <InstallationHelpModal
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
    </div>
  );
};

export default DashboardHome;
