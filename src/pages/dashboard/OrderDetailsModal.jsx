import React from 'react';

const OrderDetailsModal = ({ data, onClose }) => {
  if (!data) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center px-4">
      <div
        className="bg-white dark:bg-gray-900 dark:text-gray-200 rounded-xl shadow-lg overflow-y-auto max-h-[90vh] w-full max-w-5xl animate-fade-in transition-all duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 p-4">
          <h2 className="text-xl font-semibold">جزئیات سفارش #{data.Id}</h2>
          <button onClick={onClose} className="text-2xl text-gray-500 hover:text-red-600">&times;</button>
        </div>

        <div className="p-6 space-y-6 text-right text-sm sm:text-base">
          {/* اطلاعات کلی */}
          <section>
            <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-2">📋 اطلاعات کلی</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <p><span className="font-semibold">مشتری:</span> {data.Customer.FullName}</p>
              <p><span className="font-semibold">موبایل:</span> {data.Customer.PhoneNumber}</p>
              <p><span className="font-semibold">شهر:</span> {data.CityName}</p>
              <p className="col-span-1 sm:col-span-2 md:col-span-3"><span className="font-semibold">آدرس:</span> {data.Address}</p>
              <p><span className="font-semibold">زمان تحویل:</span> {data.DeliveryTimeDisplay}</p>
              <p><span className="font-semibold">مبلغ کل:</span> {data.TotalPrice.toLocaleString()} تومان</p>
              <p><span className="font-semibold">وضعیت:</span> {data.Status.Title}</p>
            </div>
          </section>

          {/* آیتم‌ها */}
          <section>
            <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-2">📦 آیتم‌ها</h3>
            {data.RequestItems.map((item, i) => (
              <div key={i} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-800 space-y-2 mb-4">
                <p><span className="font-semibold">کولر:</span> {item.CoolerUnit.Title}</p>
                <p><span className="font-semibold">تعداد:</span> {item.Quantity}</p>
                <p><span className="font-semibold">قیمت کل:</span> {item.TotalPrice.toLocaleString()} تومان</p>

                {/* خدمات */}
                {item.Services.length > 0 && (
                  <div>
                    <h4 className="font-semibold mt-2">🔧 خدمات:</h4>
                    <ul className="list-disc pr-4">
                      {item.Services.map(s => (
                        <li key={s.Id}>
                          {s.Title} - {s.TotalPrice.toLocaleString()} تومان
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* بارکدها */}
                {item.AssignedItems.length > 0 && (
                  <div>
                    <h4 className="font-semibold mt-2">🏷️ بارکدها:</h4>
                    <ul className="list-disc pr-4">
                      {item.AssignedItems.map(ai => (
                        <li key={ai.Id}>
                          <strong>{ai.Barcode}</strong> | {ai.Status}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* یادداشت‌ها */}
          <section>
            <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-2">📝 یادداشت‌ها</h3>
            <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md whitespace-pre-wrap max-h-[200px] overflow-y-auto text-xs sm:text-sm leading-relaxed">
              {data.Notes}
            </pre>
          </section>
        </div>

        <div className="flex justify-end px-6 py-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-800 transition"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
