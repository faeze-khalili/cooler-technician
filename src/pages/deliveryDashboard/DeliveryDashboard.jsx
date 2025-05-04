import React, { useEffect, useState, useMemo, useRef } from "react";
import DataGrid, {
  Column,
  Paging,
  SearchPanel,
  Toolbar,
  Item,
} from "devextreme-react/data-grid";
import { Button } from "devextreme-react/button";
import { SelectBox } from "devextreme-react/select-box";
import ProgressBar from "devextreme-react/progress-bar";
import { TextBox } from "devextreme-react/text-box";
import { toast } from "react-toastify";
import HeaderDelivery from "../../components/navbar/HeaderDelivery";
import "devextreme/dist/css/dx.material.blue.light.compact.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchCourierProfile } from "../../redux/delivery/deliverySlice"; // مسیر درست رو تنظیم کن
import ProfileDelivery from "./ProfileDelivery";
import {
  fetchAllOrders,
  fetchOrderById,
  updateOrderStatus,
  optimizeRoute,
} from "../../redux/delivery/deliverySlice";




const statusOptions = [
  { value: "", label: "همه وضعیت‌ها" },
  { value: "queued", label: "در صف" },
  { value: "on_the_way", label: "در مسیر" },
  { value: "delivered", label: "تحویل شده" },
  { value: "pending_code", label: "تحویل بدون کد" },
  { value: "failed", label: "تحویل ناموفق" },
];

const colorMap = {
  delivered: "#D1FAD7",
  pending_code: "#FFD699",
  on_the_way: "#CCE5FF",
  failed: "#F5A9A9",
  queued: "#E8E8E8",
};

