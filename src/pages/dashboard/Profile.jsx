// import React from "react";
// import { useSelector } from "react-redux";
// import {
//   FaUser,
//   FaPhone,
//   FaMapMarkerAlt,
//   FaCalendarAlt,
//   FaIdCard,
//   FaGraduationCap,
//   FaStar,
//   FaRegStar,
// } from "react-icons/fa";

// const Profile = () => {
//   const {
//     data: technician,
//     loading,
//     error,
//   } = useSelector((state) => state.profile);
//   const user = useSelector((state) => state.auth.user);
//   const techInfo = technician?.AdditionalInfo || {};

//   const InfoCard = ({ icon: Icon, label, value }) => (
//     <div className="bg-white rounded-lg shadow-md p-4 sm:p-5 flex items-start gap-4 transition-all hover:shadow-lg">
//       <div className="bg-blue-100 p-2 rounded-full">
//         <Icon className="text-blue-600" size={20} />
//       </div>
//       <div>
//         <p className="text-xs text-gray-500">{label}</p>
//         <p className="text-sm sm:text-base font-semibold text-blue-900 break-words">
//           {value || "—"}
//         </p>
//       </div>
//     </div>
//   );

//   const renderRatingStars = (ratingStr) => {
//     const filledStars = ratingStr?.length || 0;
//     return (
//       <div className="flex items-center justify-center gap-1 text-yellow-500 mb-6">
//         {[...Array(5)].map((_, index) =>
//           index < filledStars ? (
//             <FaStar key={index} className="w-4 h-4 sm:w-5 sm:h-5" />
//           ) : (
//             <FaRegStar key={index} className="w-4 h-4 sm:w-5 sm:h-5" />
//           )
//         )}
//       </div>
//     );
//   };

//   const base64Image = technician?.Photo
//     ? `data:image/jpeg;base64,${technician.Photo}`
//     : null;

//   if (loading || !technician) {
//     return (
//       <p className="text-center text-xl text-blue-600 mt-10">
//         ⏳ در حال بارگذاری اطلاعات پروفایل...
//       </p>
//     );
//   }

//   if (error) {
//     return <p className="text-red-500 text-center text-xl mt-10">{error}</p>;
//   }

//   return (
//     <div className="min-h-screen">
//       <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden px-6 py-10">
//         <div className="flex flex-col items-center">
//           <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-blue-300 shadow-md mb-6">
//             {base64Image ? (
//               <img
//                 src={base64Image}
//                 alt="پروفایل"
//                 className="w-full h-full object-cover"
//               />
//             ) : (
//               <div className="flex items-center justify-center w-full h-full bg-gray-200 text-gray-500">
//                 <FaUser size={60} />
//               </div>
//             )}
//           </div>

//           <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-900 mb-2">
//             {technician.FullName}
//           </h1>

//           {/* امتیاز */}
//           {renderRatingStars(technician.Rating) || technician.Rating }
//         </div>

