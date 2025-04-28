import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../button/ButtonCom";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

// آیکن ها
import RoofIcon from "../../assets/icons/Flat-Access.svg";
import LadderIcon from "../../assets/icons/Hard-Access.svg";
import HighIcon from "../../assets/icons/On-Roof.svg";
import AccessIcon from "../../assets/icons/Roof-Key.svg";

// سوالات
const surveyOptions = [
  { name: "isHigh", label: "کولر در ارتفاع است؟", icon: HighIcon },
  { name: "needsLadder", label: "نیاز به نردبان دارد؟", icon: LadderIcon },
  { name: "onRoof", label: "کولر روی پشت‌بام است؟", icon: RoofIcon },
  { name: "roofAccess", label: "دسترسی به پشت‌بام دارید؟", icon: AccessIcon },
];

// اعتبارسنجی فرم
const schema = yup.object().shape({
  isHigh: yup.boolean(),
  needsLadder: yup.boolean(),
  onRoof: yup.boolean(),
  roofAccess: yup.boolean(),
});

const InstallationSurvey = ({ onNext, onPrevious, formData, updateFormData }) => {
  const {
    handleSubmit,
    register,
    watch,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      isHigh: formData.isHigh || false,
      needsLadder: formData.needsLadder || false,
      onRoof: formData.onRoof || false,
      roofAccess: formData.roofAccess || false,
    },
  });

  const values = watch();

  const onSubmit = (data) => {
    updateFormData("isHigh", data.isHigh);
    updateFormData("needsLadder", data.needsLadder);
    updateFormData("onRoof", data.onRoof);
    updateFormData("roofAccess", data.roofAccess);
    onNext();
  };

  return (
    <div className="p-4 bg-white max-w-xl mx-auto shadow-md h-screen flex flex-col">
      <div className="flex-grow overflow-y-auto">
        <h3 className="text-base font-semibold text-right mb-6 text-blue-900">
          لطفاً اطلاعات زیر را برای نصب تکمیل کنید:
        </h3>

        {/* گزینه‌ها */}
        <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
          {surveyOptions.map(({ name, label, icon }, idx) => {
            const isChecked = values[name];
            return (
              <label
                key={idx}
                className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
                  isChecked
                    ? "border-primary-blue bg-blue-50 text-primary-blue"
                    : "border-gray-300 text-gray-700 hover:bg-blue-50"
                }`}
              >
                {/* آیکن */}
                <div className="w-12 h-12 flex-shrink-0">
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
                <span className="flex-grow text-sm font-medium">{label}</span>

                {/* چک‌باکس */}
                <input
                  type="checkbox"
                  {...register(name)}
                  className="form-checkbox h-5 w-5 text-primary-blue rounded focus:ring-primary-blue"
                />
              </label>
            );
          })}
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

export default InstallationSurvey;
