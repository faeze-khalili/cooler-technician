import React, { useEffect, useState } from "react";
import Button from "../button/ButtonCom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaLock,
  FaPlus,
  FaMinus,
} from "react-icons/fa";
import { MdBuild } from "react-icons/md";
import { toast } from "react-toastify"; // فرض کرده‌ام که از react-toastify استفاده می‌کنید

const AddServices = ({ onNext, onPrevious, formData, updateFormData }) => {
  const [coolerServices, setCoolerServices] = useState({});
  const MAX_QUANTITY = 5; // حداکثر تعداد مجاز برای هر سرویس



  useEffect(() => {
    if (!formData?.coolerSelection) return;

    const initialServices = {};
    formData.coolerSelection.forEach((cooler) => {
      if (cooler.selectedServices) {
        // کپی عمیق از سرویس‌های موجود
        initialServices[cooler.Id] = cooler.selectedServices.map((service) => ({
          ServiceId: service.Id,
          Title: service.Title,
          Price: service.Price,
          Selected: service.Selected || 0,
          IsAutoAdd: service.IsAutoAdd || false,
          Quantity:
            service.Quantity || (service.IsAutoAdd ? cooler.count || 1 : 0),
        }));
      } else {
        initialServices[cooler.Id] = [];
      }
    });

    console.log("Initial services state:", initialServices);
    setCoolerServices(initialServices);
  }, [formData]);

  const handleServiceChange = (coolerId, serviceId, isChecked) => {
    setCoolerServices((prev) => {
      const newState = { ...prev };

      newState[coolerId] = newState[coolerId].map((service) => {
        if (service.ServiceId === serviceId && !service.IsAutoAdd) {
          return {
            ...service,
            Selected: isChecked ? 1 : 0,
            Quantity: isChecked ? 1 : 0,
          };
        }
        return service;
      });

      return newState;
    });
  };

  const handleQuantityChange = (coolerId, serviceId, change) => {
    setCoolerServices((prev) => {
      const newState = { ...prev };

      newState[coolerId] = newState[coolerId].map((service) => {
        if (service.ServiceId === serviceId && !service.IsAutoAdd) {
          const currentQuantity = service.Quantity || 0;
          const newQuantity = Math.max(0, currentQuantity + change);

          // بررسی حداکثر تعداد مجاز
          if (newQuantity > MAX_QUANTITY) {
            toast.error(
              `حداکثر تعداد مجاز برای هر سرویس ${MAX_QUANTITY} عدد می‌باشد`
            );
            return service; // تغییری اعمال نشود
          }

          return {
            ...service,
            Quantity: newQuantity,
            Selected: newQuantity > 0 ? 1 : 0,
          };
        }
        return service;
      });

      return newState;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedCoolers = formData.coolerSelection.map((cooler) => {
      const services = coolerServices[cooler.Id] || [];

      return {
        ...cooler,
        selectedServices: services, // همه سرویس‌ها رو ذخیره می‌کنیم
      };
    });

    const apiFormData = {
      ...formData,
      coolerSelection: updatedCoolers,
    };

    updateFormData(apiFormData);
    onNext();
  };

  // تابع کمکی برای گرفتن سرویس مشخص
  const getService = (coolerId, serviceId) => {
    const services = coolerServices[coolerId] || [];
    return services.find((s) => s.ServiceId === serviceId);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white max-w-2xl mx-auto shadow-md flex flex-col min-h-screen pb-10"
    >
      <div className="flex-grow overflow-y-auto">
        <h2 className="text-sm sm:text-base lg:text-lg text-blue-900 mb-4">
          خدمات جانبی برای موتور کولرهای انتخاب‌شده
        </h2>

        {formData.coolerSelection.map((cooler) => (
          <div key={cooler.Id} className="mb-4 border p-3 rounded bg-blue-50">
            <p className="text-sm text-primary-blue mb-2">
              خدمات مربوط به موتور کولر شماره {cooler.Id} ({cooler.Title}) -
              تعداد: {cooler.count || 1}
            </p>

            {coolerServices[cooler.Id]?.map((service) => {
              const serviceKey = `${cooler.Id}-${service.ServiceId}`;

              return service.IsAutoAdd ? (
                // 🔒 آیتم قفل‌شده (فقط تعداد نمایش داده می‌شود)
                <div
                  key={serviceKey}
                  className="flex items-center gap-2 mb-2 p-2 bg-gray-100 rounded border opacity-70"
                >
                  <FaLock className="text-gray-600 text-lg" />
                  <span className="flex-grow text-sm text-gray-700">
                    {service.Title || "خدمت بدون عنوان"} -{" "}
                    {Number(service.Price).toLocaleString()} ریال
                  </span>
                  {/* فقط تعداد نمایش داده می‌شود بدون دکمه‌های کنترل */}
                  <div className="flex items-center">
                    <span className="px-3 py-1 bg-gray-200 rounded text-sm font-medium text-gray-600">
                      تعداد: {service.Quantity || cooler.count || 1}
                    </span>
                  </div>
                </div>
              ) : (
                // ✅ آیتم معمولی قابل انتخاب
                // ✅ آیتم قابل انتخاب بدون تیک checkbox
                <div
                  key={serviceKey}
                  className="flex items-center gap-2 mb-2 p-2 border rounded hover:bg-gray-50 transition-colors"
                >
                  {/* عنوان و قیمت سرویس */}
                  <div className="flex flex-col flex-grow">
                    <span className="text-sm text-gray-700 mb-1">
                      {service.Title || "خدمت بدون عنوان"} -{" "}
                      {Number(service.Price).toLocaleString()} ریال
                    </span>

                    <div className="flex items-center gap-2">
                      <MdBuild
                        className={`text-xl ${
                          service.Quantity > 0
                            ? "text-sky-500"
                            : "text-gray-300"
                        }`}
                      />
                      <span className="text-xs text-gray-500">
                        {service.Quantity > 0 ? "انتخاب شده" : "غیرفعال"}
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mr-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleQuantityChange(cooler.Id, service.ServiceId, -1)
                      }
                      className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                      disabled={service.Quantity <= 0}
                    >
                      <FaMinus className="text-xs" />
                    </button>
                    <span className="w-8 text-center font-medium text-sm">
                      {service.Quantity || 0}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleQuantityChange(cooler.Id, service.ServiceId, 1)
                      }
                      className={`w-8 h-8 rounded-full text-white flex items-center justify-center transition-colors ${
                        service.Quantity >= MAX_QUANTITY
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-blue-900 hover:bg-blue-600"
                      }`}
                      disabled={service.Quantity >= MAX_QUANTITY || service.Quantity >= cooler.count}
                    >
                      <FaPlus className="text-xs" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-xl p-4 bg-white flex flex-col gap-3">
        <Button type="submit" className="rounded w-full">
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
    </form>
  );
};

export default AddServices;
