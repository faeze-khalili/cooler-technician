import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaEye, FaCheckCircle, FaUpload } from "react-icons/fa";
import {
  fetchPastRequests,
  fetchRequestById,
  fetchTodayRequests,
} from "../../redux/slices/technicianRequestSlice";

import TechnicianConfirmModal from "./TechnicianConfirmModal";
import UploadImagesModal from "./UploadImagesModal";
import OrderDetailsModal from "./OrderDetailsModal";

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

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-800",
  Assigned: "bg-blue-100 text-blue-800",
  InProgress: "bg-indigo-100 text-indigo-800",
  Completed: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

const PastOrders = () => {
  const dispatch = useDispatch();
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const { past, current, loading, error } = useSelector(
    (state) => state.technicianRequests
  );

  useEffect(() => {
    dispatch(fetchPastRequests());
  }, [dispatch]);

  const openModal = (order) => {
    const orderId = order.Id;
    setSelectedOrderId(orderId);
    dispatch(fetchRequestById(orderId));
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedOrderId(null);
    setIsModalOpen(false);
  };

  const handleCloseModals = () => {
    setSelectedOrderId(null);
    setShowConfirmModal(false);
    setShowUploadModal(false);
  };

  const handleCompleteClick = (id) => {
    setSelectedOrderId(id);
    setShowConfirmModal(true);
  };

  const handleUploadClick = (id) => {
    setSelectedOrderId(id);
    setShowUploadModal(true);
  };

  const selectedOrder = past?.data?.find((o) => o.Id === selectedOrderId);

  return (
    <div className="p-2 bg-blue-50 min-h-screen overflow-x-hidden">
      <h1 className="text-2xl font-bold mb-6 text-gray-700">
        لیست سفارشات گذشته
      </h1>

      {loading && (
        <div className="text-center text-blue-500 py-4">در حال بارگذاری...</div>
      )}

      {error && (
        <div className="text-center text-red-600 bg-red-100 py-3 rounded mb-4">
          خطا در دریافت اطلاعات: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
          <div className="overflow-x-auto p-2">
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

              <Column dataField="Id" caption="شناسه" width={90} />
              <Column dataField="Customer.FullName" caption="نام مشتری" />
              <Column dataField="Customer.PhoneNumber" caption="شماره موبایل" />
              <Column
                dataField="ItemsCount"
                caption="تعداد آیتم‌ها"
                width={90}
              />
              <Column
                dataField="Status.Title"
                caption="وضعیت"
                cellRender={(c) => {
                  const title = c.value;
                  const colorClass =
                    statusColors[title] || "bg-gray-100 text-gray-800";
                  return (
                    <span
                      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${colorClass}`}
                    >
                      {title || "نامشخص"}
                    </span>
                  );
                }}
              />
              <Column
                dataField="Address"
                caption="آدرس"
                cellRender={(c) => (
                  <span className="whitespace-normal break-words">
                    {c.value}
                  </span>
                )}
                cssClass="wrap-cell"
              />
              <Column
                caption="عملیات"
                minWidth={180}
                alignment="center"
                cellRender={(c) => (
                  <div className="flex flex-wrap justify-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(c.data);
                      }}
                      className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 text-white text-xs font-medium hover:from-blue-600 hover:to-blue-800 transition shadow"
                    >
                      <FaEye />
                      مشاهده
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCompleteClick(c.data.Id);
                      }}
                      className="flex items-center gap-1 bg-green-100 text-green-800 hover:bg-green-200 px-3 py-1 rounded text-xs font-medium"
                    >
                      <FaCheckCircle className="text-sm" />
                      تکمیل
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUploadClick(c.data.Id);
                      }}
                      className="flex items-center gap-1 bg-yellow-100 text-yellow-800 hover:bg-yellow-200 px-3 py-1 rounded text-xs font-medium"
                    >
                      <FaUpload className="text-sm" />
                      آپلود
                    </button>
                  </div>
                )}
              />
            </DataGrid>
          </div>
        </div>
      )}

      {isModalOpen && selectedOrder && current.data && (
        <OrderDetailsModal
          data={current.data}
          order={selectedOrder}
          isOpen={isModalOpen}
          onRequestClose={closeModal}
        />
      )}

      {showConfirmModal && selectedOrderId && (
        <TechnicianConfirmModal
          requestId={selectedOrderId}
          onClose={handleCloseModals}
          onSuccess={() => {
            setShowConfirmModal(false); 
            setShowUploadModal(true); 
            dispatch(fetchTodayRequests());
          }}
        />
      )}

      {showUploadModal && selectedOrderId && (
        <UploadImagesModal
          installationId={selectedOrderId}
          onClose={handleCloseModals}
          onSuccess={() => {
            handleCloseModals();
            dispatch(fetchTodayRequests());
          }}
        />
      )}
    </div>
  );
};

export default PastOrders;
