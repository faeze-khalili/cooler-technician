// import { useDispatch, useSelector } from "react-redux";
// import { useEffect, useState } from "react";
// import { fetchTechnicianProfile } from "../../redux/slices/profileSlice"; 
// import { FaCamera, FaUpload, FaUser } from "react-icons/fa"; 

// const Profile = () => {
//   const dispatch = useDispatch();
//   const {
//     data: technician,
//     loading,
//     error,
//   } = useSelector((state) => state.profile);

//   const [profilePicture, setProfilePicture] = useState(null);
//   const [previewPicture, setPreviewPicture] = useState(null);

//   const token = localStorage.getItem("token"); // فرض می‌کنیم توکن از localStorage میاد.

//   useEffect(() => {
//     if (token) {
//       dispatch(fetchTechnicianProfile(token)); // استفاده از اکشن برای بارگذاری پروفایل
//     }
//   }, [dispatch, token]);

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setProfilePicture(file);
//       setPreviewPicture(URL.createObjectURL(file));
//     }
//   };

//   const handleUpload = () => {
//     if (!profilePicture) {
//       alert("لطفاً ابتدا عکسی انتخاب کنید.");
//       return;
//     }

   
//   };

//   if (loading) {
//     return (
//       <p className="text-center text-xl text-blue-600 mt-10">
//         ⏳ در حال بارگذاری...
//       </p>
//     );
//   }

//   if (error) {
//     return <p className="text-red-500 text-center text-xl mt-10">{error}</p>;
//   }

//   return (
//     <div className="flex flex-col justify-start min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
//       <h1 className="text-xl md:text-2xl font-bold mb-8 text-blue-900 text-center shadow-sm">
//         پروفایل تکنسین {technician?.FullName || ""}
//       </h1>

//       <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
//         {/* 📷 عکس پروفایل */}
//         <div className="flex flex-col items-center mb-6">
//           <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-secondary shadow-2xl mb-4 hover:scale-105 transition-all">
//             {previewPicture ? (
//               <img
//                 src={previewPicture}
//                 alt="پیش‌نمایش عکس"
//                 className="w-full h-full object-cover"
//               />
//             ) : (
//               <div className="flex items-center justify-center w-full h-full bg-gray-300 text-gray-600">
//                 <FaUser size={60} />
//               </div>
//             )}
//           </div>

//           {/* ✅ دکمه انتخاب و آپلود عکس */}
//           <div className="flex gap-6">
//             <label className="flex items-center gap-2 bg-primary-blue text-white px-5 py-2 rounded-lg cursor-pointer hover:bg-blue-600 text-sm shadow-md">
//               <FaCamera />
//               انتخاب عکس
//               <input
//                 type="file"
//                 accept="image/*"
//                 capture="camera"
//                 onChange={handleFileChange}
//                 className="hidden"
//               />
//             </label>

//             {profilePicture && (
//               <button
//                 onClick={handleUpload}
//                 className="flex items-center gap-2 bg-secondary text-white px-5 py-2 rounded-lg hover:bg-secondary text-sm shadow-md"
//               >
//                 <FaUpload />
//                 آپلود
//               </button>
//             )}
//           </div>
//         </div>

//         {/* ✅ اطلاعات پروفایل */}
//         {technician && (
//           <div className="bg-white shadow-2xl rounded-lg p-6 w-full max-w-2xl animate-fade-in">
//             <div className="space-y-6">
//               {[{
//                   label: "نام کامل", 
//                   value: technician.FullName || "—"
//                 },
//                 {
//                   label: "شماره تماس",
//                   value: technician.PhoneNumber || "—"
//                 },
//                 {
//                   label: "شهر",
//                   value: technician.City?.Name || "—"
//                 },
//                 {
//                   label: "مناطق",
//                   value: technician.ServiceAreas?.length > 0 ? technician.ServiceAreas.join(", ") : "—"
//                 },
//                 {
//                   label: "تعداد درخواست‌های تکمیل‌شده",
//                   value: technician.TotalCompletedRequests || 0
//                 },
//                 {
//                   label: "درخواست‌های فعال",
//                   value: technician.ActiveRequestCount || 0
//                 },
//                 {
//                   label: "موجودی انبار",
//                   value: technician.AvailableInventoryCount || 0
//                 },
//               ].map((item, index) => (
//                 <div key={index} className="flex justify-between border-b pb-2">
//                   <span className="font-semibold text-gray-700">
//                     {item.label}:
//                   </span>
//                   <span className="text-blue-900">{item.value}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Profile;
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchTechnicianProfile } from "../../redux/slices/profileSlice";
import { FaCamera, FaUpload, FaUser } from "react-icons/fa";

