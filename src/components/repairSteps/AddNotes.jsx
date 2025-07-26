import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { toast } from "react-toastify";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";

// آیکن ها
import RoofIcon from "../../assets/icons/Flat-Access.svg";
import LadderIcon from "../../assets/icons/Hard-Access.svg";
import HighIcon from "../../assets/icons/On-Roof.svg";
import AccessIcon from "../../assets/icons/Roof-Key.svg";

// سوالات
const surveyOptions = [
  { name: "isHigh", label: "دسترسی مناسبی به موتور کولر وجود ندارد؟ (توضیح دهید)", icon: HighIcon },
 // { name: "needsLadder", label: "نیاز به نردبان دارد؟", icon: LadderIcon },
 // { name: "onRoof", label: "کولر روی پشت‌بام است؟", icon: RoofIcon },
 // { name: "roofAccess", label: "دسترسی به پشت‌بام دارید؟", icon: AccessIcon },
];

// اعتبارسنجی فرم
const schema = yup.object().shape({
  isHigh: yup.boolean(),
  needsLadder: yup.boolean(),
  onRoof: yup.boolean(),
  roofAccess: yup.boolean(),
  notes: yup
    .string()
    .max(500, "توضیحات نباید بیشتر از 500 کاراکتر باشد.")
});

const AddNotes = ({ onNext, onPrevious, formData, updateFormData }) => {
  const {
    handleSubmit,
    register,
    watch,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      isHigh: formData.isHigh || false,
      needsLadder: formData.needsLadder || false,
      onRoof: formData.onRoof || false,
      roofAccess: formData.roofAccess || false,
    },
  });

  const [notes, setNotes] = useState(formData?.Notes || "");
  const values = watch();

  useEffect(() => {
    const selectedOptions = [];
    
    if (values.isHigh) selectedOptions.push("دسترسی مناسبی به موتور کولر وجود ندارد");
    if (values.needsLadder) selectedOptions.push("نیاز به نردبان دارد");
    if (values.onRoof) selectedOptions.push("کولر روی پشت‌بام است");
    if (values.roofAccess) selectedOptions.push("دسترسی به پشت‌بام وجود دارد");
    
    // فقط گزینه‌های انتخاب شده رو نمایش بده
    const newNote = selectedOptions.join("، ");
    setNotes(newNote);
  }, [values.isHigh, values.needsLadder, values.onRoof, values.roofAccess]);


  useEffect(() => {
    if (errors.notes?.message) {
      showToastOnce(errors.notes.message, "error", TOAST_IDS.ERROR);
    }
  }, [errors.notes]);

  const onSubmit = (data) => {
    console.log("🚀 sending data to next step:", { ...data, notes });
    
    // فقط یادداشت نهایی رو ذخیره کن
    updateFormData({
      ...formData,
      Notes: notes,
    });
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-2xl mx-auto shadow-md min-h-screen pb-10 flex flex-col">
      <div className="flex-grow overflow-y-auto">
        <h3 className="text-base font-semibold text-right mb-6 text-blue-900">
          لطفاً اطلاعات زیر را برای نصب تکمیل کنید:
        </h3>

        {/* گزینه‌ها */}
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mb-6">
          {surveyOptions.map(({ name, label, icon }, idx) => {
            const isChecked = values[name];
            return (
              <label
                key={idx}
                className={`flex items-center gap-3 p-2 border rounded-md cursor-pointer transition-all ${
                  isChecked
                    ? "border-primary-blue bg-blue-50 text-primary-blue"
                    : "border-gray-300 text-gray-700 hover:bg-blue-50"
                }`}
              >
                {/* آیکن */}
                <div className="w-6 h-6 flex-shrink-0">
                  <img
                    src={icon}
                    alt={label}
                    className={`w-full h-full object-contain transition-all ${
                      isChecked
                        ? "filter invert-19 sepia-92 saturate-748 hue-rotate-175 brightness-93 contrast-90"
                        : "opacity-60"
                    }`}
                  />
                </div>

                {/* متن سوال */}
                <span className="flex-grow text-xs font-medium">{label}</span>

                {/* چک‌باکس */}
                <input
                  type="checkbox"
                  {...register(name)}
                  className="form-checkbox h-4 w-4 text-primary-blue rounded focus:ring-primary-blue"
                />
              </label>
            );
          })}
        </div>

        {/* بخش یادداشت */}
        <div className="mb-6">
          <h4 className="text-blue-900 text-base font-medium mb-3">
توضیحات تکمیلی:
          </h4>
          <p className="text-sm text-gray-600 mb-3">
هر توضیحی که به نصاب جهت ارائه خدمات بهتر کمک می کند را در این کادر یادداشت کنید.          </p>
          
          <textarea
            {...register("notes")}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows="4"
            className={`w-full p-3 border ${errors.notes ? "border-red-500" : "border-primary-blue"} rounded-md resize-none`}
            placeholder="توضیحات شما مستقیماً به نصاب منتقل می شود."
          />
          <div className="text-xs text-gray-500 mt-1">
            {notes.length}/500 کاراکتر
          </div>
        </div>
      </div>

      {/* دکمه های مرحله قبل و بعد */}
      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-xl p-4 bg-white flex flex-col gap-3 border-t">
        <Button onClick={handleSubmit(onSubmit)} className="w-full rounded-lg py-3 text-base">
          مرحله بعدی <FaArrowLeft />
        </Button>
        <a
          onClick={onPrevious}
          role="button"
          className="rounded-lg w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm mt-1"
        >
          <FaArrowRight />
          مرحله قبل
        </a>
      </div>
    </div>
  );
};

export default AddNotes;