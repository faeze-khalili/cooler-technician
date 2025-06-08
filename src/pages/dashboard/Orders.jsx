import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPastRequests,
  fetchRequestById,
  fetchTodayRequests,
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

  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const { past: TodayOrders, current: orderDetails, loading } = useSelector(
    (state) => state.technicianRequests
  );

  useEffect(() => {
    dispatch(fetchPastRequests());
  }, [dispatch]);

  const handleDetailsClick = (e) => {
    const id = e.row.data.Id;
    setSelectedOrderId(id);
    setShowDetailsModal(true);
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
    setShowDetailsModal(false);
  };

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 text-right border-b pb-2">
        📋 لیست سفارشات گذشته
      </h1>

      <div className="bg-white rounded-xl shadow-md overflow-x-auto">
        {loading ? (
          <p className="text-center py-10 text-blue-500">در حال بارگذاری...</p>
        ) : TodayOrders?.data?.length ? (
          <DataGrid
            dataSource={TodayOrders.data}
            keyExpr="Id"
            showBorders={true}
            columnAutoWidth={true}
            rowAlternationEnabled={true}
            allowColumnResizing={true}
            columnResizingMode="widget"
            columnHidingEnabled={true}
            className="text-right"
            height="auto"
            rtlEnabled={true}

            onRowClick={(e) => {
              setSelectedOrderId(e.data.Id);
            }}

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
            <Column dataField="Address" caption="آدرس" width={200} />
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
              width={240}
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
        ) : (
          <p className="text-center py-8 text-gray-600">
            سفارشی برای نمایش وجود ندارد.
          </p>
        )}
      </div>

      {/* Modals */}
      {showDetailsModal && selectedOrderId && orderDetails?.data && (
        <OrderDetailsModal
          data={orderDetails.data}
          onClose={handleCloseModals}
        />
      )}

      {showConfirmModal && selectedOrderId && (
        <TechnicianConfirmModal
          requestId={selectedOrderId}
          onClose={handleCloseModals}
          onSuccess={() => {
            handleCloseModals();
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

export default Orders;