const DeliveryDashboard = () => {
  const [orders, setOrders] = useState([]);
  // const orders = useSelector((state) => state.delivery.orders);
  const selectedOrder = useSelector((state) => state.delivery.selectedOrder);
  const status = useSelector((state) => state.delivery.status);

  const [selectedOrderId, setSelectedOrderId] = useState(null);  const [filterStatus, setFilterStatus] = useState("");
  const gridRef = useRef(null); 
  const dispatch = useDispatch();

useEffect(() => {
  dispatch(fetchCourierProfile());
}, [dispatch]);

useEffect(() => {
  dispatch(fetchAllOrders());
}, [dispatch]);

useEffect(() => {
  if (selectedOrderId) {
    dispatch(fetchOrderById(selectedOrderId));
  }
}, [selectedOrderId, dispatch]);

  useEffect(() => {
    const fakeOrders = Array.from({ length: 30 }, (_, i) => ({
      id: i + 1,
      customerName: `مشتری ${i + 1}`,
      phone: `0912${Math.floor(1000000 + Math.random() * 8999999)}`,
      address: `آدرس مشتری ${i + 1}`,
      distance: (Math.random() * 30).toFixed(2),
      status: "queued",
      deliveryCode: "",
    }));
    setOrders(fakeOrders);
  }, []);

  const refreshGrid = () => {
    setTimeout(() => {
      gridRef.current?.instance?.refresh();
    }, 0);
  };

  const handleStatusChange = (id, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
    toast.info("✅ وضعیت سفارش بروزرسانی شد.");
    refreshGrid(); // 🛠️ رفرش بعد از تغییر
  };

  const handleDeliveryCodeChange = (id, newCode) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, deliveryCode: newCode } : order
      )
    );
    refreshGrid(); // 🛠️ رفرش بعد از تغییر
  };

  const handleNavigate = (address) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      address
    )}`;
    window.open(url, "_blank");
  };

  const handleCompleteOrder = (id) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: "delivered" } : order
      )
    );
    toast.success("🎯 سفارش با موفقیت تحویل داده شد!");
    refreshGrid(); // 🛠️ رفرش بعد از تکمیل
  };

  const deliveredCount = orders.filter((o) => o.status === "delivered").length;

  const filteredOrders = useMemo(() => {
    if (!filterStatus) return orders;
    return orders.filter((order) => order.status === filterStatus);
  }, [orders, filterStatus]);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen p-4">
      <HeaderDelivery />
      <div className="max-w-6xl mx-auto mt-6">
        <section className="mb-6" id="profile-section"> 
        <ProfileDelivery />
        </section>
        <section className="mb-6" id="orders-section">
        <h1 className="text-2xl font-bold text-center text-blue-900 mb-6">
          مدیریت تحویل سفارشات
        </h1>

        {/* 🔵 Progress */}
        <div className="mb-6">
          <ProgressBar
            min={0}
            max={orders.length}
            value={deliveredCount}
            statusFormat={() =>
              `${deliveredCount} از ${orders.length} تحویل داده شده`
            }
            showStatus={true}
            height={30}
          />
        </div>

        {/* 🔵 فیلتر وضعیت */}
        <div className="mb-4 flex justify-center">
          <SelectBox
            dataSource={statusOptions}
            displayExpr="label"
            valueExpr="value"
            value={filterStatus}
            onValueChanged={(e) => setFilterStatus(e.value)}
            placeholder="فیلتر بر اساس وضعیت"
            width={250}
            stylingMode="outlined"
            showClearButton={true}
          />
        </div>

        {/* 🔵 جدول */}
        <DataGrid
          ref={gridRef}
          dataSource={filteredOrders}
          keyExpr="id"
          showBorders={true}
          rowAlternationEnabled={false} 
          columnAutoWidth
          className="bg-white rounded-lg shadow-md overflow-hidden"
          onRowPrepared={(e) => {
            if (e.rowType === "data") {
              const background = colorMap[e.data.status] || "#ffffff";

              e.rowElement.style.background = background;

              // اگر بخوای رنگ زوج فرد هم حفظ بشه:
              if (!colorMap[e.data.status]) {
                const isEven = e.rowIndex % 2 === 0;
                e.rowElement.style.background = isEven ? "#f8f8f8" : "#ffffff";
              }

              e.rowElement.style.transition = "background-color 0.4s ease";
            }
          }}
        >
          <Toolbar>
            <Item location="before" text="سفارشات امروز" />
          </Toolbar>
          <SearchPanel visible={true} width={300} placeholder="جستجو..." />
          <Paging defaultPageSize={8} />

          <Column
            dataField="customerName"
            caption="نام مشتری"
            alignment="center"
          />

          <Column
            dataField="phone"
            caption="موبایل"
            alignment="center"
            cellRender={({ data }) => (
              <a
                href={`tel:${data.phone}`}
                className="text-blue-700 font-semibold hover:underline hover:text-blue-900 transition"
              >
                {data.phone}
              </a>
            )}
          />

          <Column dataField="address" caption="آدرس" alignment="center" />
          <Column
            dataField="distance"
            caption="فاصله (km)"
            alignment="center"
          />

          <Column
            caption="کد تحویل"
            alignment="center"
            cellRender={({ data }) => (
              <TextBox
                defaultValue={data.deliveryCode}
                stylingMode="outlined"
                valueChangeEvent="input"
                onValueChanged={(e) =>
                  handleDeliveryCodeChange(data.id, e.value)
                }
                placeholder="مثلاً: 123456"
                disabled={data.status === "delivered"}
              />
            )}
          />

          <Column
            caption="وضعیت"
            alignment="center"
            cellRender={({ data }) => (
              <SelectBox
                items={statusOptions.filter((opt) => opt.value)}
                value={data.status}
                displayExpr="label"
                valueExpr="value"
                stylingMode="filled"
                dropDownOptions={{ width: 150 }}
                onValueChanged={(e) => handleStatusChange(data.id, e.value)}
                disabled={data.status === "delivered"}
              />
            )}
          />

          <Column
            caption="عملیات"
            alignment="center"
            cellRender={({ data }) => (
              <div className="flex flex-col gap-2 items-center">
                <Button
                  text="مسیر یابی"
                  icon="map"
                  type="normal"
                  stylingMode="outlined"
                  width={120}
                  onClick={() => handleNavigate(data.address)}
                />
                <Button
                  text="تکمیل سفارش"
                  icon="check"
                  type="success"
                  stylingMode="contained"
                  width={120}
                  disabled={data.status === "delivered"}
                  onClick={() => handleCompleteOrder(data.id)}
                />
              </div>
            )}
          />
        </DataGrid>
      </section>
      </div>
    </div>
  );
};

export default DeliveryDashboard;
