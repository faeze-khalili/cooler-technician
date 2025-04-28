import React from "react";
import Modal from "react-modal";

const InventoryDetailsModal = ({ isOpen, onClose, inventoryDetails }) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="bg-white rounded-lg max-w-lg mx-auto mt-20 shadow-xl outline-none"
      overlayClassName="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
      ariaHideApp={false}
    >
      <div className="p-6 space-y-3 text-right">
        <h3 className="text-xl font-bold border-b pb-2">جزئیات کالا</h3>
        {inventoryDetails ? (
          <>
            <p><strong>نام محصول:</strong> {inventoryDetails.ProductName}</p>
            <p><strong>برند:</strong> {inventoryDetails.Brand}</p>
            <p><strong>نوع:</strong> {inventoryDetails.ItemType}</p>
            <p><strong>سریال:</strong> {inventoryDetails.SerialNumber}</p>
            <p><strong>سال ساخت:</strong> {inventoryDetails.ManufactureYear}</p>
            <p><strong>مصرف برق:</strong> {inventoryDetails.PowerConsumption} وات</p>
            <p><strong>تاریخ تخصیص:</strong> {
              new Date(inventoryDetails.AssignmentDate).toLocaleDateString("fa-IR")
            }</p>
            <p><strong>یادداشت:</strong> {inventoryDetails.Notes || "ندارد"}</p>
          </>
        ) : (
          <p>در حال بارگذاری اطلاعات...</p>
        )}
        <div className="mt-4 flex justify-end">
          <button onClick={onClose} className="bg-red-500 text-white px-4 py-2 rounded">
            بستن
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default InventoryDetailsModal;
