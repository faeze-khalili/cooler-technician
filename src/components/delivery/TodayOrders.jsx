import React, { useEffect, useState, useRef } from "react";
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
import NavigationButton from "./NavigationButton";
import {
  fetchTodayOrders,
  optimizeRoute,
} from "../../redux/courier/courierThunks";
import { FiAlertCircle, FiLoader, FiEye, FiPackage } from "react-icons/fi";
import { FaRoute, FaClipboardList, FaMapMarkedAlt } from "react-icons/fa";

import { MdDeliveryDining } from "react-icons/md";

import OrderDetailsModal from "./OrderDetailsModal";
import DeliveryConfirmModal from "./DeliveryConfirmModal";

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
  const [deliveredIds, setDeliveredIds] = useState([]);
  const fetchedOnceRef = useRef(false);

  const handleViewDetails = (id) => {
    setSelectedOrderId(id);
    setShowModal(true);
  };

  useEffect(() => {
    if (!fetchedOnceRef.current) {
      dispatch(fetchTodayOrders());
      fetchedOnceRef.current = true;
    }
  }, []);

  const isDataReady =
    (status === "succeeded" || optimizeStatus === "succeeded") &&
    requests.length > 0;
     const sortedRequests = [...requests].sort((a, b) => {
    const aDelivered = deliveredIds.includes(a.Id);
    const bDelivered = deliveredIds.includes(b.Id);
    if (aDelivered === bDelivered) return 0;
    return aDelivered ? 1 : -1; // تحویلی‌ها پایین برن
  });

  return (
    <div className="p-4 min-h-screen">
    <div className="max-w-7xl min-w-fit mx-auto bg-white shadow-md rounded-lg p-6 space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <FaClipboardList className="text-emerald-600" />
            لیست سفارشات امروز
          </h1>
        

          <button
            onClick={() => dispatch(optimizeRoute())}
            disabled={optimizeStatus === "pending"}
            className="flex items-center gap-2 px-4 py-2 text-sm sm:text-base bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FaRoute />
            {optimizeStatus === "pending"
              ? "در حال بهینه‌سازی..."
              : "بهینه‌سازی مسیر"}
          </button>
        </div>

        {/* 🔄 Loading */}
        {status === "loading" && (
          <div className="flex flex-col items-center justify-center py-24 text-blue-600 animate-pulse gap-3">
            <FiLoader className="text-4xl animate-spin" />
            <span className="text-sm sm:text-base">
              در حال دریافت اطلاعات...
            </span>
          </div>
        )}

        {/* ❌ Error */}
        {status === "failed" && (
          <div className="flex flex-col items-center justify-center py-24 text-red-600 gap-3">
            <FiAlertCircle className="text-4xl" />
            <span className="text-sm sm:text-base">
              خطا در دریافت سفارش‌ها: {error}
            </span>
          </div>
        )}

        {/* 💤 No Orders */}
        {status === "succeeded" && requests.length === 0 && (
          <div className="text-center text-gray-500 text-lg font-medium py-20">
            😕 سفارشی برای امروز ثبت نشده است.
          </div>
        )}

        {/* ✅ Orders Table */}
        {isDataReady && (
          <div className="overflow-x-auto">
            <DataGrid
                dataSource={sortedRequests}

              keyExpr="Id"
              showBorders
              rowAlternationEnabled
              wordWrapEnabled
              allowColumnResizing
              columnAutoWidth
              showColumnLines
              showRowLines
              rtlEnabled
              className="min-w-full text-sm sm:text-base"
              columnHidingEnabled
              columnChooser={{ enabled: true }}
              rowClassName={(row) =>
                deliveredIds.includes(row.data.Id) ? "bg-green-50 row-delivered" : ""
              }
            >
              <SearchPanel visible highlightCaseSensitive={false} width={250} />
              <ColumnChooser enabled />
              <Paging defaultPageSize={10} />
              <Pager
                showPageSizeSelector
                allowedPageSizes={[10, 20, 50]}
                showInfo
              />
              <Export enabled allowExportSelectedData />
              <Column dataField="Index" caption="ترتیب تحویل" width={50} />
              <Column
                dataField="CustomerName"
                caption="نام مشتری"
                width={120}
              />
              <Column
                dataField="CustomerPhone"
                caption="شماره تماس"
                width={120}
                cellRender={({ data }) => (
                  <a
                    href={`tel:${data.CustomerPhone}`}
                    className="text-blue-600 hover:text-blue-800 underline text-xs sm:text-sm transition"
                    title="تماس مستقیم"
                  >
                    {data.CustomerPhone}
                  </a>
                )}
              />

              <Column
                caption="وضعیت سفارش"
                cellRender={({ data }) => getStatusBadge(data.Status)}
                width={100}
              />
              <Column
                dataField="DeliveryTimeDisplay"
                caption="زمان تحویل"
                width={150}
              />
              <Column
                dataField="ItemsCount"
                caption="تعداد آیتم‌ها"
                width={50}
              />
              <Column
                dataField="Address"
                caption="آدرس"
                width={200}
                cellRender={({ data }) => (
                  <div className="text-xs text-gray-700 whitespace-pre-line">
                    {data.Address}
                  </div>
                )}
              />

              <Column
                caption="مسیریابی"
                width={100}
                cellRender={({ data }) => (
                  <div className="flex justify-center items-center h-full">
                    {data.Location ? (
                      <NavigationButton
                        destination={{
                          lat: data.Location.Latitude,
                          lng: data.Location.Longitude,
                        }}
                        className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-md bg-white border border-blue-300 text-blue-700 hover:bg-blue-50 hover:text-blue-800 transition-all duration-200 text-xs font-medium shadow-sm"
                        title="مسیریابی به آدرس"
                        icon={<FaMapMarkedAlt className="w-4 h-4" />}
                      >
                        <span className="hidden sm:inline">مسیر </span>
                      </NavigationButton>
                    ) : (
                      <span className="text-gray-400 text-xs">نامشخص</span>
                    )}
                  </div>
                )}
              />

              <Column
                caption="جزئیات"
                width={120}
                cellRender={({ data }) => (
                  <div className="flex justify-center items-center h-full">
                    <button
                      onClick={() => handleViewDetails(data.Id)}
                      title="مشاهده جزئیات سفارش"
                      className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-md bg-white border border-blue-300 text-blue-700 hover:bg-blue-50 hover:text-blue-800 transition-all duration-200 text-xs font-medium shadow-sm"
                    >
                      <FiEye className="w-4 h-4" />
                      <span className="hidden sm:inline">جزئیات</span>
                    </button>
                  </div>
                )}
              />

              <Column
                caption="تحویل"
                width={120}
                cellRender={({ data }) => (
                  <div className="flex justify-center items-center h-full">
                    <button
                      onClick={() => {
                        setSelectedOrderId(data.Id);
                        setShowDeliveryModal(true);
                      }}
                      title="ثبت تحویل سفارش"
                      className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-md bg-green-50 border border-green-300 text-green-700 hover:bg-green-100 hover:text-green-800 transition-all duration-200 text-xs font-medium shadow-sm"
                    >
                      <MdDeliveryDining className="w-4 h-4" />
                      <span className="hidden sm:inline">تحویل</span>
                    </button>
                  </div>
                )}
              />

              <Paging defaultPageSize={5} />
              <Pager
                showPageSizeSelector
                allowedPageSizes={[5, 10, 20]}
                showInfo
              />
            </DataGrid>
          </div>
        )}

        {/* 🧭 Optimize Status */}
        {optimizeStatus === "pending" && (
          <p className="text-blue-600 text-sm sm:text-base text-center mt-6 animate-pulse">
            ⏳ در حال بهینه‌سازی مسیر...
          </p>
        )}
        {optimizeStatus === "succeeded" && (
          <p className="text-green-600 text-sm sm:text-base text-center mt-6">
            ✅ مسیر سفارش‌ها با موفقیت بهینه‌سازی شد.
          </p>
        )}
        {optimizeStatus === "failed" && (
          <p className="text-red-500 text-sm sm:text-base text-center mt-6">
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
    </div>
  );
};

export default TodayRequests;