//         {/* اطلاعات */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
//           <InfoCard
//             icon={FaUser}
//             label="نام کامل"
//             value={technician.FullName}
//           />
//           <InfoCard
//             icon={FaPhone}
//             label="شماره تماس"
//             value={technician.PhoneNumber}
//           />
//           <InfoCard
//             icon={FaMapMarkerAlt}
//             label="شهر"
//             value={technician.City?.Name}
//           />
//           <InfoCard
//             icon={FaIdCard}
//             label="کد ملی"
//             value={techInfo.NationalId}
//           />
//           <InfoCard
//             icon={FaCalendarAlt}
//             label="تاریخ تولد"
//             value={
//               techInfo.BirthDate
//                 ? new Date(techInfo.BirthDate).toLocaleDateString("fa-IR")
//                 : "—"
//             }
//           />
//           <InfoCard
//             icon={FaIdCard}
//             label="شماره شناسنامه"
//             value={techInfo.BirthCertificateNumber}
//           />
//           <InfoCard
//             icon={FaMapMarkerAlt}
//             label="محل صدور"
//             value={techInfo.PlaceOfIssuance}
//           />
//           <InfoCard
//             icon={FaGraduationCap}
//             label="تحصیلات"
//             value={techInfo.EducationLevel}
//           />
//           <InfoCard
//             icon={FaMapMarkerAlt}
//             label="محل فعالیت"
//             value={techInfo.PlaceOfActivity}
//           />
//           <InfoCard
//             icon={FaMapMarkerAlt}
//             label="کد پستی"
//             value={techInfo.PostalCode}
//           />
//           <InfoCard
//             icon={FaMapMarkerAlt}
//             label="نشانی محل سکونت"
//             value={technician.Residence}
//           />
//           <InfoCard
//             icon={FaUser}
//             label="یادداشت اضافه"
//             value={techInfo.AdditionalNotes}
//           />
//         </div>
//         {/* مناطق کاری */}
//         {technician.ServiceAreas?.length > 0 && (
//           <div className="mt-12">
//             <h2 className="text-lg font-semibold text-blue-800 mb-4 text-center">
//               مناطق کاری انتخاب‌شده
//             </h2>
//             <div className="flex flex-wrap justify-center gap-3">
//               {technician.ServiceAreas.map((area) => (
//                 <span
//                   key={area.Id}
//                   className="bg-blue-100 text-blue-800 text-sm font-medium px-4 py-1 rounded-full shadow"
//                 >
//                   {area.Name} ({area.CityName})
//                 </span>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Profile;
import React from "react";
import { useSelector } from "react-redux";
import {
  FaUser,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaIdCard,
  FaGraduationCap,
  FaStar,
  FaRegStar,
  FaHome,
  FaMailBulk
} from "react-icons/fa";

