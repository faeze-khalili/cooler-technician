import React from "react";
import Modal from "react-modal";

const InventoryStatusModal = ({
  isOpen,
  onClose,
  onSubmit,
  selectedItem,
  newStatusId,
  setNewStatusId,
  statusNotes,
  setStatusNotes,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="bg-white rounded-lg max-w-lg mx-auto mt-20 shadow-xl outline-none"
      overlayClassName="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
      ariaHideApp={false}
    >
      <div className="p-6 space-y-4 text-right">
        <h3 className="text-xl font-bold border-b pb-2">تغییر وضعیت کالا</h3>
        {selectedItem && (
          <>
            <p>
              <strong>محصول:</strong> {selectedItem.ProductName}
            </p>
            <p>
              <strong>سریال:</strong> {selectedItem.SerialNumber}
            </p>

            <div>
              <label className="block text-sm font-medium mb-1">
                وضعیت جدید:
              </label>
              <select
                value={newStatusId}
                onChange={(e) => setNewStatusId(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none"
              >
                <option value="">انتخاب وضعیت</option>
                <option value="1">در انتظار نصب</option>
                <option value="2">مصرف شده (نصب شده)</option>
                <option value="3">معیوب</option>
                <option value="4">مرجوع شده به انبار</option>
                <option value="5">گم شده</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">یادداشت:</label>
              <textarea
                value={statusNotes}
                onChange={(e) => setStatusNotes(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                rows="3"
              />
            </div>

            <div className="flex justify-between mt-6">
              <button
                type="button"
                onClick={onClose}
                className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-4 py-2 rounded-md"
              >
                انصراف
              </button>
              <button
                type="button"
                onClick={onSubmit}
                className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md"
                disabled={!newStatusId}
              >
                ثبت تغییر
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};

export default InventoryStatusModal;
