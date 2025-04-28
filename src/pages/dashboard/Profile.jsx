import { useSelector } from "react-redux";
import { useEffect } from "react";
import { FaUser, FaPhone, FaMapMarkerAlt, FaCalendarAlt, FaIdCard, FaGraduationCap } from "react-icons/fa";

const Profile = () => {
  const { data: technician, loading, error } = useSelector((state) => state.profile);
  const user = useSelector((state) => state.auth.user);

  const InfoCard = ({ icon: Icon, label, value }) => (
    <div className="bg-white shadow rounded-lg p-4 flex items-start gap-4">
      <Icon className="text-blue-500 mt-1" size={20} />
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-base font-semibold text-blue-900 break-words">{value || "—"}</p>
      </div>
    </div>
  );

  const renderServiceAreas = () => {
    if (!technician?.ServiceAreas?.length) return "—";
    return (
      <div className="flex flex-wrap gap-2">
        {technician.ServiceAreas.map((area) => (
          <span
            key={area.Id}
            className={`px-3 py-1 text-xs rounded-full font-medium text-white ${
              area.ApprovalStatus === "Approved" ? "bg-green-500" : "bg-yellow-500"
            }`}
          >
            {area.Name}
          </span>
        ))}
      </div>
    );
  };

  const base64Image = technician?.Photo ? `data:image/jpeg;base64,${technician.Photo}` : null;

  if (loading) return <p className="text-center text-xl text-blue-600 mt-10">⏳ در حال بارگذاری...</p>;
  if (error) return <p className="text-red-500 text-center text-xl mt-10">{error}</p>;

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 px-4 py-4">
      <h1 className="text-2xl font-bold text-blue-900 mb-10 text-center">
        پروفایل تکنسین {technician?.FullName}
      </h1>

      {/* تصویر پروفایل */}
      <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-secondary shadow-lg mb-8">
        {base64Image ? (
          <img src={base64Image} alt="پروفایل" className="w-full h-full object-cover" />
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-gray-300 text-gray-600">
            <FaUser size={60} />
          </div>
        )}
      </div>

      {/* اطلاعات */}
      {technician && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl w-full">
          <InfoCard icon={FaUser} label="نام کامل" value={technician.FullName} />
          <InfoCard icon={FaPhone} label="شماره تماس" value={technician.PhoneNumber} />
          <InfoCard icon={FaMapMarkerAlt} label="شهر" value={technician.City?.Name} />
          <InfoCard icon={FaIdCard} label="کد ملی" value={technician.TechnicianInfo?.NationalId} />
          <InfoCard icon={FaCalendarAlt} label="تاریخ تولد" value={new Date(technician.TechnicianInfo?.BirthDate).toLocaleDateString('fa-IR')} />
          <InfoCard icon={FaIdCard} label="شماره شناسنامه" value={technician.TechnicianInfo?.BirthCertificateNumber} />
          <InfoCard icon={FaMapMarkerAlt} label="محل صدور" value={technician.TechnicianInfo?.PlaceOfIssuance} />
          <InfoCard icon={FaGraduationCap} label="تحصیلات" value={technician.TechnicianInfo?.EducationLevel} />
          <InfoCard icon={FaMapMarkerAlt} label="محل فعالیت" value={technician.TechnicianInfo?.PlaceOfActivity} />
          <InfoCard icon={FaMapMarkerAlt} label="کد پستی" value={technician.TechnicianInfo?.PostalCode} />
          <InfoCard icon={FaMapMarkerAlt} label="نشانی محل سکونت" value={technician.TechnicianInfo?.Residence} />
          <InfoCard icon={FaUser} label="یادداشت اضافه" value={technician.TechnicianInfo?.AdditionalNotes} />
          <InfoCard icon={FaUser} label="درخواست‌های فعال" value={technician.ActiveRequestCount} />
          <InfoCard icon={FaUser} label="درخواست‌های تکمیل‌شده" value={technician.TotalCompletedRequests} />
          <InfoCard icon={FaUser} label="موجودی انبار" value={technician.AvailableInventoryCount} />
          <div className="bg-white shadow rounded-lg p-4 col-span-full">
            <p className="text-sm text-gray-500 mb-2">مناطق کاری</p>
            {renderServiceAreas()}
            <p>سبز تائید شده زرد در انتطار تائید</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
