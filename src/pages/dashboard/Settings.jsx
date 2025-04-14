import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form } from "formik";
import { Input, FileInput } from "./FormikInput";
import {
  fetchTechnicianProfile,
  updateTechnician,
} from "../../redux/slices/profileSlice";
import { validationSchema } from "./validationSchema";
import FormikDatePicker from "../../components/registerStep/FormikDatePicker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SelectInput from "./SelectInput";
const Settings = () => {
  const dispatch = useDispatch();
  const { data: user, loading, error } = useSelector((state) => state.profile);
  const [initialValues, setInitialValues] = useState(null);
  const [successMessage, setSuccessMessage] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token && !user) {
      dispatch(fetchTechnicianProfile(token));
    }
  }, [dispatch, user]);

  useEffect(() => {
    if (user) {
      setInitialValues({
        fullName: user.fullName || "",
        phone: user.phone || "",
        cityId: user.cityId || 0,
        privatePhoneNumber: user.privatePhoneNumber || "",
        photo: user.photo || null,
        technicianInfo: {
          nationalId: user.technicianInfo?.nationalId || "",
          birthCertificateNumber:
            user.technicianInfo?.birthCertificateNumber || "",
          placeOfIssuance: user.technicianInfo?.placeOfIssuance || "",
          postalCode: user.technicianInfo?.postalCode || "",
          placeOfActivity: user.technicianInfo?.placeOfActivity || "",
          residence: user.technicianInfo?.residence || "",
          educationLevel: user.technicianInfo?.educationLevel || "",
          birthDate: user.technicianInfo?.birthDate
            ? new DateObject({
                date: user.technicianInfo.birthDate,
                format: "YYYY-MM-DD",
                calendar: persian,
              })
            : null,
          additionalNotes: user.technicianInfo?.additionalNotes || "",
        },
      });
    }
  }, [user]);

  if (loading || !initialValues) return <p>در حال بارگذاری...</p>;
  if (error) return <p>خطا در دریافت اطلاعات: {error}</p>;

  return (
    <div className="min-h-screen bg-blue-50 shadow-xl py-10 px-4 flex justify-center">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        validateOnBlur
        validateOnChange
        enableReinitialize
        onSubmit={async (values, { setSubmitting }) => {
          console.log("Submitting values:", values);
          const formatDate = (dateStr) => {
            try {
              const date = new Date(dateStr);
              return date.toISOString();
            } catch {
              return null;
            }
          };

          let photoValue = values.photo;

          if (photoValue && typeof photoValue !== "string") {
            const toBase64 = (file) =>
              new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => {
                  const base64 = reader.result.split(",")[1]; // فقط محتوا
                  resolve(base64);
                };
                reader.onerror = (error) => reject(error);
              });

            photoValue = await toBase64(photoValue);
          }

          const payload = {
            FullName: values.fullName,
            Phone: values.phone,
            CityId: values.cityId,
            PrivatePhoneNumber: values.privatePhoneNumber,
            Photo: photoValue,
            TechnicianInfo: {
              ...values.technicianInfo,
              BirthDate: values.technicianInfo.birthDate || null,
            },
          };

          const resultAction = await dispatch(updateTechnician(payload));

          if (updateTechnician.fulfilled.match(resultAction)) {
            toast.success("✅ اطلاعات با موفقیت ذخیره شد!");
            setSuccessMessage(true);
            setTimeout(() => {
              setSuccessMessage(false);
              setSubmitting(false);
            }, 3000);
          } else {
            // ارور اومده از backend
            const errorMessage = resultAction.payload || "خطای نامشخصی رخ داد.";
            toast.error(errorMessage); // ← فرض می‌کنیم toast از react-toastify استفاده می‌کنی
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="bg-white shadow-md rounded-xl p-8 w-full max-w-3xl">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">
              ویرایش پروفایل تکنسین
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input name="fullName" label="نام کامل" />
              <Input name="phone" label="شماره موبایل" />
              <Input name="privatePhoneNumber" label="شماره خصوصی" />
              <Input name="cityId" label="کد شهر(تهران=1)" type="number" />
              <FileInput name="photo" label="آپلود عکس" />
            </div>

            <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-2">
              اطلاعات تکمیلی
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                ["nationalId", "کد ملی"],
                ["birthCertificateNumber", "شماره شناسنامه"],
                ["placeOfIssuance", "محل صدور"],
                ["postalCode", "کد پستی"],
                // ["placeOfActivity", "محل فعالیت"],
                ["residence", "محل سکونت"],
                ["educationLevel", "تحصیلات"],
                ["additionalNotes", "یادداشت اضافی"],
              ].map(([field, label]) => (
                <Input
                  key={field}
                  name={`technicianInfo.${field}`}
                  label={label}
                />
              ))}
              <SelectInput
                name="technicianInfo.placeOfActivity"
                label="محل فعالیت"
                options={[{ label: "تهران", value: "تهران" }]}
              />
              {/* تاریخ تولد جدا رندر میشه چون ساختارش فرق داره */}
              <FormikDatePicker
                name="technicianInfo.birthDate"
                label="تاریخ تولد"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-6 bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
            >
              {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
            </button>

            {successMessage && (
              <p className="text-green-600 text-center mt-4">
                ✅ اطلاعات با موفقیت ذخیره شد!
              </p>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Settings;
