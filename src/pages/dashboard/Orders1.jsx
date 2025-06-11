import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import DataGrid, {
  Column,
  Paging,
  Pager,
  SearchPanel,
  HeaderFilter,
  ColumnChooser,
  Export,
  Toolbar,
  Item as ToolbarItem,
} from "devextreme-react/data-grid";
import { FaEye } from "react-icons/fa";

import {
  fetchPastRequests,
  fetchRequestById,
} from "../../redux/slices/technicianRequestSlice";

import OrderDetailsModal from "./OrderDetailsModal";

const statusMapping = {
  Pending: { label: "در انتظار تخصیص", icon: "🕒" },
  Assigned: { label: "تخصیص داده شده", icon: "📋" },
  InProgress: { label: "در حال انجام", icon: "🚧" },
  Completed: { label: "تکمیل شده", icon: "✅" },
  Cancelled: { label: "لغو شده", icon: "❌" },
};

const Orders1 = () => {
  const dispatch = useDispatch();
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { past, current, loading, error } = useSelector(
    (state) => state.technicianRequests
  );

  useEffect(() => {
    dispatch(fetchPastRequests());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error("خطا در دریافت اطلاعات سفارش‌ها");
    }
  }, [error]);

  const openModal = async (order) => {
    const orderId = order.Id;
    setSelectedOrderId(orderId);
    await dispatch(fetchRequestById(orderId));
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedOrderId(null);
    setIsModalOpen(false);
  };

  const selectedOrder = past.data?.find((o) => o.Id === selectedOrderId);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-screen-xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-2 mb-4">
        لیست سفارشات
      </h2>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden border">
        <div className="overflow-x-auto">
          <DataGrid
            dataSource={past.data}
            keyExpr="Id"
            showBorders
            rtlEnabled
            columnAutoWidth
            allowColumnResizing
            rowAlternationEnabled
            hoverStateEnabled
            noDataText="سفارشی یافت نشد"
            loading={loading}
            columnHidingEnabled
            onRowClick={(e) => openModal(e.data)}
          >
            <Toolbar>
              <ToolbarItem name="searchPanel" />
              <ToolbarItem name="exportButton" />
              <ToolbarItem name="columnChooser" />
            </Toolbar>
            <SearchPanel visible highlightCaseSensitive={false} width={250} />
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
            <Column
              dataField="Address"
              caption="آدرس"
              cellRender={(c) => (
                <span className="whitespace-normal break-words">{c.value}</span>
              )}
              cssClass="wrap-cell"
            />
            <Column dataField="CustomerPhone" caption="شماره تماس" />
            <Column
              dataField="Status.Title"
              caption="وضعیت"
              cellRender={(c) => {
                const info = statusMapping[c.data.Status?.Title] ?? {
                  label: "نامشخص",
                  icon: "❓",
                };
                return (
                  <div className="flex items-center gap-2">
                    <span>{info.icon}</span>
                    <span>{info.label}</span>
                  </div>
                );
              }}
            />
            <Column
              caption="عملیات"
              minWidth={150}
              alignment="center"
              cellRender={(c) => (
                <div className="flex justify-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(c.data);
                    }}
                    className="flex items-center bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    <FaEye className="mr-1" /> مشاهده
                  </button>
                </div>
              )}
            />
          </DataGrid>
        </div>
      </div>

      {isModalOpen && selectedOrder && current.data && (
        <OrderDetailsModal
          order={selectedOrder}
          data={current.data}
          isOpen={isModalOpen}
          onRequestClose={closeModal}
        />
      )}
    </div>
  );
};

export default Orders1;
