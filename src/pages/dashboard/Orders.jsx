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


// import React, { useEffect, useState } from "react";
// import { useOrders } from "../../context/OrdersContext";
// import DataGrid, { Column, Paging, Pager, FilterRow, HeaderFilter, Sorting } from "devextreme-react/data-grid";
// import "devextreme/dist/css/dx.material.blue.light.css";
// import {
//   FaCheckCircle,
//   FaMapMarkerAlt,
//   FaPhone,
//   FaMoneyBillWave,
//   FaSnowflake,
//   FaListAlt,
//   FaChevronDown,
//   FaChevronUp,
//   FaRoute,
// } from "react-icons/fa";
// import Api from "../../services/Api";
// import { motion, AnimatePresence } from "framer-motion";


// const Orders = () => {
//   const { orders, completedOrders, loading, error } = useOrders();

//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
//   const [expandedOrder, setExpandedOrder] = useState(null);
//   const [userLocation, setUserLocation] = useState(null);
//   const [sortByDistance, setSortByDistance] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const { sendNotification } = useDashboard();
//   const navigate = useNavigate(); // برای هدایت کاربر


//   console.log("📦 لیست سفارشات:", orders);


//   // 📌 بررسی اندازه صفحه برای تشخیص موبایل یا دسکتاپ
//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth < 768);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // 📌 دریافت موقعیت مکانی کاربر
//   useEffect(() => {
//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const currentLocation = {
//           lat: position.coords.latitude,
//           lng: position.coords.longitude,
//         };
//         setUserLocation(currentLocation);
//         console.log("📍 موقعیت فعلی کاربر:", currentLocation); // ✅ تست مقدار لوکیشن
//       },
//       (error) => {
//         console.warn("⚠️ خطا در دریافت موقعیت مکانی:", error.message);
//       }
//     );
//   }, []);
  
//    // 📌 مرتب‌سازی بر اساس فاصله
//    const calculateDistance = (lat1, lng1, lat2, lng2) => {
//     if (!lat1 || !lng1 || !lat2 || !lng2) return null;
//     const toRadians = (degree) => (degree * Math.PI) / 180;
//     const R = 6371;
//     const dLat = toRadians(lat2 - lat1);
//     const dLng = toRadians(lng2 - lng1);

//     const a =
//       Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//       Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * 
//       Math.sin(dLng / 2) * Math.sin(dLng / 2);

//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//     return R * c;
//   };
  

//   // 📌 پردازش داده‌ها
//   const processedOrders = orders
//     .map((order) => ({
//       ...order,
//       distance: userLocation
//         ? calculateDistance(userLocation.lat, userLocation.lng, order.location?.lat, order.location?.lng)
//         : null,
//     }))
//     .sort((a, b) => (sortByDistance ? (a.distance ?? Infinity) - (b.distance ?? Infinity) : 0))
//     .filter((order) =>
//       (order.fullName?.includes(searchQuery) || "") ||
//     (order.phoneNumber?.includes(searchQuery) || "") ||
//     (order.address?.includes(searchQuery) || "")
//     );

//     // 📌 فیلتر کردن سفارشات بر اساس جستجو
//   const filteredOrders = processedOrders.filter((order) => 
//     (order.fullName?.includes(searchQuery) || "") ||
//     (order.phoneNumber?.includes(searchQuery) || "") ||
//     (order.address?.includes(searchQuery) || "")
//   );


//   // 📌 تکمیل سفارش
//   const completeOrder = async (id) => {
//     try {
//       await Api.put(`/completeOrder/${id}`);
//       setOrders((prevOrders) => prevOrders.filter((order) => order.id !== id));
//       setCompletedOrders((prevCompleted) => [...prevCompleted, orders.find((order) => order.id === id)]);
//       alert("✅ سفارش با موفقیت تکمیل شد!");
//     } catch (err) {
//       console.error("❌ خطا در تکمیل سفارش:", err);
//       alert("⛔ مشکلی پیش آمد. لطفاً دوباره تلاش کنید.");
//     }
//   };

//   // 📌 ارسال لوکیشن مبدا و مقصد به نشان
//   const openNavigation = (lat, lng) => {
//     if (lat && lng && userLocation?.lat && userLocation?.lng) {
//           console.log("🗺️ مقصد سفارش:", { lat, lng }); // ✅ تست مقدار مقصد
//           console.log("📍 موقعیت فعلی کاربر:", userLocation); // ✅ تست مقدار مبدا
          
