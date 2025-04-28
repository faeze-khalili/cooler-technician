import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBestMatches, acceptJob } from "../../redux/slices/ordersSlice";
import { DataGrid, Column } from "devextreme-react/data-grid";
import { Button } from "devextreme-react/button";
import { toast } from "react-toastify";

const BestOrder = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.orders);
  const [coords, setCoords] = useState(null);
  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    const fetchLocation = () => {
      if (!navigator.geolocation) {
        toast.error("مرورگر شما از موقعیت مکانی پشتیبانی نمی‌کند");
        fallbackToIP();
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log("✅ مختصات دریافت شد:", latitude, longitude);
          setCoords({ latitude, longitude });
        },
        (error) => {
          console.error("⛔ خطا در گرفتن موقعیت مکانی:", error);
          toast.warn("عدم دسترسی به GPS. استفاده از موقعیت بر اساس IP.");
          fallbackToIP();
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    };

    const fallbackToIP = async () => {
      try {
        const response = await fetch("https://ip-api.com/json/");
        const data = await response.json();
        if (data.status === "success") {
          const { lat, lon } = data;
          console.log("🌐 موقعیت بر اساس IP:", lat, lon);
          setCoords({ latitude: lat, longitude: lon });
        } else {
          toast.error("خطا در دریافت موقعیت بر اساس IP");
        }
      } catch (err) {
        console.error("⛔ خطا در دریافت موقعیت بر اساس IP:", err);
        toast.error("خطا در دریافت موقعیت بر اساس IP");
      }
    };

    fetchLocation();
  }, []);

  useEffect(() => {
    if (coords) {
      const { latitude, longitude } = coords;

      const isInTehran =
        latitude >= 35.4 &&
        latitude <= 35.9 &&
        longitude >= 51 &&
        longitude <= 51.6;

      if (!isInTehran) {
        toast.error(
          "لطفاً فیلترشکن خود را خاموش کنید. موقعیت مکانی شما خارج از محدوده تهران است."
        );
        return;
      }

      if (token) {
        console.log("🚀 dispatching fetchBestMatches...");
        dispatch(fetchBestMatches({ token, latitude, longitude }));
      }
    }
  }, [coords, token]);

  const onAcceptJob = (serviceRequestId) => {
    dispatch(acceptJob({ token, serviceRequestId }));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>سفارشات نزدیک</h2>
      {loading ? (
        <p>در حال بارگذاری...</p>
      ) : (
        <DataGrid
          dataSource={orders}
          keyExpr="Id"
          showBorders={true}
          columnAutoWidth={true}
          rowAlternationEnabled={true}
          rtlEnabled={true}
          wordWrapEnabled={true}
          height={500}
        >
          <Column dataField="CustomerName" caption="مشتری" />
          <Column dataField="ServiceType" caption="نوع سرویس" />
          <Column dataField="Distance" caption="فاصله (کیلومتر)" />
          <Column
            caption="عملیات"
            width={120}
            cellRender={({ data }) => (
              <Button
                text="قبول سفارش"
                stylingMode="contained"
                type="success"
                onClick={() => onAcceptJob(data.Id)}
              />
            )}
          />
        </DataGrid>
      )}
    </div>
  );
};

export default BestOrder;
