// src/components/PastOrders.jsx
import React, { useEffect } from "react";
import DataGrid, {
  Column,
  Paging,
  Pager,
  HeaderFilter,
  Scrolling,
} from "devextreme-react/data-grid";
import { useDispatch, useSelector } from "react-redux";
import { fetchPastOrders } from "../../redux/courier/courierThunks";

const PastOrders = () => {
  const dispatch = useDispatch();
  const pastOrders = useSelector((state) => state.courier.past);

  useEffect(() => {
    dispatch(fetchPastOrders());
  }, [dispatch]);

  return (
    <div className="bg-white p-4 rounded shadow-lg">
      <h2 className="text-xl font-bold mb-4">📜 سفارشات قبلی</h2>

      <DataGrid
        dataSource={pastOrders}
        showBorders={true}
        columnAutoWidth={true}
        rowAlternationEnabled={true}
        rtlEnabled={true}
      >
        <Scrolling mode="standard" />
        <Paging defaultPageSize={10} />
        <Pager
          showPageSizeSelector={false}
          showInfo={true}
          infoText="صفحه {0} از {1}"
        />
        <HeaderFilter visible={true} />

        <Column dataField="customerName" caption="نام مشتری" />
        <Column dataField="address" caption="آدرس" />
        <Column dataField="status" caption="وضعیت" />
        <Column dataField="createdAt" caption="تاریخ ثبت" dataType="date" />
      </DataGrid>
    </div>
  );
};

export default PastOrders;
