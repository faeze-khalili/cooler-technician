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
import NavigationButton from "../navigation/NavigationButton";
import MapLocationPicker from "./MapLocationPicker";

import { FiAlertCircle, FiLoader, FiEye } from "react-icons/fi";
import { FaRoute, FaClipboardList, FaMapMarkedAlt } from "react-icons/fa";
import { MdDeliveryDining } from "react-icons/md";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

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
    default:
      break;
  }

  return (
    <span className={`px-2 py-1 rounded text-xs font-medium ${color}`}>
      {title}
    </span>
  );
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
  const [deliveredIds, setDeliveredIds] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const fetchedOnceRef = useRef(false);

  useEffect(() => {
    if (!fetchedOnceRef.current) {
      dispatch(fetchTodayOrders());
      fetchedOnceRef.current = true;
    }
  }, [dispatch]);

  const filteredRequests = (requests || []).filter(
    (r) => r.Status?.Title !== "تحویل شده"
  );

  const sortedRequests = [...filteredRequests].sort((a, b) => {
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
        if (updated.length % 3 === 0) {
          handleOptimizeRoute();
        }
        return updated;
      });
    },
    [dispatch]
  );

  const handleOptimizeRoute = useCallback(() => {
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
          // موقعیت رو ذخیره نمیکنیم، مستقیماً میفرستیم
          dispatch(optimizeRoute(location));
          showToastOnce(
            "✅ موقعیت فعلی دریافت شد و بهینه‌سازی آغاز شد",
            "success",
            TOAST_IDS.SUCCESS
          );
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
  }, [dispatch]);

  const handleLocationSelect = useCallback(
    (location) => {
      // موقعیت دستی رو هم ذخیره نمیکنیم، مستقیماً میفرستیم
      dispatch(optimizeRoute(location));
      showToastOnce(
        "✅ موقعیت شما ثبت شد و بهینه‌سازی آغاز شد",
        "success",
        TOAST_IDS.SUCCESS
      );
      setShowMapModal(false);
    },
    [dispatch]
  );

  const isDataReady =
    (status === "succeeded" || optimizeStatus === "succeeded") &&
    sortedRequests.length > 0;

  return (
    <div className="p-4 min-h-screen">
      <div className="max-w-screen-2xl mx-auto bg-white shadow-lg rounded-lg p-4 sm:p-6 space-y-6 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <h1 className="text-lg sm:text-2xl font-semibold text-gray-800 flex items-center gap-2">
            <FaClipboardList className="text-emerald-600" />
            لیست سفارشات امروز ({filteredRequests.length})
          </h1>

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
                disabled={optimizeStatus === "pending"}
                className="flex items-center justify-center gap-2 px-4 py-2 text-sm sm:text-base bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaRoute />
                {optimizeStatus === "pending"
                  ? "در حال بهینه‌سازی..."
                  : "بهینه‌سازی مسیر"}
              </button>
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
            😕 سفارشی برای امروز ثبت نشده است.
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
                    deliveredIds.includes(e.data.Id)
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

                <Column dataField="Index" caption="ترتیب" width={60} />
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
                  cellRender={({ data }) => getStatusBadge(data.Status)}
                />
                <Column
                  dataField="DeliveryTimeDisplay"
                  caption="زمان"
                  wrap={true}
                />
                <Column
                  caption="خلاصه خدمات"
                  minWidth={120}
                  wrap={true}
                  cellRender={({ data }) => {
                    const summary = data.RequestSummery || [];
                    return (
                      <div className="text-xs text-gray-700 space-y-1 leading-5">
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
                    data.Location ? (
                      <NavigationButton
                        destination={{
                          lat: data.Location.Latitude,
                          lng: data.Location.Longitude,
                        }}
                        className="flex items-center gap-1 px-2 py-1 bg-white border border-blue-300 text-blue-700 hover:bg-blue-50 text-xs rounded-md"
                        title="مسیریابی"
                        icon={<FaMapMarkedAlt className="w-4 h-4" />}
                      >
                        <span className="hidden sm:inline">مسیر</span>
                      </NavigationButton>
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
    </div>
  );
};

export default TodayRequests;