//           const neshanUrl = `https://neshan.org/maps/directions?origin=${userLocation.lat},${userLocation.lng}&destination=${lat},${lng}`;
//           window.open(neshanUrl, "_blank");
//         } else {
//           alert("⛔ مختصات این سفارش یا موقعیت کاربر موجود نیست.");
//         }
//       };

  

//   if (loading) return <p className="text-center text-lg">⏳ در حال بارگذاری...</p>;
//   if (error) return <p className="text-red-500 text-center">{error}</p>;
//   if (orders.length === 0) return <p className="text-gray-500 text-center">هیچ سفارشی وجود ندارد.</p>;
//   const completeOrder = async (id) => {
//     try {
//       await Api.put(`/completeOrder/${id}`);
//       sendNotification("✅ سفارش شما تکمیل شد! لطفاً مدارک را ارسال نمایید.", "success");
//       navigate(`/upload-documents/${id}`); // ✅ هدایت به صفحه آپلود مدارک
//     } catch (err) {
//       console.error("❌ خطا در تکمیل سفارش:", err);
//       alert("⛔ مشکلی پیش آمد. لطفاً دوباره تلاش کنید.");
//     }
//   };
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold text-center text-blue-900 mb-6">لیست سفارشات</h1>
//        {/* 📌 نوار جستجو و مرتب‌سازی */}
//        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
//         <button
//           onClick={() => setSortByDistance(!sortByDistance)}
//           className="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
//         >
//           <FaFilter className="mr-2" />
//           {sortByDistance ? "🔄 نمایش عادی" : "مرتب‌سازی بر اساس مسافت"}
//         </button>

//         <div className="relative w-full sm:w-auto">
//           <input
//             type="text"
//             placeholder="جستجو بر اساس نام، شماره یا آدرس..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="w-full p-3 pl-10 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500"
//           />
//           <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
//         </div>
//       </div>

//       {/* 📌 نمایش `DataGrid` در دسکتاپ */}
//       {!isMobile && (
//         <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
//           <DataGrid dataSource={orders} keyExpr="id" showBorders={false}>
//             <FilterRow visible={true} />
//             <HeaderFilter visible={true} />
//             <Sorting mode="multiple" />
//             <Column dataField="fullName" caption="نام" alignment="center" />
//             <Column dataField="phoneNumber" caption="شماره تماس" alignment="center" />
//             <Column dataField="address" caption="آدرس" alignment="center" />
//             <Column
//               caption="عملیات"
//               cellRender={({ data }) => (
//                 <div className="flex gap-3 justify-center">
//                   <button onClick={() => completeOrder(data.id)} className="text-green-500 hover:text-green-700 transition">
//                     <FaCheckCircle />
//                   </button>
//                   <button onClick={() => openNavigation(data.location?.lat, data.location?.lng)} className="text-blue-500 hover:text-blue-700 transition">
//                     <FaRoute />
//                   </button>
//                 </div>
//               )}
//             />
//             <Paging defaultPageSize={5} />
//             <Pager showPageSizeSelector={true} allowedPageSizes={[5, 10, 20]} />
//           </DataGrid>
//         </div>
//       )}

//       {/* 📌 نمایش کارت‌ها در موبایل */}
//       {isMobile && (
//         <div className="space-y-4">
//           {orders.map((order) => (
//             <div key={order.id} className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
//               <p className="text-lg font-semibold">{order.fullName}</p>
//               <p className="text-gray-600">{order.phoneNumber}</p>
//               <p className="text-gray-500">{order.address}</p>

//               {/* دکمه‌های عملیات */}
//               <div className="flex justify-between items-center mt-4">
//                 <button
//                   onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
//                   className="bg-gray-100 text-gray-700 px-3 py-1 rounded hover:bg-gray-200 transition flex items-center gap-2"
//                 >
//                   <FaSearch />
//                   مشاهده بیشتر
//                 </button>

//                 <button
//                   onClick={() => completeOrder(order.id)}
//                   className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition flex items-center gap-2"
//                 >
//                   <FaCheckCircle />
//                   تکمیل سفارش
//                 </button>
//               </div>

