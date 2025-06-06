import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPastRequests,
  fetchRequestById,
} from "../../redux/slices/technicianRequestSlice";

import DataGrid, {
  Column,
  Paging,
  Pager,
  SearchPanel,
  FilterRow,
  HeaderFilter,
  GroupPanel,
  ColumnChooser,
  Export,
  Toolbar,
  Item as ToolbarItem,
} from "devextreme-react/data-grid";

import TechnicianConfirmModal from "./TechnicianConfirmModal";
import UploadImagesModal from "./UploadImagesModal";
import OrderDetailsModal from "./OrderDetailsModal";

const Orders = () => {
  const dispatch = useDispatch();

  // 🧠 States
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // 📦 Redux data
  const pastOrders = useSelector((state) => state.technicianRequests.past);
  const orderDetails = useSelector((state) => state.technicianRequests.current);

  // 📥 Load data
  useEffect(() => {
    dispatch(fetchPastRequests());
  }, [dispatch]);

  // 👇 Handlers
  const handleDetailsClick = (e) => {
    const id = e.row.data.Id;
    setSelectedOrderId(id);
    dispatch(fetchRequestById(id));
  };

  const handleCompleteClick = (e) => {
    setSelectedOrderId(e.row.data.Id);
    setShowConfirmModal(true);
  };

  const handleUploadClick = (e) => {
    setSelectedOrderId(e.row.data.Id);
    setShowUploadModal(true);
  };

  const handleCloseModals = () => {
    setSelectedOrderId(null);
    setShowConfirmModal(false);
    setShowUploadModal(false);
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-gray-700 text-right">
        📋 لیست سفارشات گذشته
      </h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <DataGrid
          dataSource={pastOrders.data}
          keyExpr="Id"
          showBorders={true}
          columnAutoWidth={true}
          rowAlternationEnabled={true}
          allowColumnResizing={true}
          columnResizingMode="widget"
          columnHidingEnabled={true}
          className="text-right"
          height="auto"
        >
          <SearchPanel visible={true} highlightCaseSensitive={true} />
          <FilterRow visible={true} applyFilter="auto" />
          <HeaderFilter visible={true} />
          <GroupPanel visible={true} />
          <ColumnChooser enabled={true} />
          <Export enabled={true} allowExportSelectedData={true} />

          <Paging defaultPageSize={10} />
          <Pager
            showPageSizeSelector={true}
            allowedPageSizes={[10, 20, 50]}
            showInfo={true}
          />

          <Toolbar>
            <ToolbarItem name="searchPanel" />
            <ToolbarItem name="exportButton" />
            <ToolbarItem name="columnChooserButton" />
          </Toolbar>

          <Column dataField="Id" caption="شناسه" width={80} />
          <Column dataField="Customer.FullName" caption="مشتری" />
          <Column dataField="Customer.PhoneNumber" caption="موبایل" />
          <Column dataField="CityName" caption="شهر" />
          <Column dataField="Address" caption="آدرس" />
          <Column
            dataField="TotalPrice"
            caption="مبلغ کل"
            dataType="number"
            format={{ type: "fixedPoint", precision: 0 }}
          />
          <Column dataField="ItemsCount" caption="تعداد آیتم‌ها" />
          <Column dataField="Status.Title" caption="وضعیت" />

          <Column
            type="buttons"
            caption="عملیات"
            width={200}
            buttons={[
              {
                hint: "جزئیات",
                icon: "info",
                onClick: handleDetailsClick,
              },
              {
                hint: "تکمیل سفارش",
                icon: "check",
                onClick: handleCompleteClick,
              },
              {
                hint: "آپلود تصاویر",
                icon: "upload",
                onClick: handleUploadClick,
              },
            ]}
          />
        </DataGrid>
      </div>

      {/* 👇 Modal های مربوطه */}
      {selectedOrderId && orderDetails.data && (
        <OrderDetailsModal
          data={orderDetails.data}
          onClose={handleCloseModals}
        />
      )}

      {showConfirmModal && (
        <TechnicianConfirmModal
          requestId={selectedOrderId}
          onClose={handleCloseModals}
          onSuccess={() => {
            handleCloseModals();
            dispatch(fetchPastRequests());
          }}
        />
      )}

      {showUploadModal && (
        <UploadImagesModal
          installationId={selectedOrderId}
          onClose={handleCloseModals}
          onSuccess={() => {
            handleCloseModals();
            dispatch(fetchPastRequests());
          }}
        />
      )}
    </div>
  );
};

export default Orders;
