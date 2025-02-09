// import React, { useEffect, useState } from "react";
// import { useReadiness } from "../../context/ReadinessContext";

// import axios from "axios";

// const Orders = () => {
//   const [customers, setCustomers] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [recordsPerPage, setRecordsPerPage] = useState(5);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [userLocation, setUserLocation] = useState({ lat: null, lng: null });
//   const [sortOrder, setSortOrder] = useState("asc"); // حالت پیش‌فرض: کم به زیاد
//   // const { isReady } = useReadiness(); // دسترسی به کانتکست

//   // if (!isReady) {
//   //   return (
//   //     <div className="p-4 text-center text-red-500">
//   //       دریافت سفارشات غیرفعال است. لطفاً از داشبورد گزینه آمادگی را فعال کنید.
//   //     </div>
//   //   );
//   // }
//   // دریافت موقعیت مکانی کاربر
//   useEffect(() => {
//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         setUserLocation({
//           lat: position.coords.latitude,
//           lng: position.coords.longitude,
//         });
//       },
//       () => {
//         alert("موقعیت مکانی شما قابل دسترسی نیست. لطفاً دسترسی را فعال کنید.");
//         setUserLocation({ lat: 35.6892, lng: 51.389 }); // پیش‌فرض: تهران
//       }
//     );
//   }, []);

//   // دریافت اطلاعات سفارشات
//   useEffect(() => {
//     const fetchCustomers = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         const response = await axios.get(
//           "http://localhost:8000/repairRequests",
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//             },
//           }
//         );

//         if (Array.isArray(response.data)) {
//           setCustomers(response.data);
//         } else {
//           throw new Error("داده‌های نامعتبر از API دریافت شده است.");
//         }
//       } catch (err) {
//         console.error(err);
//         setError("خطا در دریافت اطلاعات مشتریان. لطفاً دوباره تلاش کنید.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCustomers();
//   }, []);

//   // فرمول هاروسین برای محاسبه فاصله
//   const calculateDistance = (lat1, lng1, lat2, lng2) => {
//     const toRadians = (degree) => (degree * Math.PI) / 180;
//     const R = 6371; // شعاع زمین به کیلومتر
//     const dLat = toRadians(lat2 - lat1);
//     const dLng = toRadians(lng2 - lng1);

//     const a =
//       Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//       Math.cos(toRadians(lat1)) *
//         Math.cos(toRadians(lat2)) *
//         Math.sin(dLng / 2) *
//         Math.sin(dLng / 2);

//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//     return R * c; // فاصله به کیلومتر
//   };

//   // مرتب‌سازی براساس فاصله
//   const sortedCustomers = [...customers]
//     .map((customer) => ({
//       ...customer,
//       distance: userLocation.lat
//         ? calculateDistance(
//             userLocation.lat,
//             userLocation.lng,
//             customer.location?.lat,
//             customer.location?.lng
//           )
//         : null,
//     }))
//     // .filter(
//     //   (customer) =>
//     //     customer.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     //     customer.phoneNumber.includes(searchQuery)
//     // )
//     .sort((a, b) =>
//       sortOrder === "asc"
//         ? (a.distance || Infinity) - (b.distance || Infinity)
//         : (b.distance || -Infinity) - (a.distance || -Infinity)
//     );

//   const totalRecords = sortedCustomers.length;
//   const totalPages = Math.ceil(totalRecords / recordsPerPage);
//   const indexOfLastRecord = currentPage * recordsPerPage;
//   const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//   const currentRecords = sortedCustomers.slice(
//     indexOfFirstRecord,
//     indexOfLastRecord
//   );

//   const handleNavigation = (lat, lng) => {
//     const url = `https://www.google.com/maps?q=${lat},${lng}`;
//     window.open(url, "_blank");
//   };

