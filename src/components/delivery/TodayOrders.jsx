import React, { useEffect, useState, useRef, useCallback } from "react";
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

import { FiAlertCircle, FiLoader, FiEye, FiClock } from "react-icons/fi";
import { FaRoute, FaClipboardList, FaMapMarkedAlt, FaLock } from "react-icons/fa";
import { MdDeliveryDining } from "react-icons/md";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

// کلیدهای localStorage
const STORAGE_KEYS = {
  OPTIMIZE_DATA: 'courier_optimize_data',
  OPTIMIZE_TIMESTAMP: 'courier_optimize_timestamp',
  DELIVERED_IDS: 'courier_delivered_ids'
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
  
  const fetchedOnceRef = useRef(false);
  const timerRef = useRef(null);

  // بارگذاری داده‌های ذخیره شده از localStorage
  useEffect(() => {
    const savedDeliveredIds = localStorage.getItem(STORAGE_KEYS.DELIVERED_IDS);
    if (savedDeliveredIds) {
      setDeliveredIds(JSON.parse(savedDeliveredIds));
    }

    const savedOptimizeData = localStorage.getItem(STORAGE_KEYS.OPTIMIZE_DATA);
    const savedTimestamp = localStorage.getItem(STORAGE_KEYS.OPTIMIZE_TIMESTAMP);
    
    if (savedOptimizeData && savedTimestamp) {
      const timestamp = parseInt(savedTimestamp);
      const now = Date.now();
      const timeDiff = now - timestamp;
      
      if (timeDiff < LOCK_DURATION) {
        const parsedData = JSON.parse(savedOptimizeData);
        setOptimizeData(parsedData);
        setUserLocation(parsedData.location); // موقعیت کاربر را هم تنظیم کن
        setOptimizeLocked(true);
        setLockTimeRemaining(LOCK_DURATION - timeDiff);
        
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
    localStorage.setItem(STORAGE_KEYS.DELIVERED_IDS, JSON.stringify(deliveredIds));
  }, [deliveredIds]);

  // شروع تایمر برای شمارش معکوس
  const startCountdownTimer = useCallback((initialTime) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      setLockTimeRemaining(prev => {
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

  useEffect(() => {
    if (!fetchedOnceRef.current) {
      dispatch(fetchTodayOrders());
      fetchedOnceRef.current = true;
    }
  }, [dispatch]);

  // فیلتر کردن درخواست‌ها بر اساس وضعیت نمایش
  const filteredRequests = (requests || []).filter((r) => {
    const isDelivered = r.Status?.Title === "تحویل شده" || deliveredIds.includes(r.Id);
    
    if (showDeliveredOrders) {
      return isDelivered;
    } else {
      return !isDelivered;
    }
  });

  // مرتب‌سازی درخواست‌ها بر اساس داده‌های بهینه‌سازی
  const sortedRequests = [...filteredRequests].sort((a, b) => {
    if (optimizeData && optimizeData.optimizedOrder) {
      const aIndex = optimizeData.optimizedOrder.findIndex(id => id === a.Id);
      const bIndex = optimizeData.optimizedOrder.findIndex(id => id === b.Id);
      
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

  const handleViewDetails = useCallback((id) => {
    setSelectedOrderId(id);
    setShowModal(true);
  }, []);

  const handleDeliverSuccess = useCallback(
    (id) => {
      setDeliveredIds((prev) => {
        const updated = [...prev, id];
        showToastOnce(
          "✅ تحویل با موفقیت ثبت شد",
          "success",
          TOAST_IDS.SUCCESS
        );
        setShowDeliveryModal(false);
        
        return updated;
      });
    },
    [showDeliveredOrders]
  );

  const handleNavigationClick = useCallback((orderData) => {
    const navigationInfo = {
      origin: userLocation, // موقعیت کاربر (از بهینه‌سازی)
      destination: {
        lat: orderData.Location.Latitude,
        lng: orderData.Location.Longitude,
      },
      customerName: orderData.CustomerName,
    };
    
    setNavigationData(navigationInfo);
    setShowNavigationModal(true);
  }, [userLocation]);

  const handleOptimizeRoute = useCallback(() => {
    if (optimizeLocked) {
      showToastOnce(
        `⏳ بهینه‌سازی تا ${formatTimeRemaining(lockTimeRemaining)} دیگر امکان‌پذیر نیست`,
        "warning",
        TOAST_IDS.WARNING
      );
      return;
    }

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
            if (result.meta.requestStatus === 'fulfilled') {
              const opt = result.payload;
              console.log("opt", opt);
              // ذخیره داده‌های بهینه‌سازی
              const optimizedData = {
                location,
                optimizedOrder: result.payload || [],
                timestamp: Date.now()
              };
              
              console.log("optimizedData", optimizedData )
            
              setOptimizeData(optimizedData);
              setUserLocation(location); // موقعیت کاربر را تنظیم کن
              setOptimizeLocked(true);
              setLockTimeRemaining(LOCK_DURATION);
              
              // ذخیره در localStorage
              localStorage.setItem(STORAGE_KEYS.OPTIMIZE_DATA, JSON.stringify(optimizedData));
              localStorage.setItem(STORAGE_KEYS.OPTIMIZE_TIMESTAMP, Date.now().toString());
              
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
  }, [dispatch, optimizeLocked, lockTimeRemaining, startCountdownTimer]);

  const handleLocationSelect = useCallback(
    (location) => {
      // موقعیت دستی رو هم مستقیماً میفرستیم
      dispatch(optimizeRoute(location)).then((result) => {
        if (result.meta.requestStatus === 'fulfilled') {
          // ذخیره داده‌های بهینه‌سازی
          const optimize = result.payload;
          console.log("optimize", optimize)
          const optimizedData = {
            location,
            optimizedOrder: result.payload.optimizedOrder || [],
            timestamp: Date.now()
          };
          
          setOptimizeData(optimizedData);
          setUserLocation(location); // موقعیت کاربر را تنظیم کن
          setOptimizeLocked(true);
          setLockTimeRemaining(LOCK_DURATION);
          
          // ذخیره در localStorage
          localStorage.setItem(STORAGE_KEYS.OPTIMIZE_DATA, JSON.stringify(optimizedData));
          localStorage.setItem(STORAGE_KEYS.OPTIMIZE_TIMESTAMP, Date.now().toString());
          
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
    [dispatch, startCountdownTimer]
  );

  const isDataReady =
    (status === "succeeded" || optimizeStatus === "succeeded") &&
    sortedRequests.length > 0;

  return (
    <div className="p-4 min-h-screen">
      <div className="max-w-screen-2xl mx-auto bg-white shadow-lg rounded-lg p-4 sm:p-6 space-y-6 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <h1 className="text-lg sm:text-2xl font-semibold text-gray-800 flex items-center gap-2">
              <FaClipboardList className="text-emerald-600" />
              لیست سفارشات امروز ({filteredRequests.length})
            </h1>
            
            {/* فیلتر نمایش سفارشات */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowDeliveredOrders(false)}
                className={`px-3 py-1 text-sm rounded-md transition-all ${
                  !showDeliveredOrders
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                در انتظار تحویل
              </button>
              <button
                onClick={() => setShowDeliveredOrders(true)}
                className={`px-3 py-1 text-sm rounded-md transition-all ${
                  showDeliveredOrders
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                تحویل شده
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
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

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={handleOptimizeRoute}
                disabled={optimizeStatus === "pending" || optimizeLocked}
                className={`flex items-center justify-center gap-2 px-4 py-2 text-sm sm:text-base rounded-md transition-all ${
                  optimizeLocked
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-emerald-600 hover:bg-emerald-700'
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
              
              {optimizeLocked && (
                <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                  <FiClock />
                  {formatTimeRemaining(lockTimeRemaining)}
                </div>
              )}
            </div>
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

        {status === "succeeded" && filteredRequests.length === 0 && (
          <div className="text-center text-gray-500 text-lg font-medium py-20">
            {showDeliveredOrders 
              ? "😊 هنوز سفارشی تحویل نداده‌اید"
              : "😕 سفارشی برای تحویل باقی نمانده است"
            }
          </div>
        )}

        {isDataReady && (
          <div className="overflow-x-auto">
            <div className="w-full overflow-x-auto">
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
                    (deliveredIds.includes(e.data.Id) || e.data.Status?.Title === "تحویل شده")
                  ) {
                    e.rowElement.classList.add("bg-green-50");
                  }
                }}
              >
                <SearchPanel visible />
                <ColumnChooser enabled />
                <Paging defaultPageSize={10} />
                <Pager
                  showPageSizeSelector
                  allowedPageSizes={[10, 20, 50]}
                  showInfo
                />
                <Export enabled />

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
                    const summary = data.RequestSummery || [];
                    return (
                      <div className="whitespace-pre-line break-words text-xs text-gray-700 space-y-1 leading-5">
                        {summary.map((item) => (
                          <div key={item.CoolerUnitId}>
                            <div className="font-semibold text-blue-800">
                              {item.CoolerUnitTitle} × {item.CoolerUnitCount}
                            </div>
                            <ul className="list-disc pr-4">
                              {item.Service?.map((s) => (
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
                  caption="تحویل"
                  width={100}
                  cellRender={({ data }) => (
                    <button
                      onClick={() => {
                        setSelectedOrderId(data.Id);
                        setShowDeliveryModal(true);
                      }}
                      className="flex items-center gap-1 px-2 py-1 bg-green-50 border border-green-300 text-green-700 hover:bg-green-100 text-xs rounded-md"
                    >
                      <MdDeliveryDining className="w-4 h-4" />
                      <span className="hidden sm:inline">تحویل</span>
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

// import React, { useEffect, useState, useRef, useCallback } from "react";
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
// import NavigationModal from "../navigation/MapSelectorModal";

// import { FiAlertCircle, FiLoader, FiEye, FiClock } from "react-icons/fi";
// import { FaRoute, FaClipboardList, FaMapMarkedAlt, FaLock } from "react-icons/fa";
// import { MdDeliveryDining } from "react-icons/md";
// import { showToastOnce, TOAST_IDS } from "../../services/toastService";

// // موقعیت ثابت کاربر
// const FIXED_USER_LOCATION = {
//   lat: 35.71026291915079,
//   lng: 51.26555440740705
// };

// // کلیدهای localStorage
// const STORAGE_KEYS = {
//   OPTIMIZE_DATA: 'courier_optimize_data',
//   OPTIMIZE_TIMESTAMP: 'courier_optimize_timestamp',
//   DELIVERED_IDS: 'courier_delivered_ids'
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
//   const [showNavigationModal, setShowNavigationModal] = useState(false);
//   const [navigationData, setNavigationData] = useState(null);
//   const [deliveredIds, setDeliveredIds] = useState([]);
//   const [optimizeData, setOptimizeData] = useState(null);
//   const [optimizeLocked, setOptimizeLocked] = useState(false);
//   const [lockTimeRemaining, setLockTimeRemaining] = useState(0);
//   const [showDeliveredOrders, setShowDeliveredOrders] = useState(false);
  
//   const fetchedOnceRef = useRef(false);
//   const timerRef = useRef(null);

//   // بارگذاری داده‌های ذخیره شده از localStorage
//   useEffect(() => {
//     const savedDeliveredIds = localStorage.getItem(STORAGE_KEYS.DELIVERED_IDS);
//     if (savedDeliveredIds) {
//       setDeliveredIds(JSON.parse(savedDeliveredIds));
//     }

//     const savedOptimizeData = localStorage.getItem(STORAGE_KEYS.OPTIMIZE_DATA);
//     const savedTimestamp = localStorage.getItem(STORAGE_KEYS.OPTIMIZE_TIMESTAMP);
    
//     if (savedOptimizeData && savedTimestamp) {
//       const timestamp = parseInt(savedTimestamp);
//       const now = Date.now();
//       const timeDiff = now - timestamp;
      
//       if (timeDiff < LOCK_DURATION) {
//         const parsedData = JSON.parse(savedOptimizeData);
//         setOptimizeData(parsedData);
//         setOptimizeLocked(true);
//         setLockTimeRemaining(LOCK_DURATION - timeDiff);
        
//         // شروع تایمر برای به‌روزرسانی زمان باقی‌مانده
//         startCountdownTimer(LOCK_DURATION - timeDiff);
//       } else {
//         // داده‌ها منقضی شده‌اند
//         localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_DATA);
//         localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_TIMESTAMP);
//       }
//     }
//   }, []);

//   // ذخیره تغییرات deliveredIds در localStorage
//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEYS.DELIVERED_IDS, JSON.stringify(deliveredIds));
//   }, [deliveredIds]);

//   // شروع تایمر برای شمارش معکوس
//   const startCountdownTimer = useCallback((initialTime) => {
//     if (timerRef.current) {
//       clearInterval(timerRef.current);
//     }

//     timerRef.current = setInterval(() => {
//       setLockTimeRemaining(prev => {
//         const newTime = prev - 1000;
//         if (newTime <= 0) {
//           setOptimizeLocked(false);
//           setOptimizeData(null);
//           localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_DATA);
//           localStorage.removeItem(STORAGE_KEYS.OPTIMIZE_TIMESTAMP);
//           if (timerRef.current) {
//             clearInterval(timerRef.current);
//           }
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

//   useEffect(() => {
//     if (!fetchedOnceRef.current) {
//       dispatch(fetchTodayOrders());
//       fetchedOnceRef.current = true;
//     }
//   }, [dispatch]);

//   // فیلتر کردن درخواست‌ها بر اساس وضعیت نمایش
//   const filteredRequests = (requests || []).filter((r) => {
//     const isDelivered = r.Status?.Title === "تحویل شده" || deliveredIds.includes(r.Id);
    
//     if (showDeliveredOrders) {
//       return isDelivered;
//     } else {
//       return !isDelivered;
//     }
//   });

//   // مرتب‌سازی درخواست‌ها بر اساس داده‌های بهینه‌سازی
//   const sortedRequests = [...filteredRequests].sort((a, b) => {
//     if (optimizeData && optimizeData.optimizedOrder) {
//       const aIndex = optimizeData.optimizedOrder.findIndex(id => id === a.Id);
//       const bIndex = optimizeData.optimizedOrder.findIndex(id => id === b.Id);
      
//       if (aIndex !== -1 && bIndex !== -1) {
//         return aIndex - bIndex;
//       }
//       if (aIndex !== -1) return -1;
//       if (bIndex !== -1) return 1;
//     }
    
//     // مرتب‌سازی پیش‌فرض
//     const aDelivered = deliveredIds.includes(a.Id);
//     const bDelivered = deliveredIds.includes(b.Id);
//     return aDelivered === bDelivered ? 0 : aDelivered ? 1 : -1;
//   });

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
//     [showDeliveredOrders]
//   );

//   const handleNavigationClick = useCallback((orderData) => {
//     const navigationInfo = {
//       origin: FIXED_USER_LOCATION,
//       destination: {
//         lat: orderData.Location.Latitude,
//         lng: orderData.Location.Longitude,
//       },
//       customerName: orderData.CustomerName,
//     };
    
//     setNavigationData(navigationInfo);
//     setShowNavigationModal(true);
//   }, []);

//   const handleOptimizeRoute = useCallback(() => {
//     if (optimizeLocked) {
//       showToastOnce(
//         `⏳ بهینه‌سازی تا ${formatTimeRemaining(lockTimeRemaining)} دیگر امکان‌پذیر نیست`,
//         "warning",
//         TOAST_IDS.WARNING
//       );
//       return;
//     }

//     // استفاده از موقعیت ثابت برای بهینه‌سازی
//     showToastOnce(
//       "🚀 بهینه‌سازی مسیر آغاز شد...",
//       "info",
//       TOAST_IDS.INFO
//     );

//     dispatch(optimizeRoute(FIXED_USER_LOCATION)).then((result) => {
//       if (result.meta.requestStatus === 'fulfilled') {
//         // ذخیره داده‌های بهینه‌سازی
//         const optimizedData = {
//           location: FIXED_USER_LOCATION,
//           optimizedOrder: result.payload.optimizedOrder || [],
//           timestamp: Date.now()
//         };
        
//         setOptimizeData(optimizedData);
//         setOptimizeLocked(true);
//         setLockTimeRemaining(LOCK_DURATION);
        
//         // ذخیره در localStorage
//         localStorage.setItem(STORAGE_KEYS.OPTIMIZE_DATA, JSON.stringify(optimizedData));
//         localStorage.setItem(STORAGE_KEYS.OPTIMIZE_TIMESTAMP, Date.now().toString());
        
//         // شروع تایمر
//         startCountdownTimer(LOCK_DURATION);
        
//         showToastOnce(
//           "✅ بهینه‌سازی مسیر با موفقیت انجام شد",
//           "success",
//           TOAST_IDS.SUCCESS
//         );
//       }
//     });
//   }, [dispatch, optimizeLocked, lockTimeRemaining, startCountdownTimer]);

//   const isDataReady =
//     (status === "succeeded" || optimizeStatus === "succeeded") &&
//     sortedRequests.length > 0;

//   return (
//     <div className="p-4 min-h-screen">
//       <div className="max-w-screen-2xl mx-auto bg-white shadow-lg rounded-lg p-4 sm:p-6 space-y-6 overflow-hidden">
//         <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
//           <div className="flex flex-col sm:flex-row sm:items-center gap-4">
//             <h1 className="text-lg sm:text-2xl font-semibold text-gray-800 flex items-center gap-2">
//               <FaClipboardList className="text-emerald-600" />
//               لیست سفارشات امروز ({filteredRequests.length})
//             </h1>
            
//             {/* فیلتر نمایش سفارشات */}
//             <div className="flex items-center gap-2">
//               <button
//                 onClick={() => setShowDeliveredOrders(false)}
//                 className={`px-3 py-1 text-sm rounded-md transition-all ${
//                   !showDeliveredOrders
//                     ? 'bg-blue-600 text-white'
//                     : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                 }`}
//               >
//                 در انتظار تحویل
//               </button>
//               <button
//                 onClick={() => setShowDeliveredOrders(true)}
//                 className={`px-3 py-1 text-sm rounded-md transition-all ${
//                   showDeliveredOrders
//                     ? 'bg-green-600 text-white'
//                     : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                 }`}
//               >
//                 تحویل شده
//               </button>
//             </div>
//           </div>

//           <div className="flex flex-col sm:flex-row gap-2">
//             {/* نمایش موقعیت ثابت */}
//             <div className="text-xs text-gray-600 flex items-center gap-1">
//               📍 موقعیت پایگاه:
//               <span className="font-mono bg-gray-100 px-2 py-1 rounded">
//                 {FIXED_USER_LOCATION.lat.toFixed(4)}, {FIXED_USER_LOCATION.lng.toFixed(4)}
//               </span>
//             </div>

//             <div className="flex flex-col sm:flex-row gap-2">
//               <button
//                 onClick={handleOptimizeRoute}
//                 disabled={optimizeStatus === "pending" || optimizeLocked}
//                 className={`flex items-center justify-center gap-2 px-4 py-2 text-sm sm:text-base rounded-md transition-all ${
//                   optimizeLocked
//                     ? 'bg-gray-400 cursor-not-allowed'
//                     : 'bg-emerald-600 hover:bg-emerald-700'
//                 } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
//               >
//                 {optimizeLocked ? (
//                   <>
//                     <FaLock />
//                     قفل شده
//                   </>
//                 ) : (
//                   <>
//                     <FaRoute />
//                     {optimizeStatus === "pending"
//                       ? "در حال بهینه‌سازی..."
//                       : "بهینه‌سازی مسیر"}
//                   </>
//                 )}
//               </button>
              
//               {optimizeLocked && (
//                 <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
//                   <FiClock />
//                   {formatTimeRemaining(lockTimeRemaining)}
//                 </div>
//               )}
//             </div>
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

//         {status === "succeeded" && filteredRequests.length === 0 && (
//           <div className="text-center text-gray-500 text-lg font-medium py-20">
//             {showDeliveredOrders 
//               ? "😊 هنوز سفارشی تحویل نداده‌اید"
//               : "😕 سفارشی برای تحویل باقی نمانده است"
//             }
//           </div>
//         )}

//         {isDataReady && (
//           <div className="overflow-x-auto">
//             <div className="w-full overflow-x-auto">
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
//                     (deliveredIds.includes(e.data.Id) || e.data.Status?.Title === "تحویل شده")
//                   ) {
//                     e.rowElement.classList.add("bg-green-50");
//                   }
//                 }}
//               >
//                 <SearchPanel visible />
//                 <ColumnChooser enabled />
//                 <Paging defaultPageSize={10} />
//                 <Pager
//                   showPageSizeSelector
//                   allowedPageSizes={[10, 20, 50]}
//                   showInfo
//                 />
//                 <Export enabled />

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
//                 />
//                 <Column
//                   caption="خلاصه خدمات"
//                   minWidth={120}
//                   wrap={true}
//                   cellRender={({ data }) => {
//                     const summary = data.RequestSummery || [];
//                     return (
//                       <div className="text-xs text-gray-700 space-y-1 leading-5">
//                         {summary.map((item) => (
//                           <div key={item.CoolerUnitId}>
//                             <div className="font-semibold text-blue-800">
//                               {item.CoolerUnitTitle} × {item.CoolerUnitCount}
//                             </div>
//                             <ul className="list-disc pr-4">
//                               {item.Service?.map((s) => (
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
//                     data.Location ? (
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
//                   caption="تحویل"
//                   width={100}
//                   cellRender={({ data }) => (
//                     <button
//                       onClick={() => {
//                         setSelectedOrderId(data.Id);
//                         setShowDeliveryModal(true);
//                       }}
//                       className="flex items-center gap-1 px-2 py-1 bg-green-50 border border-green-300 text-green-700 hover:bg-green-100 text-xs rounded-md"
//                     >
//                       <MdDeliveryDining className="w-4 h-4" />
//                       <span className="hidden sm:inline">تحویل</span>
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
//         {optimizeStatus === "succeeded" && (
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