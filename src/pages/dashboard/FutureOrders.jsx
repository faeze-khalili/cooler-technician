import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchFutureRequests,
  fetchRequestById,
} from '../../redux/slices/technicianRequestSlice';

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
} from 'devextreme-react/data-grid';

import OrderDetailsModal from './OrderDetailsModal';

const FutureOrders = () => {
  const dispatch = useDispatch();
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const futureOrders = useSelector((state) => state.technicianRequests.future);
  const orderDetails = useSelector((state) => state.technicianRequests.current);

  useEffect(() => {
    dispatch(fetchFutureRequests());
  }, [dispatch]);

  const handleDetailsClick = (e) => {
    const orderId = e.row.data.Id;
    setSelectedOrderId(orderId);
    dispatch(fetchRequestById(orderId));
  };

  const closeModal = () => {
    setSelectedOrderId(null);
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-gray-700">لیست سفارشات امروز</h1>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <DataGrid
          dataSource={futureOrders.data}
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

          <Column dataField="Id" caption="شناسه" width={90} />
          <Column dataField="Customer.FullName" caption="مشتری" />
          <Column dataField="Customer.PhoneNumber" caption="موبایل" />
          <Column dataField="CityName" caption="شهر" />
          <Column dataField="DeliveryTimeDisplay" caption="زمان تحویل" />
          <Column
            dataField="TotalPrice"
            caption="مبلغ کل"
            dataType="number"
            format={{ type: 'fixedPoint', precision: 0 }}
          />
          <Column dataField="ItemsCount" caption="تعداد آیتم‌ها" />
          <Column dataField="Status.Title" caption="وضعیت" />
          <Column
            type="buttons"
            caption="عملیات"
            width={120}
            buttons={[
              {
                hint: 'نمایش جزئیات',
                icon: 'info',
                onClick: handleDetailsClick,
              },
            ]}
          />
        </DataGrid>
      </div>

      {selectedOrderId && orderDetails.data && (
        <OrderDetailsModal
          data={orderDetails.data}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default FutureOrders;