//   // تکمیل سفارش
//   const completeOrder = async (orderId) => {
//     try {
//       const completedOrder = customers.find((order) => order.id === orderId);
//       await axios.post("http://localhost:8000/completedOrders", {
//         ...completedOrder,
//         completedDate: new Date().toLocaleDateString(),
//       });
//       setCustomers(customers.filter((order) => order.id !== orderId)); // حذف از لیست سفارشات جاری
//     } catch (error) {
//       console.error("خطا در تکمیل سفارش:", error);
//     }
//   };

//   if (loading) return <p>در حال بارگذاری...</p>;
//   if (error) return <p className="text-red-500">{error}</p>;
//   if (customers.length === 0)
//     return <p className="text-gray-500">هیچ سفارشی وجود ندارد.</p>;

//   return (
//     <div className="p-4">
//       <h1 className="text-2xl font-bold mb-6">لیست مشتریان</h1>

//       {/* جستجو */}
//       <div className="mb-4">
//         <input
//           type="text"
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           placeholder="جستجو بر اساس نام یا شماره تماس"
//           className="w-full p-2 border border-gray-300 rounded"
//         />
//       </div>

//       {/* تنظیم تعداد رکوردها */}
//       <div className="mb-4 flex items-center">
//         <label className="mr-2">تعداد رکوردها در هر صفحه:</label>
//         <select
//           value={recordsPerPage}
//           onChange={(e) => {
//             setRecordsPerPage(Number(e.target.value));
//             setCurrentPage(1);
//           }}
//           className="p-2 border border-gray-300 rounded"
//         >
//           <option value={5}>5</option>
//           <option value={10}>10</option>
//           <option value={20}>20</option>
//         </select>
//       </div>

//       {/* تنظیم نحوه مرتب‌سازی */}
//       <div className="mb-4 flex items-center">
//         <label className="mr-2">مرتب‌سازی بر اساس فاصله:</label>
//         <select
//           value={sortOrder}
//           onChange={(e) => setSortOrder(e.target.value)}
//           className="p-2 border border-gray-300 rounded"
//         >
//           <option value="asc">کم به زیاد</option>
//           <option value="desc">زیاد به کم</option>
//         </select>
//       </div>

//       {/* جدول */}
//       <div className="overflow-x-auto">
//         <table className="min-w-full bg-white border border-gray-300 text-left">
//           <thead className="bg-blue-600 text-white">
//             <tr>
//               <th className="px-6 py-3">نام</th>
//               <th className="px-6 py-3">شماره تماس</th>
//               <th className="px-6 py-3">آدرس</th>
//               <th className="px-6 py-3">فاصله (کیلومتر)</th>
//               <th className="px-6 py-3">نمایش مختصات</th>
//               <th className="px-6 py-3">وضعیت پرداخت</th>
//               <th className="px-6 py-3">دستگاه</th>
//               <th className="px-6 py-3">وضعیت</th>

//             </tr>
//           </thead>
//           <tbody>
//             {currentRecords.map((customer, index) => (
//               <tr
//                 key={customer.id}
//                 className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
//               >
//                 <td className="px-6 py-4 border">{customer.fullName}</td>
//                 <td className="px-6 py-4 border">{customer.phoneNumber}</td>
//                 <td className="px-6 py-4 border">{customer.address}</td>
//                 <td className="px-6 py-4 border">
//                   {customer.distance !== null
//                     ? `${customer.distance.toFixed(2)} km`
//                     : "نامشخص"}
//                 </td>
//                 <td className="px-6 py-4 border">
//                   {customer.location?.lat && customer.location?.lng ? (
//                     <button
//                       onClick={() =>
//                         handleNavigation(
//                           customer.location.lat,
//                           customer.location.lng
//                         )
//                       }
//                       className="text-blue-600 underline"
//                     >
//                       نمایش
//                     </button>
//                   ) : (
//                     "مختصات موجود نیست"
//                   )}
//                 </td>
//                 <td className="px-6 py-4 border">
//                   <span
//                     className={`px-3 py-1 rounded-full text-sm font-semibold ${
//                       customer.paymentStatus === "paid"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-red-100 text-red-700"
//                     }`}
//                   >
//                     {customer.paymentStatus === "paid"
//                       ? "پرداخت شده"
//                       : "در انتظار پرداخت"}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 border">{customer.device?.label}</td>
//                 <td className="px-6 py-4 border">
//                   <button
//                     onClick={() => completeOrder(customer.id)}
//                     className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
//                   >
//                     تکمیل سفارش
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* صفحه‌بندی */}
//       <div className="flex justify-between items-center mt-4">
//         <button
//           onClick={() => setCurrentPage(currentPage - 1)}
//           disabled={currentPage === 1}
//           className={`px-4 py-2 rounded ${
//             currentPage === 1
//               ? "bg-gray-300 text-gray-600 cursor-not-allowed"
//               : "bg-blue-600 text-white hover:bg-blue-500"
//           }`}
//         >
//           صفحه قبلی
//         </button>

