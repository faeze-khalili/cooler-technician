import React, { useState, useEffect } from "react";
import Button from "../button/ButtonCom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useForm, Controller } from "react-hook-form";

// ساختن schema اعتبارسنجی با yup


const AddServices = ({ onNext, onPrevious, formData, updateFormData }) => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
  });

  const [coolerServices, setCoolerServices] = useState({});

  useEffect(() => {
    console.log("✅ formData.coolerSelection:", formData.coolerSelection);
    if (!formData?.coolerSelection) return;

    const result = {};
    formData.coolerSelection.forEach((userCooler) => {
      if (Array.isArray(userCooler.selectedServices)) {
        result[userCooler.Id] = userCooler.selectedServices.map((service) => ({
          ServiceId: service.Id,
          Title: service.Title,
          Price: service.Price,
          Selected: service.IsAutoAdd ? 1 : 0, // پیش‌فرض برای انتخاب خودکار
        }));
      }
    });

    console.log("✅ initial coolerServices state:", result);
    setCoolerServices(result);
  }, [formData]);

  const handleServiceChange = (coolerId, serviceId, checked) => {
    setCoolerServices((prev) => {
      const updated = [...(prev[coolerId] || [])].map((s) =>
        s.ServiceId === serviceId ? { ...s, Selected: checked ? 1 : 0 } : s
      );
      return {
        ...prev,
        [coolerId]: updated,
      };
    });
  };

  const onSubmit = () => {
    console.log("🚀 Final coolerServices:", coolerServices);
  
    const updatedCoolerSelection = formData.coolerSelection.map((cooler) => {
      const selected = coolerServices[cooler.Id]?.filter((s) => s.Selected === 1) || [];
      return {
        ...cooler,
        selectedServices: selected, // به‌روزرسانی فقط با خدمات انتخاب‌شده
      };
    });
  
    // بررسی اینکه حداقل یک خدمت انتخاب شده باشد
    const totalServicesSelected = updatedCoolerSelection.reduce(
      (acc, cooler) => acc + (cooler.selectedServices?.length || 0),
      0
    );
  
    // if (totalServicesSelected === 0) {
    //   alert("حداقل باید یک خدمت برای حداقل یک کولر انتخاب شود.");
    //   return;
    // }
  
    updateFormData({
      ...formData,
      coolerSelection: updatedCoolerSelection,
    });
  
    onNext();
  };
  

  return (
    <div className="p-4 bg-white max-w-lg mx-auto shadow-md flex flex-col h-screen">
      <div className="flex-grow overflow-y-auto">
        <h2 className="font-semibold text-lg mb-4">
          خدمات اضافی برای کولرهای انتخاب‌شده
        </h2>

        {formData.coolerSelection.map((cooler) => {
          const services = cooler.selectedServices || [];
          return (
            <div key={cooler.Id} className="mb-4 border p-3 rounded">
              <p className="font-medium text-sm text-blue-600 mb-2">
                خدمات مربوط به کولر شماره {cooler.Id} ({cooler.Model})
              </p>
              {services.map((service) => {
                const isSelected =
                  coolerServices[cooler.Id]?.find(
                    (s) => s.ServiceId === service.Id
                  )?.Selected === 1;

                return (
                  <label
                    key={service.Id}
                    className="flex items-center gap-2 mb-1 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) =>
                        handleServiceChange(
                          cooler.Id,
                          service.Id,
                          e.target.checked
                        )
                      }
                    />
                    <span>
                      {service.Title || "خدمت بدون عنوان"} -{" "}
                      {Number(service.Price).toLocaleString()} تومان
                    </span>
                  </label>
                );
              })}
            </div>
          );
        })}
        {/* نمایش خطاها */}
        {errors.services && (
          <p className="text-red-500 text-sm mt-2">{errors.services.message}</p>
        )}
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg p-4 bg-white flex flex-col gap-3">
        <Button
          type="submit"
          onClick={handleSubmit(onSubmit)}
          className="rounded w-full"
        >
          مرحله بعدی <FaArrowLeft />
        </Button>
        <a
          onClick={onPrevious}
          role="button"
          className="rounded w-full text-gray-500 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
        >
          <FaArrowRight />
          مرحله قبل
        </a>
      </div>
    </div>
  );
};

export default AddServices;
