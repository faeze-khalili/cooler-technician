// components/ScanGuideModal.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { pendingQrCodes } from '../../redux/courier/qrScannerSlice';
import { FiX, FiBox, FiUser, FiMapPin } from 'react-icons/fi';
import { BiBarcode } from 'react-icons/bi';

const ScanGuideModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const {
    pendingQrCodesList = [],
    pendingStatus,
    pendingError
  } = useSelector((state) => state.qrScanner);

  useEffect(() => {
    if (isOpen) dispatch(pendingQrCodes());
  }, [isOpen, dispatch]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-2 md:px-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl p-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h2 className="text-xl font-bold text-blue-800 flex items-center gap-2">
            <FiBox /> راهنمای اسکن کالا
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-red-500">
            <FiX size={20} />
          </button>
        </div>

        {/* Body */}
        {pendingStatus === 'loading' ? (
          <p className="text-gray-600">⏳ در حال دریافت اطلاعات...</p>
        ) : pendingError ? (
          <p className="text-red-600">❌ {pendingError}</p>
        ) : pendingQrCodesList.length === 0 ? (
          <p className="text-gray-500">هیچ کالایی برای اسکن موجود نیست.</p>
        ) : (
          <div className="space-y-6">
            {pendingQrCodesList.map((cooler) => (
              <div
                key={cooler.CoolerId}
                className="border border-blue-100 bg-blue-50 rounded-md p-4 shadow-sm"
              >
                <h3 className="text-blue-700 font-bold mb-2 flex items-center gap-1">
                  <FiBox className="text-blue-500" /> {cooler.CoolerTitle} - برند: {cooler.CoolerBrand}
                </h3>

                <ul className="space-y-2 text-sm text-gray-700">
                  {cooler.Items.map((item) => (
                    <li
                      key={item.InventoryItemId}
                      className="bg-white border rounded p-3 shadow-sm"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <BiBarcode className="text-blue-500" />
                        <span className="font-semibold">بارکد:</span> {item.Barcode}
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <FiUser className="text-green-600" />
                        <span className="font-semibold">مشتری:</span> {item.CustomerName} ({item.CustomerPhone})
                      </div>
                      <div className="flex items-start gap-2">
                        <FiMapPin className="text-gray-600 mt-1" />
                        <span className="font-semibold">آدرس:</span>
                        <span className="text-right">{item.Address}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanGuideModal;