//         <span className="text-gray-700">
//           صفحه {currentPage} از {totalPages}
//         </span>

//         <button
//           onClick={() => setCurrentPage(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           className={`px-4 py-2 rounded ${
//             currentPage === totalPages
//               ? "bg-gray-300 text-gray-600 cursor-not-allowed"
//               : "bg-blue-600 text-white hover:bg-blue-500"
//           }`}
//         >
//           صفحه بعدی
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Orders;


import React, { useEffect, useState } from "react";
import axios from "axios";
import DataGrid, {
  Column,
  Paging,
  Pager,
  SearchPanel,
  FilterRow,
  HeaderFilter,
  Sorting,
} from "devextreme-react/data-grid";
import "devextreme/dist/css/dx.material.blue.light.css"; // استایل DevExtreme
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaRuler,
  FaCheckCircle,
  FaRoute,
} from "react-icons/fa";


const filteredOrders = sortedOrders.filter(
  (order) =>
    order.fullName.includes(searchQuery) ||
    order.phoneNumber.includes(searchQuery) ||
    order.address.includes(searchQuery)
);

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [userLocation, setUserLocation] = useState({ lat: null, lng: null });
  const [sortByDistance, setSortByDistance] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");


  // 📌 بررسی اندازه صفحه برای تشخیص موبایل یا دسکتاپ
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 📌 دریافت موقعیت مکانی کاربر
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        alert(
          "⛔ موقعیت مکانی شما قابل دسترسی نیست. لطفاً دسترسی را فعال کنید."
        );
        setUserLocation({ lat: 35.6892, lng: 51.389 }); // تهران (پیش‌فرض)
      }
    );
  }, []);

  // 📌 دریافت اطلاعات سفارشات
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "http://localhost:8000/repairRequests"
        );
        setOrders(response.data);
      } catch (err) {
        console.error("❌ خطا در دریافت سفارشات:", err);
        setError("خطا در دریافت اطلاعات سفارشات.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // 📌 محاسبه فاصله با فرمول هاروسین
  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    if (!lat1 || !lng1 || !lat2 || !lng2) return null;

    const toRadians = (degree) => (degree * Math.PI) / 180;
    const R = 6371; // شعاع زمین به کیلومتر
    const dLat = toRadians(lat2 - lat1);
    const dLng = toRadians(lng2 - lng1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // فاصله به کیلومتر
  };



  // 📌 مسیریابی با نشان
  const openNavigation = (lat, lng) => {
    if (lat && lng) {
      window.open(
        `https://neshan.org/maps/routes/destination=${lat},${lng}`,
        "_blank"
      );
    } else {
      alert("⛔ مختصات این سفارش موجود نیست.");
    }
  };

  if (loading)
    return <p className="text-center text-lg">⏳ در حال بارگذاری...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;
  if (orders.length === 0)
    return <p className="text-gray-500 text-center">هیچ سفارشی وجود ندارد.</p>;

// 📌 افزودن فیلد فاصله به سفارشات
const sortedOrders = [...orders]
  .map((order) => ({
    ...order,
    distance: userLocation.lat
      ? calculateDistance(
          userLocation.lat,
          userLocation.lng,
          order.location?.lat,
          order.location?.lng
        )
      : null,
  }))
  .sort((a, b) =>
    sortByDistance ? (a.distance || Infinity) - (b.distance || Infinity) : 0
  );

// 🔥 فیلتر کردن سفارشات بر اساس جستجو
const filteredOrders = sortedOrders.filter(
  (order) =>
    order.fullName.includes(searchQuery) ||
    order.phoneNumber.includes(searchQuery) ||
    order.address.includes(searchQuery)
);


  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6 text-center text-blue-900">
        لیست سفارشات
      </h1>

      {/* ✅ دکمه مرتب‌سازی بر اساس فاصله */}
      <div className="text-center mb-4">
        <button
          onClick={() => setSortByDistance(!sortByDistance)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          {sortByDistance ? "🔄 نمایش عادی" : "مرتب‌سازی بر اساس مسافت"}
        </button>
      </div>
      <div className="mb-4">
        <input
          type="text"
          placeholder=" جستجو بر اساس نام، شماره یا آدرس..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* 📌 نمایش `DataGrid` در دسکتاپ */}
      {!isMobile && (
        <DataGrid
          dataSource={filteredOrders}
          keyExpr="id"
          showBorders={true}
          columnAutoWidth={true}
          rowAlternationEnabled={true}
          wordWrapEnabled={true}
          className="shadow-md"
        >
          {/* <SearchPanel visible={false} highlightCaseSensitive={false} /> */}
          <FilterRow visible={true} />
          <HeaderFilter visible={true} />
          <Sorting mode="multiple" />

          <Column dataField="fullName" caption="نام" alignment="center" />
          <Column
            dataField="phoneNumber"
            caption="شماره تماس"
            alignment="center"
          />
          <Column dataField="address" caption="آدرس" alignment="center" />
          <Column
            dataField="device.label"
            caption="دستگاه"
            alignment="center"
          />
          <Column
            dataField="distance"
            caption="فاصله (کیلومتر)"
            alignment="center"
          />

          <Column
            caption="عملیات"
            alignment="center"
            cellRender={(data) => (
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    openNavigation(
                      data.data.location?.lat,
                      data.data.location?.lng
                    )
                  }
                  className="bg-blue-700 text-white px-3 py-1 rounded hover:bg-blue-800 flex items-center gap-2"
                >
                  <FaRoute />
                  مسیر‌یابی
                </button>
                <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 flex items-center gap-2">
                  <FaCheckCircle />
                  تکمیل
                </button>
              </div>
            )}
          />

          <Paging defaultPageSize={5} />
          <Pager showPageSizeSelector={true} allowedPageSizes={[5, 10, 20]} />
        </DataGrid>
      )}

      {/* 📌 نمایش کارت‌ها در موبایل */}
      {isMobile && (
        <div className="flex flex-col space-y-4">
          {sortedOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white p-4 rounded-lg shadow-md border border-gray-300"
            >
              <h2 className="text-lg font-bold text-blue-600">
                {order.fullName}
              </h2>
              <p className="flex items-center gap-2 text-gray-700">
                <FaPhoneAlt /> {order.phoneNumber}
              </p>
              <p className="flex items-center gap-2 text-gray-700">
                <FaMapMarkerAlt /> {order.address}
              </p>
              <p className="flex items-center gap-2 text-gray-700">
                <FaRuler /> فاصله:{" "}
                {order.distance ? `${order.distance.toFixed(2)} km` : "نامشخص"}
              </p>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() =>
                    openNavigation(order.location?.lat, order.location?.lng)
                  }
                  className="bg-blue-700 text-white px-3 py-1 rounded hover:bg-blue-800 flex items-center gap-2"
                >
                  <FaRoute />
                  مسیر‌یابی
                </button>
                <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 flex items-center gap-2">
                  <FaCheckCircle />
                  تکمیل
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