const Profile = () => {
  const {
    data: technician,
    loading,
    error,
  } = useSelector((state) => state.profile);
  const user = useSelector((state) => state.auth.user);
  const techInfo = technician?.AdditionalInfo || {};

  const InfoCard = ({ icon: Icon, label, value, isWide = false }) => (
    <div className={`group relative bg-gradient-to-br from-white to-slate-50 rounded-2xl p-5 border border-slate-200/50 hover:border-blue-300/50 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] ${isWide ? 'col-span-full' : ''}`}>
      <div className="flex items-start gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-xl group-hover:from-blue-100 group-hover:to-blue-200 transition-colors duration-300">
          <Icon className="text-blue-600 group-hover:text-blue-700 transition-colors" size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
            {label}
          </p>
          <p className="text-base font-semibold text-slate-800 break-words leading-relaxed">
            {value || "—"}
          </p>
        </div>
      </div>
    </div>
  );

  const renderRatingStars = (ratingStr) => {
    const filledStars = ratingStr?.length || 0;
    return (
      <div className="flex items-center justify-center gap-2 mb-8">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) =>
            index < filledStars ? (
              <FaStar key={index} className="w-5 h-5 text-yellow-400 drop-shadow-sm" />
            ) : (
              <FaRegStar key={index} className="w-5 h-5 text-slate-300" />
            )
          )}
        </div>
        {/* <span className="text-sm text-slate-600 font-medium mr-2">
          ({filledStars}/5)
        </span> */}
      </div>
    );
  };

  const base64Image = technician?.Photo
    ? `data:image/jpeg;base64,${technician.Photo}`
    : null;

  if (loading || !technician) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg font-medium">
            در حال بارگذاری...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center bg-red-50 p-8 rounded-2xl border border-red-200">
          <p className="text-red-600 text-lg font-medium">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 mb-6">
      {/* Header Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900"></div>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative px-4 pt-12 pb-12">
          <div className="max-w-4xl mx-auto text-center">
            {/* Profile Image */}
            <div className="relative inline-block mb-3">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl mx-auto bg-white">
                {base64Image ? (
                  <img
                    src={base64Image}
                    alt="پروفایل"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full bg-slate-100 text-slate-400">
                    <FaUser size={48} />
                  </div>
                )}
              </div>
            </div>

            {/* Name */}
            <h1 className="text-xl md:text-3xl font-bold text-white mb-3 tracking-tight">
              {technician.FullName}
            </h1>

            {/* City */}
            {/* <div className="flex items-center justify-center text-blue-100 mb-6">
              <FaMapMarkerAlt className="mr-2" />
              <span className="font-medium">{technician.City?.Name}</span>
            </div> */}

            {/* Rating */}
            <div className="backdrop-blur-sm rounded-2xl p-4 inline-block">
              {renderRatingStars(technician.Rating)}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative -mt-12 px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          {/* Main Info Cards */}
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-slate-200/50">
            <h2 className="text-xl font-bold text-slate-800 mb-6 text-center">
              اطلاعات اصلی
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoCard
                icon={FaUser}
                label="نام کامل"
                value={technician.FullName}
              />
              <InfoCard
                icon={FaPhone}
                label="شماره تماس"
                value={technician.PhoneNumber}
              />
              <InfoCard
                icon={FaMapMarkerAlt}
                label="شهر"
                value={technician.City?.Name}
              />
              <InfoCard
                icon={FaIdCard}
                label="کد ملی"
                value={techInfo.NationalId}
              />
            </div>
          </div>

          {/* Personal Details */}
          <div className="bg-white rounded-3xl shadow-xl p-6 mb-8 border border-slate-200/50">
            <h2 className="text-xl font-bold text-slate-800 mb-6 text-center">
              اطلاعات شخصی
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoCard
                icon={FaCalendarAlt}
                label="تاریخ تولد"
                value={
                  techInfo.BirthDate
                    ? new Date(techInfo.BirthDate).toLocaleDateString("fa-IR")
                    : "—"
                }
              />
              <InfoCard
                icon={FaIdCard}
                label="شماره شناسنامه"
                value={techInfo.BirthCertificateNumber}
              />
              <InfoCard
                icon={FaMapMarkerAlt}
                label="محل صدور"
                value={techInfo.PlaceOfIssuance}
              />
              <InfoCard
                icon={FaGraduationCap}
                label="تحصیلات"
                value={techInfo.EducationLevel}
              />
            </div>
          </div>

          {/* Work Details */}
          <div className="bg-white rounded-3xl shadow-xl p-6 mb-8 border border-slate-200/50">
            <h2 className="text-xl font-bold text-slate-800 mb-6 text-center">
              اطلاعات کاری
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoCard
                icon={FaMapMarkerAlt}
                label="محل فعالیت"
                value={techInfo.PlaceOfActivity}
              />
              <InfoCard
                icon={FaMailBulk}
                label="کد پستی"
                value={techInfo.PostalCode}
              />
            </div>
            <div className="mt-4">
              <InfoCard
                icon={FaHome}
                label="نشانی محل سکونت"
                value={technician.Residence}
                isWide={true}
              />
            </div>
            {techInfo.AdditionalNotes && (
              <div className="mt-4">
                <InfoCard
                  icon={FaUser}
                  label="یادداشت اضافه"
                  value={techInfo.AdditionalNotes}
                  isWide={true}
                />
              </div>
            )}
          </div>

          {/* Service Areas */}
          {technician.ServiceAreas?.length > 0 && (
            <div className="bg-white rounded-3xl shadow-xl p-6 border border-slate-200/50">
              <h2 className="text-xl font-bold text-slate-800 mb-6 text-center">
                مناطق کاری
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                {technician.ServiceAreas.map((area, index) => (
                  <div
                    key={area.Id}
                    className="group relative"
                    style={{
                      animationDelay: `${index * 100}ms`
                    }}
                  >
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-default">
                      <span className="font-medium text-sm">
                        {area.Name}
                      </span>
                      <span className="text-blue-100 text-xs mr-2">
                        ({area.CityName})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;