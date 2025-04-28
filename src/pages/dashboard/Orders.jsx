import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders, fetchOrderDetail } from "../../redux/slices/ordersSlice";
import OrderDetailsModal from "./OrderDetailsModal";
import UpdateOrderStatusModal from "./UpdateOrderStatusModal";
import { FaEye, FaEdit, FaMapMarkedAlt } from "react-icons/fa";
import DataGrid, {
  Column,
  SearchPanel,
  Paging,
  Pager,
  FilterRow,
  HeaderFilter,
  Summary,
  TotalItem,
  Export,
  ColumnChooser,
} from "devextreme-react/data-grid";
import { toast } from "react-toastify";
import Tooltip from "devextreme-react/tooltip";

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading, selectedOrder } = useSelector(
    (state) => state.orders
  );

  const [isOpen, setIsOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [orderToUpdate, setOrderToUpdate] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      dispatch(fetchOrders(token));
    }
  }, [dispatch]);

  const openModal = (order) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      dispatch(fetchOrderDetail({ token, orderId: order.Id }));
    }
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  const openStatusModal = (order) => {
    setOrderToUpdate(order);
    setStatusModalOpen(true);
  };

  const closeStatusModal = () => {
    setStatusModalOpen(false);
    setOrderToUpdate(null);
  };
  const statusMapping = {
    Pending: { label: "در انتظار تخصیص", icon: "🕒" },
    Assigned: { label: "تخصیص داده شده", icon: "📋" },
    InProgress: { label: "در حال انجام", icon: "🚧" },
    Completed: { label: "تکمیل شده", icon: "✅" },
    Cancelled: { label: "لغو شده", icon: "❌" },
  };

  const navigateToOrder = (destinationLat, destinationLng) => {
    if (!navigator.geolocation) {
      toast.error("مرورگر شما از موقعیت مکانی پشتیبانی نمی‌کند.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const originLat = position.coords.latitude;
        const originLng = position.coords.longitude;
        const url = `https://www.google.com/maps/dir/?api=1&origin=${originLat},${originLng}&destination=${destinationLat},${destinationLng}&travelmode=driving`;
        window.open(url, "_blank");
      },
      (error) => {
        console.error(error);
        toast.error(
          "عدم دریافت موقعیت مکانی. لطفا دسترسی به لوکیشن را بررسی کنید."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">
          لیست سفارشات
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          برای مشاهده جزئیات یا تغییر وضعیت، روی هر سفارش کلیک کنید.
        </p>
      </div>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden border">
        <div className="overflow-x-auto">
          <DataGrid
            dataSource={orders}
            keyExpr="Id"
            showBorders
            rtlEnabled
            columnAutoWidth={true}
            allowColumnResizing={true}
            rowAlternationEnabled
            hoverStateEnabled
            noDataText="سفارشی یافت نشد"
            isLoading={loading}
            className="rounded-lg"
            columnHidingEnabled
            onRowClick={(e) => openModal(e.data)}
          >
            <SearchPanel visible highlightCaseSensitive={false} width={250} />
            {/* <FilterRow visible /> */}
            <HeaderFilter visible />
            <ColumnChooser enabled />
            <Paging defaultPageSize={10} />
            <Pager
              showPageSizeSelector
              allowedPageSizes={[10, 20, 50]}
              showInfo
            />
            <Export enabled allowExportSelectedData />
            <Column dataField="CustomerName" caption="نام مشتری" />
            <Column dataField="Address" caption="آدرس" cssClass="wrap-cell" />
            <Column dataField="CustomerPhone" caption="شماره تماس" />
            <Column
              dataField="Status.Title"
              caption="وضعیت"
              cellRender={(cellData) => {
                const statusInfo = statusMapping[
                  cellData.data.Status?.Title
                ] || { label: "نامشخص", icon: "❓" };
                return (
                  <div className="flex items-center gap-2">
                    <span>{statusInfo.icon}</span>
                    <span>{statusInfo.label}</span>
                  </div>
                );
              }}
            />{" "}
            <Column
              caption="عملیات"
              minWidth={300}
              alignment="center"
              cellRender={(cellData) => (
                <div className="flex flex-row sm:flex-row justify-center items-center gap-2">
                  {/* دکمه مشاهده */}
                  <div className="relative group">
                    <button
                      type="button"
                      id={`view-btn-${cellData.data.Id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(cellData.data);
                      }}
                      className="flex items-center justify-start w-10 h-10 rounded-full bg-primary-blue text-white text-xs px-2 py-2 hover:bg-blue-900 active:bg-blue-950 transition-all duration-300 hover:w-32 overflow-hidden"
                    >
                      <FaEye className="h-6 w-6 ml-2 flex-shrink-0" />
                      <span className="hidden sm:inline ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
                        مشاهده
                      </span>
                    </button>
                    <Tooltip
                      target={`#view-btn-${cellData.data.Id}`}
                      showEvent="mouseenter"
                      hideEvent="mouseleave"
                      contentRender={() => <span>مشاهده سفارش</span>}
                    />
                  </div>

                  {/* دکمه تغییر وضعیت */}
                  <div className="relative group">
                    <button
                      type="button"
                      id={`edit-btn-${cellData.data.Id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        openStatusModal(cellData.data);
                      }}
                      className="flex items-center justify-start w-10 h-10 rounded-full bg-secondary text-white text-xs px-2 py-2  hover:bg-secondary active:bg-secondary transition-all duration-300 hover:w-36 overflow-hidden"
                    >
                      <FaEdit className="h-6 w-6 ml-2  flex-shrink-0" />
                      <span className="hidden sm:inline ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
                        تغییر وضعیت
                      </span>
                    </button>
                    <Tooltip
                      target={`#edit-btn-${cellData.data.Id}`}
                      showEvent="mouseenter"
                      hideEvent="mouseleave"
                      contentRender={() => <span>تغییر وضعیت</span>}
                    />
                  </div>

                  {/* دکمه مسیریابی */}
                  <div className="relative group">
                    <button
                      type="button"
                      id={`navigate-btn-${cellData.data.Id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        const { Latitude, Longitude } =
                          cellData.data.LocationCoordinates || {};
                        if (Latitude && Longitude) {
                          navigateToOrder(Latitude, Longitude);
                        } else {
                          toast.error("مختصات مقصد موجود نیست.");
                        }
                      }}
                      className="flex items-center justify-start w-10 h-10 rounded-full bg-primary-blue text-white text-xs px-2 py-2 hover:bg-blue-900 active:bg-blue-950 transition-all duration-300 hover:w-36 overflow-hidden"
                    >
                      <FaMapMarkedAlt className="h-6 w-6 ml-2  flex-shrink-0" />
                      <span className="hidden sm:inline ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
                        مسیریابی
                      </span>
                    </button>
                    <Tooltip
                      target={`#navigate-btn-${cellData.data.Id}`}
                      showEvent="mouseenter"
                      hideEvent="mouseleave"
                      contentRender={() => <span>مسیریابی به مشتری</span>}
                    />
                  </div>
                </div>
              )}
            />
          </DataGrid>
        </div>
      </div>

      {/* مودال مشاهده جزئیات */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          isOpen={isOpen}
          onRequestClose={closeModal}
        />
      )}

      {/* مودال تغییر وضعیت */}
      {orderToUpdate && (
        <UpdateOrderStatusModal
          order={orderToUpdate}
          isOpen={statusModalOpen}
          onRequestClose={closeStatusModal}
        />
      )}
    </div>
  );
};

export default Orders;
