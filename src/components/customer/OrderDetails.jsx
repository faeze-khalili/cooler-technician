import React from "react";
import {
  FaClipboardList,
  FaMapMarkerAlt,
  FaPhone,
  FaUserAlt,
  FaBoxOpen,
  FaHashtag,
  FaStickyNote,
  FaCheck,
  FaListUl,
} from "react-icons/fa";

const OrderDetails = ({ data }) => {
  if (!data?.Items || data.Items.length === 0) return null;

  return (
    <div className="bg-white shadow-xl border border-gray-200 rounded-xl p-6 max-w-4xl mx-auto my-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        جزئیات سفارش
      </h2>

      <div className="space-y-8">
        {data.Items.map((item, index) => (
          <div
            key={item.Id || index}
            className="bg-gray-50 border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              {/* <div className="flex items-center gap-2">
                <FaUserAlt className="text-blue-600" />
                <span className="font-medium">نام:</span>
                <span>{data.FullName || "نامشخص"}</span>
              </div>

              <div className="flex items-center gap-2">
                <FaPhone className="text-blue-600" />
                <span className="font-medium">شماره تماس:</span>
                <span>{data.PhoneNumber || "نامشخص"}</span>
              </div>

              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-blue-600" />
                <span className="font-medium">آدرس:</span>
                <span>{data.Address || "نامشخص"}</span>
              </div> */}

              <div className="flex items-center gap-2">
                <FaClipboardList className="text-blue-600" />
                <span className="font-medium">وضعیت پرداخت:</span>
                <span className="text-yellow-600">در انتظار</span>
              </div>

              <div className="flex items-center gap-2">
                <FaBoxOpen className="text-blue-600" />
                <span className="font-medium">محصول:</span>
                <span>{item.CoolerUnitName || "نامشخص"}</span>
              </div>

              <div className="flex items-center gap-2">
                <FaHashtag className="text-blue-600" />
                <span className="font-medium">تعداد:</span>
                <span>{item.Quantity || 0}</span>
              </div>

              {item.Notes && (
                <div className="flex items-center gap-2 md:col-span-2">
                  <FaStickyNote className="text-blue-600" />
                  <span className="font-medium">یادداشت مشتری:</span>
                  <span>{item.Notes}</span>
                </div>
              )}
            </div>

            {Array.isArray(item.Services) && item.Services.length > 0 && (
              <div className="mt-6">
                <h4 className="text-lg font-bold text-blue-800 flex items-center gap-2 mb-2">
                  <FaListUl /> خدمات درخواستی
                </h4>
                <ul className="space-y-2 text-sm">
                  {item.Services.map((service) => (
                    <li key={service.Id} className="flex items-center gap-2">
                      <FaCheck className="text-green-500" />
                      <span>{service.ServiceName}</span>
                      <span className="text-gray-500">
                        — {service.Price.toLocaleString("fa-IR")} تومان
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderDetails;
