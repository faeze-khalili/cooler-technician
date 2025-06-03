import React, { useEffect, useState, useCallback } from "react";
import DataGrid, {
  Column,
  SearchPanel,
  Paging,
  Pager,
  ColumnChooser,
  Selection,
  HeaderFilter,
  LoadPanel,
} from "devextreme-react/data-grid";
import Button from "devextreme-react/button";
import { useDispatch, useSelector } from "react-redux";
import { fetchFutureOrders } from "../../redux/courier/courierThunks";
import "devextreme/dist/css/dx.light.css";
import OrderDetailsModal from "./OrderDetailsModal";
import { BiTimeFive } from "react-icons/bi";

const FutureOrders = () => {
  const dispatch = useDispatch();
  const { Future, totalCount, loadingStates } = useSelector(
    (state) => state.courier
  );

  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const loadData = useCallback(() => {
    dispatch(fetchFutureOrders({ page: pageIndex + 1, pageSize }));
  }, [dispatch, pageIndex, pageSize]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleViewDetails = (orderId) => {
    setSelectedOrderId(orderId);
    setIsModalVisible(true);
  };

  return (
    <div className="max-w-7xl min-w-fit mx-auto bg-white shadow-md rounded-lg p-6 space-y-6">
      <h1 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
        <BiTimeFive className="text-secondary" />
        لیست سفارشات آینده
      </h1>

      <DataGrid
        dataSource={Future}
        keyExpr="Id"
        showBorders
        rowAlternationEnabled
        rtlEnabled
        columnAutoWidth
        remoteOperations={{ paging: true }}
        wordWrapEnabled
        hoverStateEnabled
        allowColumnResizing
        focusedRowEnabled
        className="min-w-full text-sm sm:text-base"
        columnHidingEnabled
        paging={{ enabled: true, pageIndex, pageSize }}
        customPaging={true}
        onOptionChanged={(e) => {
          if (e.fullName === "paging.pageIndex") setPageIndex(e.value);
          if (e.fullName === "paging.pageSize") {
            setPageSize(e.value);
            setPageIndex(0);
          }
        }}
        height="auto"
        noDataText="❗ سفارشی پیدا نشد"
      >
        <LoadPanel enabled={loadingStates.FutureOrders === "pending"} />
        <SearchPanel visible highlightCaseSensitive />
        <HeaderFilter visible />
        <ColumnChooser enabled mode="select" />
        <Selection mode="single" />
        <Paging enabled />
        <Pager
          showPageSizeSelector
          allowedPageSizes={[5, 10, 20, 50]}
          showInfo
          showNavigationButtons
        />

        <Column
          dataField="Id"
          caption="کد سفارش"
          width={100}
          alignment="center"
        />
        <Column dataField="CustomerName" caption="نام مشتری" />
        <Column dataField="Address" caption="آدرس" />
        <Column dataField="CustomerPhone" caption="شماره تماس مشتری" />
        <Column
          dataField="DeliveryTimeDisplay"
          caption="زمان تحویل"
          alignment="center"
        />
        <Column
          dataField="Status.Title"
          caption="وضعیت"
          cellRender={({ data }) => (
            <span
              className={`text-xs px-2 py-1 rounded-full font-medium ${
                data.Status?.Title === "تحویل پیک"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {data.Status?.Title}
            </span>
          )}
          alignment="center"
        />
        <Column
          caption="عملیات"
          width={120}
          cellRender={({ data }) => (
            <Button
              text="مشاهده جزئیات"
              type="default"
              stylingMode="contained"
              onClick={() => handleViewDetails(data.Id)}
            />
          )}
        />
      </DataGrid>

      {/* Modal for order details */}
      {isModalVisible && (
        <OrderDetailsModal
          orderId={selectedOrderId}
          onClose={() => setIsModalVisible(false)}
        />
      )}
    </div>
  );
};

export default FutureOrders;
