import React, { useEffect } from "react";
import Popup from "devextreme-react/popup";
import { useDispatch, useSelector } from "react-redux";
import { clearCurrentOrder } from "../../redux/courier/courierSlice";
import { getOrderById } from "../../redux/courier/courierThunks";
import {
  FaMapMarkedAlt,
  FaPhone,
  FaRegFileAlt,
  FaCalendarAlt,
  FaUserCircle,
  FaBoxes,
  FaBarcode,
  FaTruckMoving,
  FaMoneyBill,
  FaWrench,
  FaTimes,
} from "react-icons/fa";

const OrderDetailsModal = ({ orderId, onClose }) => {
  const dispatch = useDispatch();
  const { current: order, loadingStates } = useSelector((state) => state.courier);

  useEffect(() => {
    if (orderId) dispatch(getOrderById(orderId));
    document.body.classList.add("overflow-hidden");

    return () => {
      dispatch(clearCurrentOrder());
      document.body.classList.remove("overflow-hidden");
    };
  }, [dispatch, orderId]);

  return (
    <Popup
      visible
      onHiding={onClose}
      dragEnabled
      closeOnOutsideClick
      showTitle={false}
      width={Math.min(800, window.innerWidth - 40)}
      height="90vh"
      wrapperAttr={{ class: "z-[9999]" }}
      contentRender={() => (
        <div className="flex flex-col h-full">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b bg-white sticky top-0 z-10">
            <h2 className="text-lg font-bold text-blue-800 flex items-center gap-2">
              🔍 جزئیات سفارش
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-red-500 text-2xl transition"
              aria-label="بستن"
            >
              <FaTimes />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 md:p-6 overflow-y-auto h-full text-[14px] leading-relaxed text-gray-700 font-iranyekan space-y-6 flex-1">

            {loadingStates.current === "pending" ? (
              <div className="text-center text-blue-700 font-semibold animate-pulse">
                ⏳ در حال بارگذاری اطلاعات سفارش...
              </div>
            ) : order ? (
              <>
                {/* اطلاعات کلی */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InfoRow icon={<FaRegFileAlt />} label="کد سفارش" value={order.Id} />
                  <InfoRow icon={<FaCalendarAlt />} label="زمان تحویل" value={order.DeliveryTimeDisplay} />
                  <InfoRow icon={<FaMapMarkedAlt />} label="شهر" value={order.CityName} />
                  <InfoRow icon={<FaMapMarkedAlt />} label="آدرس" value={order.Address || "—"} />
                </div>

                {/* اطلاعات مشتری */}
                <SectionCard title="اطلاعات مشتری" icon={<FaUserCircle />} bg="blue">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <InfoRow icon={<FaUserCircle />} label="نام" value={order.CustomerInfo?.Name} />
                    <InfoRow icon={<FaPhone />} label="تلفن" value={order.CustomerInfo?.PhoneNumber} />
                  </div>
                </SectionCard>

                {/* وضعیت و یادداشت */}
                {/* <SectionCard title="وضعیت سفارش" icon={<FaTruckMoving />} bg="green">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                      {order.Status?.Title}
                    </span>
                  </div>
                  {order.Notes && (
                    <p className="text-gray-700 text-sm whitespace-pre-wrap">
                      📝 {order.Notes}
                    </p>
                  )}
                </SectionCard> */}

                {/* آیتم‌ها */}
                <SectionCard title="آیتم‌های سفارش" icon={<FaBoxes />} bg="blue">
                  <ul className="space-y-4 text-sm">
                    {order.RequestItems?.map((item) => (
                      <li
                        key={item.Id}
                        className="p-3 border border-blue-100 rounded-lg bg-white shadow-sm space-y-2"
                      >
                        <div className="flex justify-between items-center font-semibold text-blue-900">
                          <span>{item.CoolerUnit?.Title}</span>
                          <span className="text-sm text-gray-600">
                            تعداد: {item.Quantity}
                          </span>
                        </div>

                        {/* بارکدها */}
                        {item.AssignedItems?.length > 0 && (
                          <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                            {item.AssignedItems.map((ai) => (
                              <span
                                key={ai.Id}
                                className="bg-gray-100 px-2 py-1 rounded flex items-center gap-1"
                              >
                                <FaBarcode className="text-blue-400" />
                                {ai.Barcode}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* خدمات */}
                        {item.Services?.length > 0 && (
                          <div className="text-sm text-gray-700 space-y-1 mt-2">
                            <div className="font-semibold text-blue-800">خدمات:</div>
                            <ul className="list-disc pr-4 space-y-1">
                              {item.Services.map((s) => (
                                <li key={s.Id}>
                                  {s.Title} × {s.Quantity}
                                  {s.Description && (
                                    <span className="text-xs text-gray-500"> — {s.Description}</span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </SectionCard>

                {/* مبلغ کل
                <SectionCard title="مبلغ کل" icon={<FaMoneyBill />} bg="gray">
                  <div className="text-lg font-bold text-blue-800">
                    {order.TotalPrice?.toLocaleString("fa-IR")} ریال
                  </div>
                </SectionCard> */}
              </>
            ) : (
              <div className="text-center text-red-600 font-semibold">
                ❌ خطا در دریافت اطلاعات سفارش
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t bg-white flex justify-end sticky bottom-0 z-10">
            <button
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold transition"
            >
              بستن
            </button>
          </div>
        </div>
      )}
    />
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-2">
    <span className="mt-1 text-blue-700">{icon}</span>
    <span>
      <strong>{label}:</strong> {value || "—"}
    </span>
  </div>
);

const SectionCard = ({ title, icon, children, bg = "gray" }) => {
  const base = {
    blue: "bg-blue-50 border-blue-200 text-blue-900",
    green: "bg-green-50 border-green-200 text-green-800",
    gray: "bg-gray-50 border-gray-200 text-gray-800",
  }[bg];

  return (
    <div className={`border p-4 rounded-lg shadow-inner ${base}`}>
      <h3 className="font-bold mb-3 flex items-center gap-2 text-[15px]">
        {icon} {title}
      </h3>
      {children}
    </div>
  );
};

export default OrderDetailsModal;
