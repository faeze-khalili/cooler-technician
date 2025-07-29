import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  DataGrid,
  SearchPanel,
  Export,
  ColumnChooser,
  Column,
  Paging,
  Pager,
} from "devextreme-react/data-grid";
import "devextreme/dist/css/dx.light.css";
import {
  fetchTodayOrders,
  optimizeRoute,
} from "../../redux/courier/courierThunks";
import OrderDetailsModal from "./OrderDetailsModal";
import DeliveryConfirmModal from "./DeliveryConfirmModal";
import MapLocationPicker from "./MapLocationPicker";
import NavigationModal from "../navigation/MapSelectorModal";

import {
  FiAlertCircle,
  FiLoader,
  FiEye,
  FiClock,
  FiRefreshCw,
} from "react-icons/fi";
import {
  FaRoute,
  FaClipboardList,
  FaMapMarkedAlt,
  FaLock,
} from "react-icons/fa";
import { MdDeliveryDining } from "react-icons/md";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

// کلیدهای localStorage
const STORAGE_KEYS = {
  OPTIMIZE_DATA: "courier_optimize_data",
  OPTIMIZE_TIMESTAMP: "courier_optimize_timestamp",
  DELIVERED_IDS: "courier_delivered_ids",
};

// مدت زمان قفل (2 ساعت)
const LOCK_DURATION = 2 * 60 * 60 * 1000; // 2 hours in milliseconds

const getStatusBadge = (status) => {
  const title = status?.Title || "نامشخص";
  let color = "bg-gray-200 text-gray-700";

  switch (title) {
    case "تحویل پیک":
      color = "bg-green-100 text-green-700";
      break;
    case "در حال پردازش":
      color = "bg-yellow-100 text-yellow-800";
      break;
    case "لغو شده":
      color = "bg-red-100 text-red-700";
      break;
    case "تحویل شده":
      color = "bg-blue-100 text-blue-700";
      break;
    default:
      break;
  }

  return (
    <span className={`px-2 py-1 rounded text-xs font-medium ${color}`}>
      {title}
    </span>
  );
};

// فرمت کردن زمان باقی‌مانده
const formatTimeRemaining = (milliseconds) => {
  const minutes = Math.floor(milliseconds / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours > 0) {
    return `${hours} ساعت و ${remainingMinutes} دقیقه`;
  }
  return `${remainingMinutes} دقیقه`;
};