const Profile = () => {
  const dispatch = useDispatch();
  const { data: technician, loading, error } = useSelector((state) => state.profile);

  const [profilePicture, setProfilePicture] = useState(null);
  const [previewPicture, setPreviewPicture] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      dispatch(fetchTechnicianProfile(token));
    }
  }, [dispatch, token]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(file);
      setPreviewPicture(URL.createObjectURL(file));
    }
  };

  const handleUpload = () => {
    if (!profilePicture) {
      alert("لطفاً ابتدا عکسی انتخاب کنید.");
      return;
    }

    // آپلود عکس به سرور
  };

  const renderInfoItem = (label, value) => (
    <div className="flex justify-between border-b py-2">
      <span className="font-semibold text-gray-700">{label}:</span>
      <span className="text-blue-900 text-right max-w-sm break-words">{value || "—"}</span>
    </div>
  );

  const base64Image = technician?.Photo ? `data:image/jpeg;base64,${technician.Photo}` : null;

  if (loading) {
    return <p className="text-center text-xl text-blue-600 mt-10">⏳ در حال بارگذاری...</p>;
  }

  if (error) {
    return <p className="text-red-500 text-center text-xl mt-10">{error}</p>;
  }

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 px-4 py-10">
      <h1 className="text-2xl font-bold text-blue-900 mb-10 text-center shadow-sm">
        پروفایل تکنسین {technician?.FullName}
      </h1>

      <div className="flex flex-col items-center gap-10 w-full max-w-5xl">
        {/* عکس پروفایل */}
        <div className="flex flex-col items-center">
          <div className="relative w-44 h-44 rounded-full overflow-hidden border-4 border-secondary shadow-lg">
            {previewPicture ? (
              <img src={previewPicture} alt="پیش‌نمایش" className="w-full h-full object-cover" />
            ) : base64Image ? (
              <img src={base64Image} alt="پروفایل" className="w-full h-full object-cover" />
            ) : (
              <div className="flex items-center justify-center w-full h-full bg-gray-300 text-gray-600">
                <FaUser size={60} />
              </div>
            )}
          </div>

          <div className="flex gap-4 mt-6">
            <label className="flex items-center gap-2 bg-primary-blue text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-600 text-sm">
              <FaCamera />
              انتخاب عکس
              <input type="file" accept="image/*" capture="camera" onChange={handleFileChange} className="hidden" />
            </label>
            {profilePicture && (
              <button
                onClick={handleUpload}
                className="flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded-lg hover:bg-secondary text-sm"
              >
                <FaUpload />
                آپلود
              </button>
            )}
          </div>
        </div>

        {/* اطلاعات پروفایل */}
        {technician && (
          <div className="bg-white shadow-xl rounded-lg p-6 w-full max-w-2xl space-y-4">
            {renderInfoItem("نام کامل", technician.FullName)}
            {renderInfoItem("شماره تماس", technician.PhoneNumber)}
            {renderInfoItem("شهر", technician.City?.Name)}
            {renderInfoItem("مناطق", technician.ServiceAreas?.join(", "))}
            {renderInfoItem("درخواست‌های فعال", technician.ActiveRequestCount)}
            {renderInfoItem("درخواست‌های تکمیل‌شده", technician.TotalCompletedRequests)}
            {renderInfoItem("موجودی انبار", technician.AvailableInventoryCount)}

            {/* اطلاعات تکمیلی */}
            {renderInfoItem("کد ملی", technician.TechnicianInfo?.NationalId)}
            {renderInfoItem("تاریخ تولد", new Date(technician.TechnicianInfo?.BirthDate).toLocaleDateString('fa-IR'))}
            {renderInfoItem("شماره شناسنامه", technician.TechnicianInfo?.BirthCertificateNumber)}
            {renderInfoItem("محل صدور", technician.TechnicianInfo?.PlaceOfIssuance)}
            {renderInfoItem("تحصیلات", technician.TechnicianInfo?.EducationLevel)}
            {renderInfoItem("محل فعالیت", technician.TechnicianInfo?.PlaceOfActivity)}
            {renderInfoItem("کدپستی", technician.TechnicianInfo?.PostalCode)}
            {renderInfoItem("نشانی محل سکونت", technician.TechnicianInfo?.Residence)}
            {renderInfoItem("یادداشت اضافه", technician.TechnicianInfo?.AdditionalNotes)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
