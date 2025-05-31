// src/components/FutureOrders.jsx
import React, { useEffect } from "react";
import DataGrid, {
  Column,
  Paging,
  Pager,
  HeaderFilter,
  Scrolling,
} from "devextreme-react/data-grid";
import { useDispatch, useSelector } from "react-redux";
import { fetchFutureOrders } from "../../redux/courier/courierThunks";

const FutureOrders = () => {
  const dispatch = useDispatch();
  const futureOrders = useSelector((state) => state.courier.future);

  useEffect(() => {
    dispatch(fetchFutureOrders());
  }, [dispatch]);

  return (
    <div className="bg-white p-4 rounded shadow-lg">
      <h2 className="text-xl font-bold mb-4">🔮 سفارشات آینده</h2>

      <DataGrid
        dataSource={futureOrders}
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
        <Column dataField="deliveryTime" caption="زمان تحویل" dataType="datetime" />
      </DataGrid>
    </div>
  );
};

export default FutureOrders;