//               {/* اطلاعات بیشتر */}
//               {expandedOrder === order.id && (
//                 <div className="mt-4 bg-gray-50 p-3 rounded">
//                   <p className="text-gray-600">🔹 نوع تعمیر: {order.repairType}</p>
//                   <p className="text-gray-600">🔹 توضیحات: {order.description}</p>
//                   <p className="text-gray-600">🔹 هزینه: {order.price} تومان</p>
//                   <button
//                     onClick={() => openNavigation(order.location?.lat, order.location?.lng)}
//                     className="mt-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition flex items-center gap-2"
//                   >
//                     <FaRoute />
//                     مسیریابی
//                   </button>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Orders;

import React, { useEffect, useState } from "react";
import { useOrders } from "../../context/OrdersContext";
import { useDashboard } from "../../context/DashboardContext";
import { useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaPhone,
  FaMoneyBillWave,
  FaSnowflake,
  FaListAlt,
  FaChevronDown,
  FaChevronUp,
  FaRoute,
  FaFilter,
  FaSearch,
} from "react-icons/fa";
import Api from "../../services/Api";

const Orders = () => {
  const { orders, loading, error, completeOrder } = useOrders();
  const { addCompletedOrder, sendNotification } = useDashboard();
  const navigate = useNavigate();

  const [expandedOrder, setExpandedOrder] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [sortByDistance, setSortByDistance] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [locationError, setLocationError] = useState(null); // state برای خطای موقعیت مکانی

  // داده‌های فیک برای نمایش (mock data)
  const fakeOrders = [
    {
      id: 1,
      fullName: "علی رضایی",
      phoneNumber: "09123456789",
      address: "تهران، میدان آزادی، خیابان ولیعصر",
      location: { lat: 35.6892, lng: 51.389 },
      paymentStatus: "paid",
      device: { label: "Android" },
      coolerType: "مدل A",
      coolerCount: 2,
      price: 500000,
    },
    {
      id: 2,
      fullName: "مینا محمدی",
      phoneNumber: "09121112233",
      address: "اصفهان، میدان نقش جهان، خیابان امام",
      location: { lat: 32.6546, lng: 51.6680 },
      paymentStatus: "unpaid",
      device: { label: "iOS" },
      coolerType: "مدل B",
      coolerCount: 1,
      price: 300000,
    },
    {
      id: 3,
      fullName: "حسین احمدی",
      phoneNumber: "09331234567",
      address: "شیراز، بلوار زند، خیابان زند",
      location: { lat: 29.5918, lng: 52.5836 },
      paymentStatus: "paid",
      device: { label: "Web" },
      coolerType: "مدل A",
      coolerCount: 3,
      price: 750000,
    },
  ];

  // اگر در کانتکست سفارش‌ها داده‌ای موجود نباشد، از داده‌های فیک استفاده شود
  const displayOrders = orders && orders.length > 0 ? orders : fakeOrders;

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
      (error) => {
        setLocationError(
          "⚠️ خطا در دریافت موقعیت مکانی. لطفاً دسترسی به موقعیت مکانی خود را بررسی کنید."
        );
        console.warn("⚠️ خطا در دریافت موقعیت مکانی:", error.message);
      }
    );
  }, []);

  // 📌 محاسبه فاصله بین دو نقطه جغرافیایی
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

  // 📌 پردازش و مرتب‌سازی سفارشات
  const processedOrders = displayOrders
    .map((order) => ({
      ...order,
      distance: userLocation
        ? calculateDistance(
            userLocation.lat,
            userLocation.lng,
            order.location?.lat,
            order.location?.lng
          )
        : null,
    }))
    .sort((a, b) =>
      sortByDistance
        ? (a.distance ?? Infinity) - (b.distance ?? Infinity)
        : 0
    )
    .filter(
      (order) =>
        order.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.phoneNumber?.includes(searchQuery) ||
        order.address?.toLowerCase().includes(searchQuery.toLowerCase())
    );

  // 📌 تکمیل سفارش
  const handleCompleteOrder = async (order) => {
    try {
      // کامنت شده: دریافت از سرور
      // await Api.put(`/completeOrder/${order.id}`);
      completeOrder(order.id);
      addCompletedOrder(order);
      sendNotification(
        "✅ سفارش شما تکمیل شد! لطفاً مدارک را ارسال نمایید.",
        "success"
      );
      navigate(`/upload-documents/${order.id}`);
    } catch (err) {
      console.error("❌ خطا در تکمیل سفارش:", err);
      sendNotification(
        "⛔ مشکلی پیش آمد. لطفاً دوباره تلاش کنید.",
        "error"
      );
    }
  };

  // 📌 ارسال لوکیشن مبدا و مقصد به نشان
  const openNavigation = (lat, lng) => {
    if (lat && lng && userLocation?.lat && userLocation?.lng) {
      const neshanUrl = `https://neshan.org/maps/directions?origin=${userLocation.lat},${userLocation.lng}&destination=${lat},${lng}`;
      window.open(neshanUrl, "_blank");
    } else {
      alert("⛔ مختصات این سفارش یا موقعیت کاربر موجود نیست.");
    }
  };

  // شرط loading کامنت شده تا داده‌های فیک نمایش داده شوند
  // if (loading)
  //   return <p className="text-center text-lg">⏳ در حال بارگذاری...</p>;

  {/* کامنت شده: نمایش خطای دریافت اطلاعات */}
  {/*
  if (error)
    return <p className="text-red-500 text-center">{error}</p>;
  */}

  if (displayOrders.length === 0)
    return (
      <p className="text-gray-500 text-center">هیچ سفارشی وجود ندارد.</p>
    );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-6">
        لیست سفارشات
      </h1>

      {/* 📌 نوار جستجو و مرتب‌سازی */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <button
          onClick={() => setSortByDistance(!sortByDistance)}
          className="flex items-center bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
        >
          <FaFilter className="mr-2" />
          {sortByDistance ? "🔄 نمایش عادی" : "مرتب‌سازی بر اساس مسافت"}
        </button>

        <div className="relative w-full sm:w-auto">
          <input
            type="text"
            placeholder="جستجو بر اساس نام، شماره یا آدرس..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-3 pl-12 border border-gray-300 rounded-lg shadow-md focus:ring-2 focus:ring-blue-500"
          />
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
        </div>
      </div>

      {/* نمایش سفارش‌ها در قالب کارت‌های زیبا */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {processedOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 transition transform hover:-translate-y-1 hover:shadow-2xl"
          >
            {/* اطلاعات اولیه */}
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-gray-800">
                {order.fullName}
              </h3>
              <button
                onClick={() =>
                  setExpandedOrder(expandedOrder === order.id ? null : order.id)
                }
                className="text-gray-600 hover:text-blue-500 transition"
              >
                {expandedOrder === order.id ? (
                  <FaChevronUp size={20} />
                ) : (
                  <FaChevronDown size={20} />
                )}
              </button>
            </div>

            <p className="text-gray-600 mt-2 flex items-center">
              <FaPhone className="mr-2 text-blue-500" /> {order.phoneNumber}
            </p>

            <p className="text-gray-600 mt-2 flex items-center">
              <FaMapMarkerAlt className="mr-2 text-red-500" />{" "}
              {order.address.split(",")[0]}
            </p>

            <p className="text-gray-600 mt-2">
              {order.distance !== null
                ? `${order.distance.toFixed(2)} km`
                : "فاصله نامشخص"}
            </p>

            {/* اطلاعات بیشتر */}
           
              {expandedOrder === order.id && (
                <div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-gray-50 p-4 rounded-lg mt-4 border border-gray-200"
                >
                  <p className="text-gray-700 flex items-center">
                    <FaListAlt className="mr-2 text-indigo-500" /> نوع کولر:{" "}
                    {order.coolerType}
                  </p>
                  <p className="text-gray-700 flex items-center mt-2">
                    <FaSnowflake className="mr-2 text-blue-400" /> تعداد کولر:{" "}
                    {order.coolerCount}
                  </p>
                  <p className="text-gray-700 flex items-center mt-2">
                    <FaMoneyBillWave className="mr-2 text-green-500" /> مبلغ:{" "}
                    {order.price} تومان
                  </p>
                  <p className="text-gray-700 flex items-center mt-2">
                    <FaMapMarkerAlt className="mr-2 text-red-400" /> آدرس کامل:{" "}
                    {order.address}
                  </p>
                </div>
              )}
         

            {/* دکمه‌ها */}
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() =>
                  openNavigation(
                    order.location?.lat,
                    order.location?.lng
                  )
                }
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition duration-300"
              >
                <FaRoute />
                مسیریابی
              </button>

              <button
                onClick={() => handleCompleteOrder(order)}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition duration-300"
              >
                <FaCheckCircle />
                تکمیل سفارش
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* نمایش خطای موقعیت مکانی در صورت بروز مشکل */}
      {locationError && (
        <p className="text-red-600 text-center mt-6">{locationError}</p>
      )}
    </div>
  );
};

export default Orders;


