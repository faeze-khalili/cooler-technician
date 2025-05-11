
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchBestMatches, acceptJob } from "../../redux/slices/ordersSlice";
// import { DataGrid, Column } from "devextreme-react/data-grid";
// import { Button } from "devextreme-react/button";
// import { toast } from "react-toastify";

// const BestOrder = () => {
//   const dispatch = useDispatch();
//   const { orders, loading } = useSelector((state) => state.orders);
//   const [coords, setCoords] = useState(null);
//   const [locationTried, setLocationTried] = useState(false);
//   const token = localStorage.getItem("accessToken");

//   const fetchLocation = () => {
//     if (!navigator.geolocation) {
//       toast.error("مرورگر شما از موقعیت مکانی پشتیبانی نمی‌کند");
//       fallbackToIP();
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const { latitude, longitude } = position.coords;
//         console.log("✅ مختصات GPS:", latitude, longitude);
//         setCoords({ latitude, longitude });
//         setLocationTried(true);
//       },
//       (error) => {
//         console.error("⛔ خطا در گرفتن موقعیت مکانی:", error.message);
//         toast.warn("عدم دسترسی به GPS. استفاده از موقعیت بر اساس IP.");
//         fallbackToIP();
//       },
//       { enableHighAccuracy: true, timeout: 15000 }
//     );
//   };

//   const fallbackToIP = async () => {
//     try {
//       const response = await fetch("https://ipapi.co/json/");
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
//       const data = await response.json();
//       const { latitude, longitude } = data;
//       console.log("🌐 موقعیت بر اساس IP:", latitude, longitude);
//       setCoords({ latitude, longitude });
//     } catch (err) {
//       console.error("⛔ خطا در دریافت موقعیت بر اساس IP:", err);
//       toast.error("خطا در دریافت موقعیت بر اساس IP");
//     } finally {
//       setLocationTried(true);
//     }
//   };

//   useEffect(() => {
//     fetchLocation();
//   }, []);

//   useEffect(() => {
//     if (!coords || !token) return;

//     const { latitude, longitude } = coords;
//     const isInTehran =
//       latitude >= 35.4 &&
//       latitude <= 35.9 &&
//       longitude >= 51 &&
//       longitude <= 51.6;

//     if (!isInTehran) {
//       toast.error(
//         "⚠️ لطفاً فیلترشکن را خاموش کنید. موقعیت مکانی شما خارج از محدوده تهران است."
//       );
//       return;
//     }

//     dispatch(fetchBestMatches({ token, latitude, longitude }));
//   }, [coords, token]);

//   const onAcceptJob = (serviceRequestId) => {
//     dispatch(acceptJob({ token, serviceRequestId }));
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>سفارشات نزدیک</h2>
//       {!locationTried && <p>در حال دریافت موقعیت مکانی...</p>}

//       {loading ? (
//         <p>در حال بارگذاری سفارش‌ها...</p>
//       ) : orders?.length > 0 ? (
//         <DataGrid
//           dataSource={orders}
//           keyExpr="Id"
//           showBorders={true}
//           columnAutoWidth={true}
//           rowAlternationEnabled={true}
//           rtlEnabled={true}
//           wordWrapEnabled={true}
//           height={500}
//         >
//           <Column dataField="CustomerName" caption="مشتری" />
//           <Column dataField="ServiceType" caption="نوع سرویس" />
//           <Column dataField="Distance" caption="فاصله (کیلومتر)" />
//           <Column
//             caption="عملیات"
//             width={120}
//             cellRender={({ data }) => (
//               <Button
//                 text="قبول سفارش"
//                 stylingMode="contained"
//                 type="success"
//                 onClick={() => onAcceptJob(data.Id)}
//               />
//             )}
//           />
//         </DataGrid>
//       ) : (
//         locationTried && <p>سفارشی یافت نشد.</p>
//       )}
//     </div>
//   );
// };

// export default BestOrder;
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
  const [locationTried, setLocationTried] = useState(false);
  const token = localStorage.getItem("accessToken");

  const checkPermissionAndFetchLocation = async () => {
    if (!navigator.permissions || !navigator.geolocation) {
      toast.error("مرورگر از موقعیت مکانی یا مجوزها پشتیبانی نمی‌کند");
      fallbackToIP();
      return;
    }

    try {
      const permission = await navigator.permissions.query({ name: "geolocation" });

      if (permission.state === "denied") {
        toast.warn("دسترسی به موقعیت مکانی رد شده است.");
        fallbackToIP();
        return;
      }

      fetchLocation();
    } catch (err) {
      console.error("⛔ خطا در بررسی مجوز موقعیت مکانی:", err);
      fallbackToIP();
    }
  };

  const fetchLocation = async () => {
    if (!navigator.geolocation) {
      toast.error("مرورگر شما از موقعیت مکانی پشتیبانی نمی‌کند");
      fallbackToIP();
      return;
    }
  
    try {
      const permission = await navigator.permissions?.query({ name: "geolocation" });
      if (permission && permission.state === "denied") {
        toast.warn("اجازه دسترسی به موقعیت مکانی داده نشده");
        fallbackToIP();
        return;
      }
  
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log("✅ مختصات GPS:", latitude, longitude);
          setCoords({ latitude, longitude });
          setLocationTried(true);
        },
        (error) => {
          console.error("⛔ خطا در گرفتن موقعیت مکانی:", error.message);
          toast.warn("عدم دسترسی به GPS. استفاده از موقعیت بر اساس IP.");
          fallbackToIP();
        },
        {
          enableHighAccuracy: false, // بهتره false باشه مگر اینکه خیلی نیاز باشه
          timeout: 8000, // مقدار کمتر از 15s بهتره برای جلوگیری از گیر کردن
          maximumAge: 0,
        }
      );
    } catch (err) {
      console.error("⛔ خطا در بررسی مجوز موقعیت مکانی:", err);
      fallbackToIP();
    }
  };
  

  const fallbackToIP = async () => {
    try {
      const response = await fetch("https://geolocation-db.com/json/");
      const data = await response.json();
      const { latitude, longitude } = data;
      console.log("🌐 موقعیت بر اساس IP:", latitude, longitude);
      setCoords({ latitude, longitude });
    } catch (err) {
      console.error("⛔ خطا در دریافت موقعیت بر اساس IP:", err);
      toast.error("خطا در دریافت موقعیت بر اساس IP");
    } finally {
      setLocationTried(true);
    }
  };
  

  useEffect(() => {
    checkPermissionAndFetchLocation();
  }, []);

  useEffect(() => {
    if (!coords || !token) return;

    const { latitude, longitude } = coords;
    const isInTehran =
      latitude >= 35.4 &&
      latitude <= 35.9 &&
      longitude >= 51 &&
      longitude <= 51.6;

    if (!isInTehran) {
      toast.error("⚠️ لطفاً فیلترشکن را خاموش کنید. موقعیت مکانی شما خارج از تهران است.");
      return;
    }

    dispatch(fetchBestMatches({ token, latitude, longitude }));
  }, [coords, token]);

  const onAcceptJob = (serviceRequestId) => {
    dispatch(acceptJob({ token, serviceRequestId }));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>سفارشات نزدیک</h2>
      {!locationTried && <p>در حال دریافت موقعیت مکانی...</p>}
      {loading ? (
        <p>در حال بارگذاری سفارش‌ها...</p>
      ) : orders?.length > 0 ? (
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
      ) : (
        locationTried && <p>سفارشی یافت نشد.</p>
      )}
    </div>
  );
};

export default BestOrder;
