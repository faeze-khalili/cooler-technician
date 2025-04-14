import * as Yup from "yup";

export const validationSchema = Yup.object({
  fullName: Yup.string()
    .matches(/^[\u0600-\u06FF\s]+$/, "فقط حروف فارسی مجاز است")
    .required("نام کامل الزامی است"),
  phone: Yup.string()
    .matches(/^09\d{9}$/, "شماره باید با 09 شروع شده و 11 رقم باشد")
    .required("شماره موبایل الزامی است"),
  privatePhoneNumber: Yup.string()
    .matches(/^09\d{9}$/, "شماره خصوصی معتبر نیست")
    .required("شماره خصوصی الزامی است"),
  cityId: Yup.number()
    .oneOf([1], "فقط تهران قابل انتخاب است")
    .required("کد شهر الزامی است"),

  photo: Yup.mixed().required("آپلود عکس الزامی است"),
  technicianInfo: Yup.object({
    nationalId: Yup.string()
      .matches(/^\d{10}$/, "کد ملی باید ۱۰ رقم باشد")
      .required("کد ملی الزامی است"),
    postalCode: Yup.string()
      .matches(/^\d{10}$/, "کد پستی باید ۱۰ رقم باشد")
      .nullable(),
    // birthDate: Yup.string()
    //   .matches(/^\d{4}-\d{2}-\d{2}$/, "فرمت باید به صورت YYYY-MM-DD باشد")
    //   .nullable(),
    birthCertificateNumber: Yup.string()
      .matches(/^\d+$/, "شماره شناسنامه باید فقط شامل اعداد باشد")
      .required("شماره شناسنامه الزامی است"),
    placeOfIssuance: Yup.string().nullable(),
    placeOfActivity: Yup.string().nullable(),
    residence: Yup.string().nullable(),
    educationLevel: Yup.string().required("تحصیلات الزامی است"),
    birthDate: Yup.date().required("تاریخ تولد الزامی است"),
    additionalNotes: Yup.string().nullable(),
    placeOfActivity: Yup.string()
      .oneOf(["تهران"], "فقط تهران قابل انتخاب است")
      .required("محل فعالیت الزامی است"),
  }),
});
