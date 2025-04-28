import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateOrderStatus } from "../../redux/slices/ordersSlice";
import SelectBox from "devextreme-react/select-box";
import TextArea from "devextreme-react/text-area";

const UpdateOrderStatusModal = ({ order, isOpen, onRequestClose }) => {
  const dispatch = useDispatch();
  const [statusId, setStatusId] = useState(null);
  const [notes, setNotes] = useState("");
  const [statusOptions, setStatusOptions] = useState([]);

  useEffect(() => {
    setStatusOptions([
      { id: 1, title: "در انتظار بررسی" },
      { id: 2, title: "در حال انجام" },
      { id: 3, title: "تکمیل شده" },
    ]);
  }, []);

  const handleSubmit = () => {
    const token = localStorage.getItem("accessToken");
    if (token && statusId) {
      dispatch(updateOrderStatus({
        token,
        orderId: order.Id,
        newStatusId: statusId,
        notes,
      }));
      onRequestClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 px-4 py-6 sm:p-10 overflow-auto">
      <div className="bg-white w-full max-w-md sm:rounded-xl shadow-lg p-6 flex flex-col gap-4">
        <h2 className="text-xl font-bold text-gray-800 text-center border-b pb-2">
          تغییر وضعیت سفارش
        </h2>

        <div>
          <label className="block mb-1 font-medium text-sm text-gray-700">وضعیت جدید</label>
          <SelectBox
            items={statusOptions}
            displayExpr="title"
            valueExpr="id"
            value={statusId}
            onValueChanged={(e) => setStatusId(e.value)}
            className="w-full border rounded"
            rtlEnabled
            placeholder="انتخاب وضعیت"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-sm text-gray-700">توضیحات</label>
          <TextArea
            value={notes}
            onValueChanged={(e) => setNotes(e.value)}
            placeholder="اگر توضیحی دارید، اینجا بنویسید..."
            height={100}
            className="w-full border rounded"
            rtlEnabled
          />
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-2 mt-4">
          <button
            onClick={onRequestClose}
            className="w-full sm:w-1/2 px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition"
          >
            انصراف
          </button>
          <button
            onClick={handleSubmit}
            className="w-full sm:w-1/2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            تایید تغییر وضعیت
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateOrderStatusModal;
