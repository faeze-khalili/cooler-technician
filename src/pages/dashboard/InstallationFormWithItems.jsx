import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchOrderDetail,
  updateInstallation,
} from "../../redux/slices/ordersSlice";
import { FaCamera, FaCogs, FaTools } from "react-icons/fa";

import SelectBox from "devextreme-react/select-box";
import TextBox from "devextreme-react/text-box";
import TextArea from "devextreme-react/text-area";
import Button from "devextreme-react/button";
import QrScanner from "./QrScanner";
import Modal from "react-modal";
import { toast } from "react-toastify";

const installationStatuses = [
  { id: 0, title: "در انتظار" },
  { id: 1, title: "در حال نصب" },
  { id: 2, title: "تکمیل شده" },
  { id: 3, title: "با مشکل مواجه شده" },
  { id: 4, title: "لغو شده" },
];

const InstallationFormWithItems = ({ token, requestId, onClose }) => {
  const dispatch = useDispatch();
  const { selectedOrder, loading } = useSelector((state) => state.orders);

  const [formStates, setFormStates] = useState({});
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);
  const [scanningItemId, setScanningItemId] = useState(null);
  const [imagePreviews, setImagePreviews] = useState({});

  const handleChange = (itemId, field, value) => {
    setFormStates((prev) => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        [field]: value,
      },
    }));
  };

  const ImageUploader = ({ label, icon: Icon, itemId, imageKey }) => {
    const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (!["image/jpeg", "image/png"].includes(file.type)) {
        toast.error("فرمت فایل باید PNG یا JPG باشد.");
        return;
      }

      if (file.size > 500 * 1024) {
        toast.error("حداکثر حجم مجاز برای هر تصویر ۵۰۰ کیلوبایت است.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => ({
          ...prev,
          [itemId]: {
            ...prev[itemId],
            [imageKey]: reader.result,
          },
        }));
      };
      reader.readAsDataURL(file);
    };

    return (
      <div className="w-full sm:w-1/2 md:w-1/3 px-2 mb-4">
        <label className="flex items-center gap-2 text-blue-700 font-semibold mb-2">
          <Icon className="text-xl" />
          {label}
        </label>
        <input
          type="file"
          accept="image/png, image/jpeg"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500
          file:mr-4 file:py-2 file:px-4
          file:rounded-md file:border-0
          file:text-sm file:font-semibold
          file:bg-blue-50 file:text-blue-700
          hover:file:bg-blue-100"
        />
        {imagePreviews[itemId]?.[imageKey] && (
          <img
            src={imagePreviews[itemId][imageKey]}
            alt={label}
            className="mt-2 rounded-md border border-gray-300 w-full h-auto"
          />
        )}
      </div>
    );
  };

  const openScanModal = (itemId) => {
    setScanningItemId(itemId);
    setIsScanModalOpen(true);
  };

  const closeScanModal = () => {
    setIsScanModalOpen(false);
    setScanningItemId(null);
  };

  const handleSubmit = (itemId) => {
    const form = formStates[itemId];
    if (
      !form?.TechnicianInventoryId ||
      form?.InstallationStatusId === undefined
    ) {
      toast.error("لطفاً همه فیلدهای اجباری را پر کنید.");
      return;
    }

    dispatch(
      updateInstallation({
        token,
        requestId,
        itemId,
        installationData: {
          TechnicianInventoryId: form.TechnicianInventoryId,
          InstallationStatusId: Number(form.InstallationStatusId),
          ElectricMeterNumber: form.ElectricMeterNumber || "",
          Notes: form.Notes || "",
        },
      })
    );

    toast.success("نصب با موفقیت ثبت شد ✅");
  };

  useEffect(() => {
    if (requestId && token) {
      dispatch(fetchOrderDetail({ token, orderId: requestId }));
    }
  }, [dispatch, requestId, token]);

  if (loading || !selectedOrder || !selectedOrder.Items) {
    return (
      <div className="p-4 text-center text-gray-500">
        در حال بارگذاری اطلاعات سفارش...
      </div>
    );
  }

  return (
    <div className="p-1 space-y-6">
      {selectedOrder.Items.map((item) => (
        <div
          key={item.Id}
          className="border border-gray-200 rounded-xl p-1 bg-gray-50 shadow-sm hover:shadow-md transition-all duration-300"
        >
          <h4 className="text-lg font-bold text-gray-700 mb-4">
            {item.ProductTitle}{" "}
            <span className="text-sm font-normal text-gray-500">
              ({item.InstallationStatusTitle || "نصب نشده"})
            </span>
          </h4>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <TextBox
                value={formStates[item.Id]?.TechnicianInventoryId || ""}
                readOnly
                placeholder="کالا هنوز اسکن نشده"
                rtlEnabled
                className="w-2/3"
              />
              <Button
                text="اسکن"
                icon="camera"
                stylingMode="outlined"
                type="normal"
                onClick={() => openScanModal(item.Id)}
                className="w-1/3"
              />
            </div>

            <SelectBox
              dataSource={installationStatuses}
              displayExpr="title"
              valueExpr="id"
              value={formStates[item.Id]?.InstallationStatusId || ""}
              onValueChanged={(e) =>
                handleChange(item.Id, "InstallationStatusId", e.value)
              }
              rtlEnabled
              placeholder="وضعیت نصب"
              className="w-full"
            />

            <TextBox
              placeholder="شماره کنتور برق"
              value={formStates[item.Id]?.ElectricMeterNumber || ""}
              onValueChanged={(e) =>
                handleChange(item.Id, "ElectricMeterNumber", e.value)
              }
              rtlEnabled
              className="w-full"
            />

            <TextArea
              height={80}
              placeholder="توضیحات"
              value={formStates[item.Id]?.Notes || ""}
              onValueChanged={(e) => handleChange(item.Id, "Notes", e.value)}
              rtlEnabled
              className="w-full"
            />
          </div>

          <div className="mt-4">
            <h5 className="text-md font-semibold text-gray-700 mb-2">
              آپلود مستندات نصب:
            </h5>
            <div className="flex flex-wrap -mx-2">
              <ImageUploader
                label="تصویر موتور"
                icon={FaCogs}
                itemId={item.Id}
                imageKey="motor"
              />
              <ImageUploader
                label="تصویر پنل"
                icon={FaTools}
                itemId={item.Id}
                imageKey="panel"
              />
              <ImageUploader
                label="تصویر نمای کامل"
                icon={FaCamera}
                itemId={item.Id}
                imageKey="full"
              />
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <Button
              text="ثبت نصب"
              type="success"
              stylingMode="contained"
              onClick={() => handleSubmit(item.Id)}
            />
          </div>
        </div>
      ))}

      <div className="flex justify-center">
        <Button
          text="بستن فرم"
          type="normal"
          stylingMode="outlined"
          onClick={onClose}
          className="w-40"
        />
      </div>

      <Modal
        isOpen={isScanModalOpen}
        onRequestClose={closeScanModal}
        contentLabel="اسکن QR"
        className="p-4 bg-white rounded-xl max-w-md mx-auto shadow-lg"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
      >
        <>
          <h2 className="text-lg font-bold text-center mb-4">
            📷 لطفاً QR کد را اسکن کنید
          </h2>
          <QrScanner
            onScanSuccess={(serial) => {
              if (scanningItemId !== null) {
                setFormStates((prev) => ({
                  ...prev,
                  [scanningItemId]: {
                    ...prev[scanningItemId],
                    TechnicianInventoryId: serial,
                  },
                }));
                toast.success(`کالا با شماره سریال ${serial} انتخاب شد ✅`);
                closeScanModal();
              }
            }}
            onScanError={(err) => {
              if (!err?.includes("NotFoundException")) {
                console.warn("🚫 خطای اسکن واقعی:", err);
                toast.error("خطا در اسکن QR کد.");
              }
            }}
          />
          <div className="mt-4 flex justify-center">
            <Button
              text="بستن"
              type="danger"
              stylingMode="contained"
              onClick={closeScanModal}
            />
          </div>
        </>
      </Modal>
    </div>
  );
};

export default InstallationFormWithItems;
