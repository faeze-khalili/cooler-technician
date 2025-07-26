import React, { useState } from "react";
import {
  FaMoneyBillWave,
  FaTools,
  FaShippingFast,
  FaPlus,
  FaMinus,
  FaWrench,
  FaSnowflake,
} from "react-icons/fa";
import { MdOutlineMiscellaneousServices } from "react-icons/md";
import { BsHammer } from "react-icons/bs";

const PaymentSummary = ({ coolers }) => {
  const [coolerQuantities, setCoolerQuantities] = useState({});
  const [serviceQuantities, setServiceQuantities] = useState({});

  const updateCoolerQuantity = (id, change) => {
    setCoolerQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + change),
    }));
  };

  const updateServiceQuantity = (coolerId, serviceId, change) => {
    const coolerCount = coolerQuantities[coolerId] || 0;
    const serviceKey = `${coolerId}_${serviceId}`;
    
    setServiceQuantities((prev) => {
      const currentCount = prev[serviceKey] || 0;
      const newCount = Math.max(0, Math.min(coolerCount, currentCount + change));
      return {
        ...prev,
        [serviceKey]: newCount,
      };
    });
  };

  const totalMotorCost = coolers.reduce((acc, cooler) => {
    const count = coolerQuantities[cooler.Id] || 0;
    return acc + count * cooler.Price;
  }, 0);

  const totalAutoServiceCost = coolers.reduce((acc, cooler) => {
    const count = coolerQuantities[cooler.Id] || 0;
    const autoServices = cooler.RelatedServices?.filter((s) => s.IsAutoAdd) || [];
    const autoServiceCost = autoServices.reduce((sAcc, s) => sAcc + s.Price, 0);
    return acc + count * autoServiceCost;
  }, 0);

  const totalManualServiceCost = coolers.reduce((acc, cooler) => {
    const manualServices = cooler.RelatedServices?.filter((s) => !s.IsAutoAdd) || [];
    return acc + manualServices.reduce((sAcc, service) => {
      const serviceKey = `${cooler.Id}_${service.Id}`;
      const serviceCount = serviceQuantities[serviceKey] || 0;
      return sAcc + serviceCount * service.Price;
    }, 0);
  }, 0);

  const totalCost = totalMotorCost + totalAutoServiceCost + totalManualServiceCost;

  return (
    <div className="max-w-3xl w-full p-6 font-vazir mb-8 bg-white rounded-2xl shadow-xl">
      <div className="space-y-6">
        {coolers.map((cooler) => {
          const coolerCount = coolerQuantities[cooler.Id] || 0;
          const autoServices = cooler.RelatedServices?.filter((s) => s.IsAutoAdd) || [];
          const manualServices = cooler.RelatedServices?.filter((s) => !s.IsAutoAdd) || [];
          const autoServiceCost = autoServices.reduce((sAcc, s) => sAcc + s.Price, 0);
          
          return (
            <div
              key={cooler.Id}
              className="bg-blue-50 border border-blue-200 p-4 rounded-xl shadow-md"
            >
              {/* کولر اصلی */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
                <div className="space-y-1">
                  <h3 className="text-blue-900 font-semibold text-sm flex items-center gap-2">
                    <FaSnowflake className="text-blue-400" />
                    {cooler.Title}
                  </h3>
                  <p className="text-xs text-gray-600">
                    <FaMoneyBillWave className="inline ml-1 text-secondary" />
                    قیمت: {cooler.Price.toLocaleString()} ریال
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateCoolerQuantity(cooler.Id, -1)}
                    className="w-6 h-6 flex items-center justify-center bg-secondary hover:bg-primary-blue text-white rounded-full shadow-lg transition-transform hover:scale-110"
                  >
                    <FaMinus />
                  </button>

                  <span className="text-xl font-bold text-blue-800 min-w-[30px] text-center">
                    {coolerCount}
                  </span>

                  <button
                    onClick={() => updateCoolerQuantity(cooler.Id, 1)}
                    className="w-6 h-6 flex items-center justify-center bg-primary-blue hover:bg text-white rounded-full shadow-lg transition-transform hover:scale-110"
                  >
                    <FaPlus />
                  </button>
                </div>
              </div>

              {/* سرویس‌های خودکار */}
              {autoServices.length > 0 && (
                <div className="bg-green-50 border border-green-200 p-3 rounded-lg mb-3">
                  <h4 className="text-green-800 font-semibold text-xs mb-2 flex items-center gap-2">
                    <FaWrench className="text-green-600" />
                    خدمات شامل:
                  </h4>
                  {autoServices.map((service) => (
                    <p key={service.Id} className="text-xs text-green-700 mb-1">
                      <MdOutlineMiscellaneousServices className="inline ml-1 text-green-600" />
                      {service.Title}: {service.Price === 0 ? 'رایگان' : `${service.Price.toLocaleString()} ریال`}
                    </p>
                  ))}
                </div>
              )}

              {/* سرویس‌های اختیاری */}
              {/* {manualServices.length > 0 && coolerCount > 0 && ( */}
                <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
                  <h4 className="text-green-800 font-semibold text-xs mb-3 flex items-center gap-2">
                    <BsHammer className="text-green-600" />
                    خدمات تکمیلی (اختیاری):
                  </h4>
                  <div className="space-y-2">
                    {manualServices.map((service) => {
                      const serviceKey = `${cooler.Id}_${service.Id}`;
                      const serviceCount = serviceQuantities[serviceKey] || 0;
                      
                      return (
                        <div
                          key={service.Id}
                          className="flex items-center justify-between bg-white p-2 rounded border border-green-300"
                        >
                          <div className="flex-1">
                            <p className="text-xs text-gray-800 font-medium">{service.Title}</p>
                            <p className="text-xs text-gray-600">
                              قیمت: {service.Price.toLocaleString()} ریال
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateServiceQuantity(cooler.Id, service.Id, -1)}
                              disabled={serviceCount === 0}
                              className="w-5 h-5 flex items-center justify-center bg-gray-400 hover:bg-gray-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full text-xs transition-transform hover:scale-110"
                            >
                              <FaMinus />
                            </button>

                            <span className="text-sm font-semibold text-gray-800 min-w-[20px] text-center">
                              {serviceCount}
                            </span>

                            <button
                              onClick={() => updateServiceQuantity(cooler.Id, service.Id, 1)}
                              disabled={serviceCount >= coolerCount}
                              className="w-5 h-5 flex items-center justify-center bg-secondary hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full text-xs transition-transform hover:scale-110"
                            >
                              <FaPlus />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              
            </div>
          );
        })}

        <div className="mt-6 p-5 bg-blue-100 rounded-xl shadow-inner border border-blue-200">
          <div className="space-y-2 text-blue-900 text-sm">
            <div className="flex items-center gap-2">
              <FaMoneyBillWave className="text-green-700" />
              هزینه کولرها: {totalMotorCost.toLocaleString()} ریال
            </div>
            <div className="flex items-center gap-2">
              <FaTools className="text-indigo-600" />
              خدمات شامل: {totalAutoServiceCost.toLocaleString()} ریال
            </div>
            <div className="flex items-center gap-2">
              <BsHammer className="text-green-600" />
              خدمات اضافی: {totalManualServiceCost.toLocaleString()} ریال
            </div>
            <div className="flex items-center gap-2">
              <FaShippingFast className="text-orange-500" />
              هزینه ارسال: رایگان
            </div>
          </div>

          <hr className="my-4 border-blue-300" />

          <div className="text-xl font-bold text-secondary flex items-center gap-2">
            <FaMoneyBillWave />
            جمع کل: {totalCost.toLocaleString()} ریال
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;