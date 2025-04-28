import React from "react";
import Modal from "react-modal";
import DataGrid, { Column } from "devextreme-react/data-grid";

Modal.setAppElement("#root");

const OrderDetailsModal = ({ order, isOpen, onRequestClose }) => {
  if (!order) return null;

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="جزئیات سفارش"
      style={{
        content: {
          top: '50%',
          left: '50%',
          right: 'auto',
          bottom: 'auto',
          marginRight: '-50%',
          transform: 'translate(-50%, -50%)',
          width: '95%',
          maxWidth: '850px',
          maxHeight: '90vh',
          padding: '24px',
          overflowY: 'auto',
          borderRadius: '12px',
          zIndex: 1000,
        },
        overlay: {
          backgroundColor: 'rgba(0,0,0,0.4)',
        },
      }}
    >
      <h2 className="text-2xl font-bold text-center border-b pb-3 mb-4 text-gray-800">
        جزئیات سفارش
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700 mb-6 z-50">
        <p><strong>نام مشتری:</strong> {order.CustomerName}</p>
        <p><strong>شماره تماس:</strong> {order.CustomerPhone}</p>
        <p className="sm:col-span-2"><strong>آدرس:</strong> {order.Address}</p>
        <p><strong>تاریخ سفارش:</strong> {new Date(order.RequestDate).toLocaleString('fa-IR')}</p>
        <p><strong>وضعیت:</strong> {order.Status?.Title}</p>
        {order.Notes && <p className="sm:col-span-2"><strong>توضیحات:</strong> {order.Notes}</p>}
      </div>

      {order.Items && (
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2 text-center border-b pb-1">
            آیتم‌های سفارش
          </h3>
          <DataGrid
            dataSource={order.Items}
            keyExpr="Id"
            showBorders={true}
            columnAutoWidth={true}
            rtlEnabled={true}
            className="rounded border"
            rowAlternationEnabled={true}
          >
            <Column dataField="CoolerUnitName" caption="نام کولر" />
            <Column dataField="Quantity" caption="تعداد" />
            <Column dataField="Notes" caption="توضیحات" />
          </DataGrid>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={onRequestClose}
          className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded transition duration-200"
        >
          بستن
        </button>
      </div>
    </Modal>
  );
};

export default OrderDetailsModal;