const TodayRequests = () => {
  const dispatch = useDispatch();
  const {
    today: requests,
    loadingStates,
    error,
  } = useSelector((state) => state.courier);

  const status = loadingStates.todayOrders;
  const optimizeStatus = loadingStates.optimize;

  const [showModal, setShowModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);
  const [showNavigationModal, setShowNavigationModal] = useState(false);
  const [navigationData, setNavigationData] = useState(null);
  const [deliveredIds, setDeliveredIds] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [optimizeData, setOptimizeData] = useState(null);
  const [optimizeLocked, setOptimizeLocked] = useState(false);
  const [lockTimeRemaining, setLockTimeRemaining] = useState(0);
  const [showDeliveredOrders, setShowDeliveredOrders] = useState(false);
  const [originalRequests, setOriginalRequests] = useState([]);
  const [lastFetchTime, setLastFetchTime] = useState(null);

  const fetchedOnceRef = useRef(false);
  const timerRef = useRef(null);

  // بارگذاری داده‌های ذخیره شده از localStorage
  useEffect(() => {
    const savedDeliveredIds = localStorage.getItem(STORAGE_KEYS.DELIVERED_IDS);
    if (savedDeliveredIds) {
      setDeliveredIds(JSON.parse(savedDeliveredIds));
    }

    const savedOptimizeData = localStorage.getItem(STORAGE_KEYS.OPTIMIZE_DATA);
    const savedTimestamp = localStorage.getItem(
      STORAGE_KEYS.OPTIMIZE_TIMESTAMP
    );

    if (savedOptimizeData && savedTimestamp) {
      const timestamp = parseInt(savedTimestamp);
      const now = Date.now();
      const timeDiff = now - timestamp;

      if (timeDiff < LOCK_DURATION) {
        const parsedData = JSON.parse(savedOptimizeData);
        setOptimizeData(parsedData);
        setUserLocation(parsedData.location);
        setOptimizeLocked(true);
        setLockTimeRemaining(LOCK_DURATION - timeDiff);

        // اگر داده‌های اصلی در localStorage ذخیره شده، بازیابی کن
        if (parsedData.originalData) {
          setOriginalRequests(parsedData.originalData);
        }

        // شروع تایمر برای به‌روزرسانی زمان باقی‌مانده
        startCountdownTimer(LOCK_DURATION - timeDiff);
      } else {
        // داده‌ها منقضی شده‌اند
        localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_DATA);
        localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_TIMESTAMP);
      }
    }
  }, []);

  // ذخیره تغییرات deliveredIds در localStorage
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.DELIVERED_IDS,
      JSON.stringify(deliveredIds)
    );
  }, [deliveredIds]);

  // مدیریت fetch اولیه
  useEffect(() => {
    if (!fetchedOnceRef.current) {
      dispatch(fetchTodayOrders());
      fetchedOnceRef.current = true;
      setLastFetchTime(Date.now());
    }
  }, [dispatch]);

  // ذخیره داده‌های اصلی وقتی از سرور میاد
  useEffect(() => {
    if (requests && requests.length > 0) {
      // اگر بهینه‌سازی فعال نیست، داده‌های اصلی رو به‌روزرسانی کن
      if (!optimizeLocked) {
        setOriginalRequests(requests);
      }
    }
  }, [requests, optimizeLocked]);

  // شروع تایمر برای شمارش معکوس
  const startCountdownTimer = useCallback((initialTime) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      setLockTimeRemaining((prev) => {
        const newTime = prev - 1000;
        if (newTime <= 0) {
          setOptimizeLocked(false);
          setOptimizeData(null);
          setUserLocation(null);
          localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_DATA);
          localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_TIMESTAMP);
          if (timerRef.current) {
            clearInterval(timerRef.current);
          }
          return 0;
        }
        return newTime;
      });
    }, 1000);
  }, []);

  // پاک کردن تایمر هنگام unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  // دریافت داده‌های فعال
  const getActiveRequests = () => {
    if (optimizeLocked && originalRequests.length > 0) {
      return originalRequests;
    }
    return requests || [];
  };

  // فیلتر کردن درخواست‌ها بر اساس وضعیت نمایش
  const filteredRequests = useMemo(() => {
    const activeRequests = getActiveRequests();

    return activeRequests.filter((r) => {
      const isDelivered =
        r.Status?.Title === "تحویل شده" || deliveredIds.includes(r.Id);

      if (showDeliveredOrders) {
        return isDelivered;
      } else {
        return !isDelivered;
      }
    });
  }, [
    requests,
    originalRequests,
    optimizeLocked,
    deliveredIds,
    showDeliveredOrders,
  ]);

  const sortedRequests = useMemo(() => {
    return [...filteredRequests].sort((a, b) => {
      if (optimizeData && optimizeData.optimizedOrder) {
        let aIndex = -1;
        let bIndex = -1;

        // بررسی فرمت داده‌ها
        if (Array.isArray(optimizeData.optimizedOrder)) {
          const firstItem = optimizeData.optimizedOrder[0];

          if (typeof firstItem === "object" && firstItem.Id) {
            // فرمت آبجکت - localStorage شما
            aIndex = optimizeData.optimizedOrder.findIndex(
              (item) => item.Id === a.Id
            );
            bIndex = optimizeData.optimizedOrder.findIndex(
              (item) => item.Id === b.Id
            );
          } else {
            // فرمت ID - فرمت انتظاری کد
            aIndex = optimizeData.optimizedOrder.findIndex((id) => id === a.Id);
            bIndex = optimizeData.optimizedOrder.findIndex((id) => id === b.Id);
          }
        }

        if (aIndex !== -1 && bIndex !== -1) {
          return aIndex - bIndex;
        }
        if (aIndex !== -1) return -1;
        if (bIndex !== -1) return 1;
      }

      // مرتب‌سازی پیش‌فرض
      const aDelivered = deliveredIds.includes(a.Id);
      const bDelivered = deliveredIds.includes(b.Id);
      return aDelivered === bDelivered ? 0 : aDelivered ? 1 : -1;
    });
  }, [filteredRequests, optimizeData, deliveredIds]);

  // همچنین باید console.log رو هم تغییر بدی:
  // console.log("Filtered Requests:", filteredRequests);
  // console.log("Optimize Data:", optimizeData);
  // console.log("Optimize Order:", optimizeData?.optimizedOrder);
  // console.log("Delivered IDs:", deliveredIds);
  // console.log("User Location:", userLocation);

  const handleViewDetails = useCallback((id) => {
    setSelectedOrderId(id);
    setShowModal(true);
  }, []);

  // const handleDeliverSuccess = useCallback(
  //   (id) => {
  //     setDeliveredIds((prev) => {
  //       if (prev.includes(id)) return prev;

  //       const updated = [...prev, id];

  //       showToastOnce(
  //         "✅ تحویل با موفقیت ثبت شد",
  //         "success",
  //         TOAST_IDS.SUCCESS
  //       );
  //       setShowDeliveryModal(false);

  //       return updated;
  //     });
  //   },
  //   [showDeliveredOrders]
  // );

  const handleDeliverSuccess = useCallback((id) => {
  // 1. حذف از استیت تحویل‌شده‌ها
  setDeliveredIds((prev) => {
    const updated = [...prev, id];
    localStorage.setItem(STORAGE_KEYS.DELIVERED_IDS, JSON.stringify(updated));
    return updated;
  });

  // 2. حذف از optimizeData در استیت و localStorage
  setOptimizeData((prev) => {
    if (!prev) return null;

    const filteredOptimized = prev.optimizedOrder?.filter(
      (item) => item.Id !== id
    );
    const filteredOriginal = prev.originalData?.filter(
      (item) => item.Id !== id
    );

    const updatedOptimizeData = {
      ...prev,
      optimizedOrder: filteredOptimized,
      originalData: filteredOriginal,
    };

    localStorage.setItem(
      STORAGE_KEYS.OPTIMIZE_DATA,
      JSON.stringify(updatedOptimizeData)
    );

    return updatedOptimizeData;
  });

  // 3. تایید نهایی و بستن مودال
  setShowDeliveryModal(false);
  showToastOnce("✅ تحویل با موفقیت ثبت شد", "success", TOAST_IDS.SUCCESS);
}, []);



  const handleNavigationClick = useCallback(
    (orderData) => {
      const navigationInfo = {
        origin: userLocation,
        destination: {
          lat: orderData.Location.Latitude,
          lng: orderData.Location.Longitude,
        },
        customerName: orderData.CustomerName,
      };

      setNavigationData(navigationInfo);
      setShowNavigationModal(true);
    },
    [userLocation]
  );

  // تابع refresh هوشمند
  const handleRefreshOrders = useCallback(() => {
    if (optimizeLocked) {
      const shouldRefresh = window.confirm(
        `🔄 بهینه‌سازی فعال است و با بارگذاری مجدد، ترتیب بهینه از بین خواهد رفت.\n\nآیا مطمئن هستید که می‌خواهید ادامه دهید؟`
      );
      if (!shouldRefresh) return;

      // پاک کردن تمام داده‌های بهینه‌سازی
      setOptimizeLocked(false);
      setOptimizeData(null);
      setUserLocation(null);
      setLockTimeRemaining(0);
      localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_DATA);
      localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_TIMESTAMP);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    dispatch(fetchTodayOrders());
    setLastFetchTime(Date.now());
    showToastOnce(
      "🔄 لیست سفارشات به‌روزرسانی شد",
      "success",
      TOAST_IDS.SUCCESS
    );
  }, [dispatch, optimizeLocked]);

  const handleOptimizeRoute = useCallback(() => {
    if (optimizeLocked) {
      showToastOnce(
        `⏳ بهینه‌سازی تا ${formatTimeRemaining(
          lockTimeRemaining
        )} دیگر امکان‌پذیر نیست`,
        "warning",
        TOAST_IDS.WARNING
      );
      return;
    }

    // ذخیره داده‌های فعلی قبل از بهینه‌سازی
    const currentRequests = requests || [];
    setOriginalRequests(currentRequests);

    // همیشه اول سعی کن از GPS استفاده کنی (موقعیت جدید)
    if (navigator.geolocation) {
      showToastOnce(
        "📍 در حال دریافت موقعیت فعلی شما...",
        "info",
        TOAST_IDS.INFO
      );

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const location = { lat: latitude, lng: longitude };

          // ارسال درخواست بهینه‌سازی
          dispatch(optimizeRoute(location)).then((result) => {
            if (result.meta.requestStatus === "fulfilled") {
              const opt = result.payload;
              console.log("opt", opt);

              // ذخیره داده‌های بهینه‌سازی
              const optimizedData = {
                location,
                optimizedOrder: result.payload || [],
                timestamp: Date.now(),
                originalData: currentRequests, // داده‌های اصلی رو هم ذخیره کن
              };

              console.log("optimizedData", optimizedData);

              setOptimizeData(optimizedData);
              setUserLocation(location);
              setOptimizeLocked(true);
              setLockTimeRemaining(LOCK_DURATION);

              // ذخیره در localStorage
              localStorage.setItem(
                STORAGE_KEYS.OPTIMIZE_DATA,
                JSON.stringify(optimizedData)
              );
              localStorage.setItem(
                STORAGE_KEYS.OPTIMIZE_TIMESTAMP,
                Date.now().toString()
              );

              // شروع تایمر
              startCountdownTimer(LOCK_DURATION);

              showToastOnce(
                "✅ موقعیت فعلی دریافت شد و بهینه‌سازی آغاز شد",
                "success",
                TOAST_IDS.SUCCESS
              );
            }
          });
        },
        (error) => {
          console.log("GPS Error:", error);
          showToastOnce(
            "⚠️ خطا در دریافت موقعیت GPS - لطفاً موقعیت فعلی خود را دستی انتخاب کنید",
            "warning",
            TOAST_IDS.WARNING
          );
          // GPS جواب نداد، برو سراغ انتخاب دستی
          setShowMapModal(true);
        },
        {
          timeout: 10000,
          enableHighAccuracy: true,
          maximumAge: 0, // همیشه موقعیت تازه بگیر
        }
      );
    } else {
      // مرورگر GPS نداره، برو سراغ انتخاب دستی
      showToastOnce(
        "⚠️ GPS در دسترس نیست - لطفاً موقعیت فعلی خود را دستی انتخاب کنید",
        "warning",
        TOAST_IDS.WARNING
      );
      setShowMapModal(true);
    }
  }, [
    dispatch,
    optimizeLocked,
    lockTimeRemaining,
    startCountdownTimer,
    requests,
  ]);

  const handleLocationSelect = useCallback(
    (location) => {
      const currentRequests = requests || [];
      setOriginalRequests(currentRequests);

      // موقعیت دستی رو هم مستقیماً میفرستیم
      dispatch(optimizeRoute(location)).then((result) => {
        if (result.meta.requestStatus === "fulfilled") {
          // ذخیره داده‌های بهینه‌سازی
          const optimize = result.payload;
          console.log("optimize", optimize);

          const optimizedData = {
            location,
            optimizedOrder: result.payload.optimizedOrder || [],
            timestamp: Date.now(),
            originalData: currentRequests,
          };

          setOptimizeData(optimizedData);
          setUserLocation(location);
          setOptimizeLocked(true);
          setLockTimeRemaining(LOCK_DURATION);

          // ذخیره در localStorage
          localStorage.setItem(
            STORAGE_KEYS.OPTIMIZE_DATA,
            JSON.stringify(optimizedData)
          );
          localStorage.setItem(
            STORAGE_KEYS.OPTIMIZE_TIMESTAMP,
            Date.now().toString()
          );

          // شروع تایمر
          startCountdownTimer(LOCK_DURATION);

          showToastOnce(
            "✅ موقعیت شما ثبت شد و بهینه‌سازی آغاز شد",
            "success",
            TOAST_IDS.SUCCESS
          );
        }
      });
      setShowMapModal(false);
    },
    [dispatch, startCountdownTimer, requests]
  );

  const removeDeliveredId = useCallback(
    (id) => {
      const updated = deliveredIds.filter((itemId) => itemId !== id);
      setDeliveredIds(updated);
      localStorage.setItem(STORAGE_KEYS.DELIVERED_IDS, JSON.stringify(updated));
    },
    [deliveredIds]
  );

  // نمایش وضعیت بهینه‌سازی
  const renderOptimizeStatus = () => {
    if (optimizeLocked) {
      return (
        <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-1 text-green-700 bg-green-50 px-2 py-1 rounded-md">
            <FaRoute className="text-green-600" />
            <span>مسیر بهینه‌سازی شده</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600 bg-gray-100 px-2 py-1 rounded-md">
            <FiClock />
            <span>{formatTimeRemaining(lockTimeRemaining)}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  // دکمه‌های header
  const renderHeaderActions = () => (
    <div className="flex flex-col sm:flex-row gap-2">
      <button
        onClick={handleRefreshOrders}
        className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors"
        title="بارگذاری مجدد سفارشات"
      >
        <FiRefreshCw className="w-4 h-4" />
        <span className="hidden sm:inline">بروزرسانی</span>
      </button>

      <button
        onClick={handleOptimizeRoute}
        disabled={optimizeStatus === "pending" || optimizeLocked}
        className={`flex items-center justify-center gap-2 px-4 py-2 text-sm rounded-md transition-all ${
          optimizeLocked
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-emerald-600 hover:bg-emerald-700"
        } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {optimizeLocked ? (
          <>
            <FaLock />
            قفل شده
          </>
        ) : (
          <>
            <FaRoute />
            {optimizeStatus === "pending"
              ? "در حال بهینه‌سازی..."
              : "بهینه‌سازی مسیر"}
          </>
        )}
      </button>
    </div>
  );

  const isDataReady =
    (status === "succeeded" || optimizeStatus === "succeeded") &&
    sortedRequests.length > 0;

  return (
    <div className="p-4 min-h-screen">
      <div className="max-w-screen-2xl mx-auto bg-white shadow-lg rounded-lg p-4 sm:p-6 space-y-6 overflow-hidden">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <h1 className="text-lg sm:text-2xl font-semibold text-gray-800 flex items-center gap-2">
                <FaClipboardList className="text-emerald-600" />
                لیست سفارشات امروز ({sortedRequests.length})
              </h1>

              {renderOptimizeStatus()}
            </div>

            {renderHeaderActions()}
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            {/* فیلتر نمایش سفارشات */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowDeliveredOrders(false)}
                className={`px-3 py-1 text-sm rounded-md transition-all ${
                  !showDeliveredOrders
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                در انتظار تحویل
              </button>
              <button
                onClick={() => setShowDeliveredOrders(true)}
                className={`px-3 py-1 text-sm rounded-md transition-all ${
                  showDeliveredOrders
                    ? "bg-green-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                تحویل شده
              </button>
            </div>

            {/* نمایش موقعیت کاربر */}
            {userLocation && (
              <div className="text-xs text-gray-600 flex items-center gap-1">
                📍 موقعیت شما:
                <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                  {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                </span>
                <button
                  onClick={() => setShowMapModal(true)}
                  className="text-blue-600 hover:text-blue-800 underline ml-2"
                  title="تغییر موقعیت"
                >
                  تغییر
                </button>
              </div>
            )}
          </div>
        </div>

        {status === "loading" && (
          <div className="flex flex-col items-center justify-center py-24 text-blue-600 animate-pulse gap-3">
            <FiLoader className="text-4xl animate-spin" />
            <span className="text-base">در حال دریافت اطلاعات...</span>
          </div>
        )}

        {status === "failed" && (
          <div className="flex flex-col items-center justify-center py-24 text-red-600 gap-3">
            <FiAlertCircle className="text-4xl" />
            <span className="text-base">خطا در دریافت سفارش‌ها: {error}</span>
          </div>
        )}

        {status === "succeeded" && sortedRequests.length === 0 && (
          <div className="text-center text-gray-500 text-lg font-medium py-20">
            {showDeliveredOrders
              ? "😊 هنوز سفارشی تحویل نداده‌اید"
              : "😕 سفارشی برای تحویل باقی نمانده است"}
          </div>
        )}

        {isDataReady && (
          <div className="overflow-x-auto">
            <div className="w-full">
              <DataGrid
                dataSource={sortedRequests}
                keyExpr="Id"
                showBorders
                rtlEnabled
                columnAutoWidth
                allowColumnResizing
                rowAlternationEnabled
                hoverStateEnabled
                noDataText="سفارشی یافت نشد"
                columnHidingEnabled
                onRowPrepared={(e) => {
                  if (
                    e.rowType === "data" &&
                    (deliveredIds.includes(e.data.Id) ||
                      e.data.Status?.Title === "تحویل شده")
                  ) {
                    e.rowElement.classList.add("bg-green-50");
                  }
                }}
              >
                <SearchPanel visible />
                <Paging defaultPageSize={10} />
                <Pager
                  showPageSizeSelector
                  allowedPageSizes={[10, 20, 50]}
                  showInfo
                />

                <Column
                  dataField="Index"
                  caption={optimizeData ? "ترتیب بهینه" : "ترتیب"}
                  width={60}
                  cellRender={({ rowIndex }) => (
                    <div className="flex items-center gap-1">
                      <span>{rowIndex + 1}</span>
                      {optimizeData && (
                        <span className="text-xs text-green-600">✓</span>
                      )}
                    </div>
                  )}
                />
                <Column dataField="Id" width={60} caption="شماره سفارش" />
                <Column dataField="CustomerName" caption="نام مشتری" />
                <Column
                  dataField="CustomerPhone"
                  caption="تلفن"
                  minWidth={110}
                  cellRender={({ data }) => (
                    <a
                      href={`tel:${data.CustomerPhone}`}
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      {data.CustomerPhone}
                    </a>
                  )}
                />
                <Column
                  caption="وضعیت"
                  minWidth={90}
                  cellRender={({ data }) => {
                    const actualStatus = deliveredIds.includes(data.Id)
                      ? { Title: "تحویل شده" }
                      : data.Status;
                    return getStatusBadge(actualStatus);
                  }}
                />
                <Column
                  dataField="DeliveryTimeDisplay"
                  caption="زمان"
                  wrap={true}
                  minWidth={100}
                  maxWidth={120}
                  className="whitespace-pre-line break-words text-xs text-gray-700"
                />
                <Column
                  caption="خلاصه خدمات"
                  minWidth={100}
                  maxWidth={120}
                  wrap={true}
                  cellRender={({ data }) => {
                    const requestItems = data.RequestItems || [];

                    // تجمیع بر اساس CoolerUnitId
                    const summaryMap = new Map();

                    requestItems.forEach((item) => {
                      const id = item.CoolerUnit.Id;
                      const title = item.CoolerUnit.Title;
                      const quantity = item.Quantity;

                      if (!summaryMap.has(id)) {
                        summaryMap.set(id, {
                          CoolerUnitId: id,
                          CoolerUnitTitle: title,
                          CoolerUnitCount: 0,
                          Services: new Map(),
                        });
                      }

                      const current = summaryMap.get(id);
                      current.CoolerUnitCount += quantity;

                      // جمع خدمات
                      (item.Services || []).forEach((service) => {
                        if (!current.Services.has(service.Id)) {
                          current.Services.set(service.Id, {
                            Id: service.Id,
                            ServiceTitle: service.Title,
                            ServiceCount: 0,
                          });
                        }
                        current.Services.get(service.Id).ServiceCount +=
                          service.Quantity;
                      });
                    });

                    const summary = Array.from(summaryMap.values());

                    return (
                      <div className="whitespace-pre-line break-words text-xs text-gray-700 space-y-1 leading-5">
                        {summary.map((item) => (
                          <div key={item.CoolerUnitId}>
                            <div className="font-semibold text-blue-800">
                              {item.CoolerUnitTitle} × {item.CoolerUnitCount}
                            </div>
                            <ul className="list-disc pr-4">
                              {Array.from(item.Services.values()).map((s) => (
                                <li key={s.Id}>
                                  {s.ServiceTitle} × {s.ServiceCount}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    );
                  }}
                />

                <Column
                  dataField="Address"
                  caption="آدرس"
                  minWidth={100}
                  maxWidth={120}
                  wrap={true}
                  cellRender={({ data }) => (
                    <div className="whitespace-pre-line break-words text-xs text-gray-700">
                      {data.Address}
                    </div>
                  )}
                />
                <Column
                  caption="مسیریابی"
                  width={100}
                  cellRender={({ data }) =>
                    data.Location && userLocation ? (
                      <button
                        onClick={() => handleNavigationClick(data)}
                        className="flex items-center gap-1 px-2 py-1 bg-white border border-blue-300 text-blue-700 hover:bg-blue-50 text-xs rounded-md"
                      >
                        <FaMapMarkedAlt className="w-4 h-4" />
                        <span className="hidden sm:inline">مسیر</span>
                      </button>
                    ) : (
                      <span className="text-gray-400 text-xs">نامشخص</span>
                    )
                  }
                />
                <Column
                  caption="جزئیات"
                  width={100}
                  cellRender={({ data }) => (
                    <button
                      onClick={() => handleViewDetails(data.Id)}
                      className="flex items-center gap-1 px-2 py-1 bg-white border border-blue-300 text-blue-700 hover:bg-blue-50 text-xs rounded-md"
                    >
                      <FiEye className="w-4 h-4" />
                      <span className="hidden sm:inline">جزئیات</span>
                    </button>
                  )}
                />
                <Column
                  caption="تعیین وضعیت"
                  width={140}
                  cellRender={({ data }) => (
                    <button
                      onClick={() => {
                        setSelectedOrderId(data.Id);
                        setShowDeliveryModal(true);
                      }}
                      className="flex items-center gap-1 px-2 py-1 bg-green-50 border border-green-300 text-green-700 hover:bg-green-100 text-xs rounded-md"
                    >
                      <MdDeliveryDining className="w-4 h-4" />
                      <span className="hidden sm:inline">تعیین وضعیت</span>
                    </button>
                  )}
                />
              </DataGrid>
            </div>
          </div>
        )}

        {/* پیام وضعیت بهینه‌سازی */}
        {optimizeStatus === "pending" && (
          <p className="text-blue-600 text-sm text-center mt-6 animate-pulse">
            ⏳ در حال بهینه‌سازی مسیر...
          </p>
        )}
        {optimizeStatus === "succeeded" && (
          <p className="text-green-600 text-sm text-center mt-6">
            ✅ مسیر سفارش‌ها با موفقیت بهینه‌سازی شد.
          </p>
        )}
        {optimizeStatus === "failed" && (
          <p className="text-red-500 text-sm text-center mt-6">
            ❌ خطا در بهینه‌سازی مسیر: {error}
          </p>
        )}
      </div>

      {/* مودال‌ها */}
      {showModal && (
        <OrderDetailsModal
          orderId={selectedOrderId}
          onClose={() => setShowModal(false)}
        />
      )}

      {showDeliveryModal && (
        <DeliveryConfirmModal
          requestId={selectedOrderId}
          onClose={() => setShowDeliveryModal(false)}
          onSuccess={() => handleDeliverSuccess(selectedOrderId)}
        />
      )}

      {showMapModal && (
        <MapLocationPicker
          isOpen={showMapModal}
          onClose={() => setShowMapModal(false)}
          onLocationSelect={handleLocationSelect}
        />
      )}

      {showNavigationModal && navigationData && (
        <NavigationModal
          isOpen={showNavigationModal}
          onClose={() => setShowNavigationModal(false)}
          origin={navigationData.origin}
          destination={navigationData.destination}
          customerName={navigationData.customerName}
        />
      )}
    </div>
  );
};

export default TodayRequests;

// import React, {
//   useEffect,
//   useState,
//   useRef,
//   useCallback,
//   useMemo,
// } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import {
//   DataGrid,
//   SearchPanel,
//   Export,
//   ColumnChooser,
//   Column,
//   Paging,
//   Pager,
// } from "devextreme-react/data-grid";
// import "devextreme/dist/css/dx.light.css";
// import {
//   fetchTodayOrders,
//   optimizeRoute,
// } from "../../redux/courier/courierThunks";
// import OrderDetailsModal from "./OrderDetailsModal";
// import DeliveryConfirmModal from "./DeliveryConfirmModal";
// import MapLocationPicker from "./MapLocationPicker";
// import NavigationModal from "../navigation/MapSelectorModal";

// import {
//   FiAlertCircle,
//   FiLoader,
//   FiEye,
//   FiClock,
//   FiRefreshCw,
// } from "react-icons/fi";
// import {
//   FaRoute,
//   FaClipboardList,
//   FaMapMarkedAlt,
//   FaLock,
// } from "react-icons/fa";
// import { MdDeliveryDining } from "react-icons/md";
// import { showToastOnce, TOAST_IDS } from "../../services/toastService";

// // کلیدهای localStorage - فقط برای وضعیت قفل
// const STORAGE_KEYS = {
//   OPTIMIZE_LOCK: "courier_optimize_lock", // فقط وضعیت قفل و timestamp
//   DELIVERED_IDS: "courier_delivered_ids",
// };

// // مدت زمان قفل (2 ساعت)
// const LOCK_DURATION = 2 * 60 * 60 * 1000; // 2 hours in milliseconds

// const getStatusBadge = (status) => {
//   const title = status?.Title || "نامشخص";
//   let color = "bg-gray-200 text-gray-700";

//   switch (title) {
//     case "تحویل پیک":
//       color = "bg-green-100 text-green-700";
//       break;
//     case "در حال پردازش":
//       color = "bg-yellow-100 text-yellow-800";
//       break;
//     case "لغو شده":
//       color = "bg-red-100 text-red-700";
//       break;
//     case "تحویل شده":
//       color = "bg-blue-100 text-blue-700";
//       break;
//     default:
//       break;
//   }

//   return (
//     <span className={`px-2 py-1 rounded text-xs font-medium ${color}`}>
//       {title}
//     </span>
//   );
// };

// // فرمت کردن زمان باقی‌مانده
// const formatTimeRemaining = (milliseconds) => {
//   const minutes = Math.floor(milliseconds / (1000 * 60));
//   const hours = Math.floor(minutes / 60);
//   const remainingMinutes = minutes % 60;

//   if (hours > 0) {
//     return `${hours} ساعت و ${remainingMinutes} دقیقه`;
//   }
//   return `${remainingMinutes} دقیقه`;
// };

// const TodayRequests = () => {
//   const dispatch = useDispatch();
//   const {
//     today: requests,
//     loadingStates,
//     error,
//   } = useSelector((state) => state.courier);

//   const status = loadingStates.todayOrders;
//   const optimizeStatus = loadingStates.optimize;

//   const [showModal, setShowModal] = useState(false);
//   const [selectedOrderId, setSelectedOrderId] = useState(null);
//   const [showDeliveryModal, setShowDeliveryModal] = useState(false);
//   const [showMapModal, setShowMapModal] = useState(false);
//   const [showNavigationModal, setShowNavigationModal] = useState(false);
//   const [navigationData, setNavigationData] = useState(null);
//   const [deliveredIds, setDeliveredIds] = useState([]);
//   const [userLocation, setUserLocation] = useState(null);
//   const [optimizeData, setOptimizeData] = useState(null);
//   const [optimizeLocked, setOptimizeLocked] = useState(false);
//   const [lockTimeRemaining, setLockTimeRemaining] = useState(0);
//   const [showDeliveredOrders, setShowDeliveredOrders] = useState(false);
//   const [lastFetchTime, setLastFetchTime] = useState(null);

//   const fetchedOnceRef = useRef(false);
//   const timerRef = useRef(null);

//   // بارگذاری داده‌های ذخیره شده از localStorage - فقط وضعیت قفل
//   useEffect(() => {
//     const savedDeliveredIds = localStorage.getItem(STORAGE_KEYS.DELIVERED_IDS);
//     if (savedDeliveredIds) {
//       setDeliveredIds(JSON.parse(savedDeliveredIds));
//     }

//     // فقط بررسی وضعیت قفل
//     const savedLockData = localStorage.getItem(STORAGE_KEYS.OPTIMIZE_LOCK);
//     if (savedLockData) {
//       const lockData = JSON.parse(savedLockData);
//       const now = Date.now();
//       const timeDiff = now - lockData.timestamp;

//       if (timeDiff < LOCK_DURATION) {
//         setOptimizeLocked(true);
//         setLockTimeRemaining(LOCK_DURATION - timeDiff);

//         // اگر موقعیت کاربر ذخیره شده بود
//         if (lockData.userLocation) {
//           setUserLocation(lockData.userLocation);
//         }

//         // شروع تایمر برای به‌روزرسانی زمان باقی‌مانده
//         startCountdownTimer(LOCK_DURATION - timeDiff);
//       } else {
//         // قفل منقضی شده
//         localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_LOCK);
//       }
//     }
//   }, []);

//   // ذخیره تغییرات deliveredIds در localStorage
//   useEffect(() => {
//     localStorage.setItem(
//       STORAGE_KEYS.DELIVERED_IDS,
//       JSON.stringify(deliveredIds)
//     );
//   }, [deliveredIds]);

//   // مدیریت fetch اولیه
//   useEffect(() => {
//     if (!fetchedOnceRef.current) {
//       dispatch(fetchTodayOrders());
//       fetchedOnceRef.current = true;
//       setLastFetchTime(Date.now());
//     }
//   }, [dispatch]);

//   // شروع تایمر برای شمارش معکوس
//   const startCountdownTimer = useCallback((initialTime) => {
//     if (timerRef.current) {
//       clearInterval(timerRef.current);
//     }

//     timerRef.current = setInterval(() => {
//       setLockTimeRemaining((prev) => {
//         const newTime = prev - 1000;
//         if (newTime <= 0) {
//           // فقط وضعیت قفل رو پاک کن، داده‌ها در حافظه بمونند
//           setOptimizeLocked(false);
//           localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_LOCK);
//           if (timerRef.current) {
//             clearInterval(timerRef.current);
//           }
//           showToastOnce(
//             "🔓 قفل بهینه‌سازی برداشته شد - می‌توانید مجدداً بهینه‌سازی کنید",
//             "info",
//             TOAST_IDS.INFO
//           );
//           return 0;
//         }
//         return newTime;
//       });
//     }, 1000);
//   }, []);

//   // پاک کردن تایمر هنگام unmount
//   useEffect(() => {
//     return () => {
//       if (timerRef.current) {
//         clearInterval(timerRef.current);
//       }
//     };
//   }, []);

//   // فیلتر کردن درخواست‌ها بر اساس وضعیت نمایش
//   const filteredRequests = useMemo(() => {
//     const activeRequests = requests || [];

//     return activeRequests.filter((r) => {
//       const isDelivered =
//         r.Status?.Title === "تحویل شده" || deliveredIds.includes(r.Id);

//       if (showDeliveredOrders) {
//         return isDelivered;
//       } else {
//         return !isDelivered;
//       }
//     });
//   }, [requests, deliveredIds, showDeliveredOrders]);

//   const sortedRequests = useMemo(() => {
//     return [...filteredRequests].sort((a, b) => {
//       if (optimizeData && optimizeData.optimizedOrder) {
//         let aIndex = -1;
//         let bIndex = -1;

//         // بررسی فرمت داده‌ها
//         if (Array.isArray(optimizeData.optimizedOrder)) {
//           const firstItem = optimizeData.optimizedOrder[0];

//           if (typeof firstItem === "object" && firstItem.Id) {
//             // فرمت آبجکت
//             aIndex = optimizeData.optimizedOrder.findIndex(
//               (item) => item.Id === a.Id
//             );
//             bIndex = optimizeData.optimizedOrder.findIndex(
//               (item) => item.Id === b.Id
//             );
//           } else {
//             // فرمت ID
//             aIndex = optimizeData.optimizedOrder.findIndex((id) => id === a.Id);
//             bIndex = optimizeData.optimizedOrder.findIndex((id) => id === b.Id);
//           }
//         }

//         if (aIndex !== -1 && bIndex !== -1) {
//           return aIndex - bIndex;
//         }
//         if (aIndex !== -1) return -1;
//         if (bIndex !== -1) return 1;
//       }

//       // مرتب‌سازی پیش‌فرض
//       const aDelivered = deliveredIds.includes(a.Id);
//       const bDelivered = deliveredIds.includes(b.Id);
//       return aDelivered === bDelivered ? 0 : aDelivered ? 1 : -1;
//     });
//   }, [filteredRequests, optimizeData, deliveredIds]);

//   const handleViewDetails = useCallback((id) => {
//     setSelectedOrderId(id);
//     setShowModal(true);
//   }, []);

//   const handleDeliverSuccess = useCallback(
//     (id) => {
//       setDeliveredIds((prev) => {
//         const updated = [...prev, id];
//         showToastOnce(
//           "✅ تحویل با موفقیت ثبت شد",
//           "success",
//           TOAST_IDS.SUCCESS
//         );
//         setShowDeliveryModal(false);
//         return updated;
//       });
//     },
//     []
//   );

//   const handleNavigationClick = useCallback(
//     (orderData) => {
//       const navigationInfo = {
//         origin: userLocation,
//         destination: {
//           lat: orderData.Location.Latitude,
//           lng: orderData.Location.Longitude,
//         },
//         customerName: orderData.CustomerName,
//       };

//       setNavigationData(navigationInfo);
//       setShowNavigationModal(true);
//     },
//     [userLocation]
//   );

//   // تابع refresh - داده‌های بهینه‌سازی حفظ می‌شوند
//   const handleRefreshOrders = useCallback(() => {
//     dispatch(fetchTodayOrders());
//     setLastFetchTime(Date.now());
//     showToastOnce(
//       "🔄 لیست سفارشات به‌روزرسانی شد",
//       "success",
//       TOAST_IDS.SUCCESS
//     );
//   }, [dispatch]);

//   const handleOptimizeRoute = useCallback(() => {
//     if (optimizeLocked) {
//       showToastOnce(
//         `⏳ بهینه‌سازی تا ${formatTimeRemaining(
//           lockTimeRemaining
//         )} دیگر امکان‌پذیر نیست`,
//         "warning",
//         TOAST_IDS.WARNING
//       );
//       return;
//     }

//     // همیشه اول سعی کن از GPS استفاده کنی
//     if (navigator.geolocation) {
//       showToastOnce(
//         "📍 در حال دریافت موقعیت فعلی شما...",
//         "info",
//         TOAST_IDS.INFO
//       );

//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           const { latitude, longitude } = position.coords;
//           const location = { lat: latitude, lng: longitude };

//           // ارسال درخواست بهینه‌سازی
//           dispatch(optimizeRoute(location)).then((result) => {
//             if (result.meta.requestStatus === "fulfilled") {
//               // ذخیره داده‌های بهینه‌سازی در حافظه
//               setOptimizeData({
//                 location,
//                 optimizedOrder: result.payload || [],
//                 timestamp: Date.now(),
//               });

//               setUserLocation(location);
//               setOptimizeLocked(true);
//               setLockTimeRemaining(LOCK_DURATION);

//               // فقط وضعیت قفل رو در localStorage ذخیره کن
//               const lockData = {
//                 timestamp: Date.now(),
//                 userLocation: location, // موقعیت کاربر رو هم ذخیره کن
//               };
//               localStorage.setItem(
//                 STORAGE_KEYS.OPTIMIZE_LOCK,
//                 JSON.stringify(lockData)
//               );

//               // شروع تایمر
//               startCountdownTimer(LOCK_DURATION);

//               showToastOnce(
//                 "✅ موقعیت فعلی دریافت شد و بهینه‌سازی آغاز شد",
//                 "success",
//                 TOAST_IDS.SUCCESS
//               );
//             }
//           });
//         },
//         (error) => {
//           console.log("GPS Error:", error);
//           showToastOnce(
//             "⚠️ خطا در دریافت موقعیت GPS - لطفاً موقعیت فعلی خود را دستی انتخاب کنید",
//             "warning",
//             TOAST_IDS.WARNING
//           );
//           // GPS جواب نداد، برو سراغ انتخاب دستی
//           setShowMapModal(true);
//         },
//         {
//           timeout: 10000,
//           enableHighAccuracy: true,
//           maximumAge: 0,
//         }
//       );
//     } else {
//       // مرورگر GPS نداره، برو سراغ انتخاب دستی
//       showToastOnce(
//         "⚠️ GPS در دسترس نیست - لطفاً موقعیت فعلی خود را دستی انتخاب کنید",
//         "warning",
//         TOAST_IDS.WARNING
//       );
//       setShowMapModal(true);
//     }
//   }, [
//     dispatch,
//     optimizeLocked,
//     lockTimeRemaining,
//     startCountdownTimer,
//   ]);

//   const handleLocationSelect = useCallback(
//     (location) => {
//       // موقعیت دستی رو هم مستقیماً میفرستیم
//       dispatch(optimizeRoute(location)).then((result) => {
//         if (result.meta.requestStatus === "fulfilled") {
//           // ذخیره داده‌های بهینه‌سازی در حافظه
//           setOptimizeData({
//             location,
//             optimizedOrder: result.payload.optimizedOrder || [],
//             timestamp: Date.now(),
//           });

//           setUserLocation(location);
//           setOptimizeLocked(true);
//           setLockTimeRemaining(LOCK_DURATION);

//           // فقط وضعیت قفل رو در localStorage ذخیره کن
//           const lockData = {
//             timestamp: Date.now(),
//             userLocation: location,
//           };
//           localStorage.setItem(
//             STORAGE_KEYS.OPTIMIZE_LOCK,
//             JSON.stringify(lockData)
//           );

//           // شروع تایمر
//           startCountdownTimer(LOCK_DURATION);

//           showToastOnce(
//             "✅ موقعیت شما ثبت شد و بهینه‌سازی آغاز شد",
//             "success",
//             TOAST_IDS.SUCCESS
//           );
//         }
//       });
//       setShowMapModal(false);
//     },
//     [dispatch, startCountdownTimer]
//   );

//   // نمایش وضعیت بهینه‌سازی
//   const renderOptimizeStatus = () => {
//     if (optimizeData || optimizeLocked) {
//       return (
//         <div className="flex items-center gap-2 text-sm">
//           <div className="flex items-center gap-1 text-green-700 bg-green-50 px-2 py-1 rounded-md">
//             <FaRoute className="text-green-600" />
//             <span>مسیر بهینه‌سازی شده</span>
//           </div>
//           {optimizeLocked && (
//             <div className="flex items-center gap-1 text-orange-600 bg-orange-100 px-2 py-1 rounded-md">
//               <FaLock />
//               <span>{formatTimeRemaining(lockTimeRemaining)}</span>
//             </div>
//           )}
//         </div>
//       );
//     }
//     return null;
//   };

//   // دکمه‌های header
//   const renderHeaderActions = () => (
//     <div className="flex flex-col sm:flex-row gap-2">
//       <button
//         onClick={handleRefreshOrders}
//         className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors"
//         title="بارگذاری مجدد سفارشات"
//       >
//         <FiRefreshCw className="w-4 h-4" />
//         <span className="hidden sm:inline">بروزرسانی</span>
//       </button>

//       <button
//         onClick={handleOptimizeRoute}
//         disabled={optimizeStatus === "pending" || optimizeLocked}
//         className={`flex items-center justify-center gap-2 px-4 py-2 text-sm rounded-md transition-all ${
//           optimizeLocked
//             ? "bg-gray-400 cursor-not-allowed"
//             : "bg-emerald-600 hover:bg-emerald-700"
//         } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
//       >
//         {optimizeLocked ? (
//           <>
//             <FaLock />
//             قفل شده
//           </>
//         ) : (
//           <>
//             <FaRoute />
//             {optimizeStatus === "pending"
//               ? "در حال بهینه‌سازی..."
//               : "بهینه‌سازی مسیر"}
//           </>
//         )}
//       </button>
//     </div>
//   );

//   const isDataReady =
//     (status === "succeeded" || optimizeStatus === "succeeded") &&
//     sortedRequests.length > 0;

//   return (
//     <div className="p-4 min-h-screen">
//       <div className="max-w-screen-2xl mx-auto bg-white shadow-lg rounded-lg p-4 sm:p-6 space-y-6 overflow-hidden">
//         <div className="flex flex-col gap-4">
//           <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
//             <div className="flex flex-col sm:flex-row sm:items-center gap-4">
//               <h1 className="text-lg sm:text-2xl font-semibold text-gray-800 flex items-center gap-2">
//                 <FaClipboardList className="text-emerald-600" />
//                 لیست سفارشات امروز ({sortedRequests.length})
//               </h1>

//               {renderOptimizeStatus()}
//             </div>

//             {renderHeaderActions()}
//           </div>

//           <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
//             {/* فیلتر نمایش سفارشات */}
//             <div className="flex items-center gap-2">
//               <button
//                 onClick={() => setShowDeliveredOrders(false)}
//                 className={`px-3 py-1 text-sm rounded-md transition-all ${
//                   !showDeliveredOrders
//                     ? "bg-blue-600 text-white"
//                     : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                 }`}
//               >
//                 در انتظار تحویل
//               </button>
//               <button
//                 onClick={() => setShowDeliveredOrders(true)}
//                 className={`px-3 py-1 text-sm rounded-md transition-all ${
//                   showDeliveredOrders
//                     ? "bg-green-600 text-white"
//                     : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                 }`}
//               >
//                 تحویل شده
//               </button>
//             </div>

//             {/* نمایش موقعیت کاربر */}
//             {userLocation && (
//               <div className="text-xs text-gray-600 flex items-center gap-1">
//                 📍 موقعیت شما:
//                 <span className="font-mono bg-gray-100 px-2 py-1 rounded">
//                   {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
//                 </span>
//                 {!optimizeLocked && (
//                   <button
//                     onClick={() => setShowMapModal(true)}
//                     className="text-blue-600 hover:text-blue-800 underline ml-2"
//                     title="تغییر موقعیت"
//                   >
//                     تغییر
//                   </button>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>

//         {status === "loading" && (
//           <div className="flex flex-col items-center justify-center py-24 text-blue-600 animate-pulse gap-3">
//             <FiLoader className="text-4xl animate-spin" />
//             <span className="text-base">در حال دریافت اطلاعات...</span>
//           </div>
//         )}

//         {status === "failed" && (
//           <div className="flex flex-col items-center justify-center py-24 text-red-600 gap-3">
//             <FiAlertCircle className="text-4xl" />
//             <span className="text-base">خطا در دریافت سفارش‌ها: {error}</span>
//           </div>
//         )}

//         {status === "succeeded" && sortedRequests.length === 0 && (
//           <div className="text-center text-gray-500 text-lg font-medium py-20">
//             {showDeliveredOrders
//               ? "😊 هنوز سفارشی تحویل نداده‌اید"
//               : "😕 سفارشی برای تحویل باقی نمانده است"}
//           </div>
//         )}

//         {isDataReady && (
//           <div className="overflow-x-auto">
//             <div className="w-full">
//               <DataGrid
//                 dataSource={sortedRequests}
//                 keyExpr="Id"
//                 showBorders
//                 rtlEnabled
//                 columnAutoWidth
//                 allowColumnResizing
//                 rowAlternationEnabled
//                 hoverStateEnabled
//                 noDataText="سفارشی یافت نشد"
//                 columnHidingEnabled
//                 onRowPrepared={(e) => {
//                   if (
//                     e.rowType === "data" &&
//                     (deliveredIds.includes(e.data.Id) ||
//                       e.data.Status?.Title === "تحویل شده")
//                   ) {
//                     e.rowElement.classList.add("bg-green-50");
//                   }
//                 }}
//               >
//                 <SearchPanel visible />
//                 <Paging defaultPageSize={10} />
//                 <Pager
//                   showPageSizeSelector
//                   allowedPageSizes={[10, 20, 50]}
//                   showInfo
//                 />

//                 <Column
//                   dataField="Index"
//                   caption={optimizeData ? "ترتیب بهینه" : "ترتیب"}
//                   width={60}
//                   cellRender={({ rowIndex }) => (
//                     <div className="flex items-center gap-1">
//                       <span>{rowIndex + 1}</span>
//                       {optimizeData && (
//                         <span className="text-xs text-green-600">✓</span>
//                       )}
//                     </div>
//                   )}
//                 />
//                 <Column dataField="Id" width={60} caption="شماره سفارش" />
//                 <Column dataField="CustomerName" caption="نام مشتری" />
//                 <Column
//                   dataField="CustomerPhone"
//                   caption="تلفن"
//                   minWidth={110}
//                   cellRender={({ data }) => (
//                     <a
//                       href={`tel:${data.CustomerPhone}`}
//                       className="text-blue-600 hover:text-blue-800 underline"
//                     >
//                       {data.CustomerPhone}
//                     </a>
//                   )}
//                 />
//                 <Column
//                   caption="وضعیت"
//                   minWidth={90}
//                   cellRender={({ data }) => {
//                     const actualStatus = deliveredIds.includes(data.Id)
//                       ? { Title: "تحویل شده" }
//                       : data.Status;
//                     return getStatusBadge(actualStatus);
//                   }}
//                 />
//                 <Column
//                   dataField="DeliveryTimeDisplay"
//                   caption="زمان"
//                   wrap={true}
//                   minWidth={100}
//                   maxWidth={120}
//                   className="whitespace-pre-line break-words text-xs text-gray-700"
//                 />
//                 <Column
//                   caption="خلاصه خدمات"
//                   minWidth={100}
//                   maxWidth={120}
//                   wrap={true}
//                   cellRender={({ data }) => {
//                     const requestItems = data.RequestItems || [];

//                     // تجمیع بر اساس CoolerUnitId
//                     const summaryMap = new Map();

//                     requestItems.forEach((item) => {
//                       const id = item.CoolerUnit.Id;
//                       const title = item.CoolerUnit.Title;
//                       const quantity = item.Quantity;

//                       if (!summaryMap.has(id)) {
//                         summaryMap.set(id, {
//                           CoolerUnitId: id,
//                           CoolerUnitTitle: title,
//                           CoolerUnitCount: 0,
//                           Services: new Map(),
//                         });
//                       }

//                       const current = summaryMap.get(id);
//                       current.CoolerUnitCount += quantity;

//                       // جمع خدمات
//                       (item.Services || []).forEach((service) => {
//                         if (!current.Services.has(service.Id)) {
//                           current.Services.set(service.Id, {
//                             Id: service.Id,
//                             ServiceTitle: service.Title,
//                             ServiceCount: 0,
//                           });
//                         }
//                         current.Services.get(service.Id).ServiceCount +=
//                           service.Quantity;
//                       });
//                     });

//                     const summary = Array.from(summaryMap.values());

//                     return (
//                       <div className="whitespace-pre-line break-words text-xs text-gray-700 space-y-1 leading-5">
//                         {summary.map((item) => (
//                           <div key={item.CoolerUnitId}>
//                             <div className="font-semibold text-blue-800">
//                               {item.CoolerUnitTitle} × {item.CoolerUnitCount}
//                             </div>
//                             <ul className="list-disc pr-4">
//                               {Array.from(item.Services.values()).map((s) => (
//                                 <li key={s.Id}>
//                                   {s.ServiceTitle} × {s.ServiceCount}
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>
//                         ))}
//                       </div>
//                     );
//                   }}
//                 />

//                 <Column
//                   dataField="Address"
//                   caption="آدرس"
//                   minWidth={100}
//                   maxWidth={120}
//                   wrap={true}
//                   cellRender={({ data }) => (
//                     <div className="whitespace-pre-line break-words text-xs text-gray-700">
//                       {data.Address}
//                     </div>
//                   )}
//                 />
//                 <Column
//                   caption="مسیریابی"
//                   width={100}
//                   cellRender={({ data }) =>
//                     data.Location && userLocation ? (
//                       <button
//                         onClick={() => handleNavigationClick(data)}
//                         className="flex items-center gap-1 px-2 py-1 bg-white border border-blue-300 text-blue-700 hover:bg-blue-50 text-xs rounded-md"
//                       >
//                         <FaMapMarkedAlt className="w-4 h-4" />
//                         <span className="hidden sm:inline">مسیر</span>
//                       </button>
//                     ) : (
//                       <span className="text-gray-400 text-xs">نامشخص</span>
//                     )
//                   }
//                 />
//                 <Column
//                   caption="جزئیات"
//                   width={100}
//                   cellRender={({ data }) => (
//                     <button
//                       onClick={() => handleViewDetails(data.Id)}
//                       className="flex items-center gap-1 px-2 py-1 bg-white border border-blue-300 text-blue-700 hover:bg-blue-50 text-xs rounded-md"
//                     >
//                       <FiEye className="w-4 h-4" />
//                       <span className="hidden sm:inline">جزئیات</span>
//                     </button>
//                   )}
//                 />
//                 <Column
//                   caption="تعیین وضعیت"
//                   width={140}
//                   cellRender={({ data }) => (
//                     <button
//                       onClick={() => {
//                         setSelectedOrderId(data.Id);
//                         setShowDeliveryModal(true);
//                       }}
//                       className="flex items-center gap-1 px-2 py-1 bg-green-50 border border-green-300 text-green-700 hover:bg-green-100 text-xs rounded-md"
//                     >
//                       <MdDeliveryDining className="w-4 h-4" />
//                       <span className="hidden sm:inline">تعیین وضعیت</span>
//                     </button>
//                   )}
//                 />
//               </DataGrid>
//             </div>
//           </div>
//         )}

//         {/* پیام وضعیت بهینه‌سازی */}
//         {optimizeStatus === "pending" && (
//           <p className="text-blue-600 text-sm text-center mt-6 animate-pulse">
//             ⏳ در حال بهینه‌سازی مسیر...
//           </p>
//         )}
//         {optimizeStatus === "succeeded" && optimizeData && (
//           <p className="text-green-600 text-sm text-center mt-6">
//             ✅ مسیر سفارش‌ها با موفقیت بهینه‌سازی شد.
//           </p>
//         )}
//         {optimizeStatus === "failed" && (
//           <p className="text-red-500 text-sm text-center mt-6">
//             ❌ خطا در بهینه‌سازی مسیر: {error}
//           </p>
//         )}
//       </div>

//       {/* مودال‌ها */}
//       {showModal && (
//         <OrderDetailsModal
//           orderId={selectedOrderId}
//           onClose={() => setShowModal(false)}
//         />
//       )}

//       {showDeliveryModal && (
//         <DeliveryConfirmModal
//           requestId={selectedOrderId}
//           onClose={() => setShowDeliveryModal(false)}
//           onSuccess={() => handleDeliverSuccess(selectedOrderId)}
//         />
//       )}

//       {showMapModal && (
//         <MapLocationPicker
//           isOpen={showMapModal}
//           onClose={() => setShowMapModal(false)}
//           onLocationSelect={handleLocationSelect}
//         />
//       )}

//       {showNavigationModal && navigationData && (
//         <NavigationModal
//           isOpen={showNavigationModal}
//           onClose={() => setShowNavigationModal(false)}
//           origin={navigationData.origin}
//           destination={navigationData.destination}
//           customerName={navigationData.customerName}
//         />
//       )}
//     </div>
//   );
// };

// export default TodayRequests;
