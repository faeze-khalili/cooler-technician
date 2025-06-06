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
} from "react-icons/fa";

const Profile = () => {
  const {
    data: technician,
    loading,
    error,
  } = useSelector((state) => state.profile);
  const user = useSelector((state) => state.auth.user);
  const techInfo = technician?.AdditionalInfo || {};

  const InfoCard = ({ icon: Icon, label, value }) => (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-5 flex items-start gap-4 transition-all hover:shadow-lg">
      <div className="bg-blue-100 p-2 rounded-full">
        <Icon className="text-blue-600" size={20} />
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm sm:text-base font-semibold text-blue-900 break-words">
          {value || "—"}
        </p>
      </div>
    </div>
  );

  const renderRatingStars = (ratingStr) => {
    const filledStars = ratingStr?.length || 0;
    return (
      <div className="flex items-center justify-center gap-1 text-yellow-500 mb-6">
        {[...Array(5)].map((_, index) =>
          index < filledStars ? (
            <FaStar key={index} className="w-4 h-4 sm:w-5 sm:h-5" />
          ) : (
            <FaRegStar key={index} className="w-4 h-4 sm:w-5 sm:h-5" />
          )
        )}
        <span className="ml-2 text-gray-600 text-sm">{ratingStr}</span>
      </div>
    );
  };

  const base64Image = technician?.Photo
    ? `data:image/jpeg;base64,${technician.Photo}`
    : null;

  if (loading || !technician) {
    return (
      <p className="text-center text-xl text-blue-600 mt-10">
        ⏳ در حال بارگذاری اطلاعات پروفایل...
      </p>
    );
  }

  if (error) {
    return <p className="text-red-500 text-center text-xl mt-10">{error}</p>;
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden px-6 py-10">
        <div className="flex flex-col items-center">
          <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-blue-300 shadow-md mb-6">
            {base64Image ? (
              <img
                src={base64Image}
                alt="پروفایل"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full bg-gray-200 text-gray-500">
                <FaUser size={60} />
              </div>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-900 mb-2">
            {technician.FullName}
          </h1>

          {/* امتیاز */}
          {technician.Rating && renderRatingStars(technician.Rating)}
        </div>

        {/* اطلاعات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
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
          <InfoCard
            icon={FaMapMarkerAlt}
            label="محل فعالیت"
            value={techInfo.PlaceOfActivity}
          />
          <InfoCard
            icon={FaMapMarkerAlt}
            label="کد پستی"
            value={techInfo.PostalCode}
          />
          <InfoCard
            icon={FaMapMarkerAlt}
            label="نشانی محل سکونت"
            value={technician.Residence}
          />
          <InfoCard
            icon={FaUser}
            label="یادداشت اضافه"
            value={techInfo.AdditionalNotes}
          />
        </div>
        {/* مناطق کاری */}
        {technician.ServiceAreas?.length > 0 && (
          <div className="mt-12">
            <h2 className="text-lg font-semibold text-blue-800 mb-4 text-center">
              مناطق کاری انتخاب‌شده
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {technician.ServiceAreas.map((area) => (
                <span
                  key={area.Id}
                  className="bg-blue-100 text-blue-800 text-sm font-medium px-4 py-1 rounded-full shadow"
                >
                  {area.Name} ({area.CityName})
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
