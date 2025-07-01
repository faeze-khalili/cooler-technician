import React, { useState, useRef } from "react";
import Popup from "devextreme-react/popup";
import { useDispatch } from "react-redux";
import { uploadInstallationPhotos } from "../../redux/slices/technicianRequestSlice";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import { MdCameraAlt, MdDelete } from "react-icons/md";
import { FiUpload } from "react-icons/fi";
import { FaPaperPlane } from "react-icons/fa";

const UploadImagesModal = ({ installationId, onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const [motorPhotos, setMotorPhotos] = useState([]);
  const [methodPhotos, setMethodPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [currentField, setCurrentField] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const MAX_SIZE = 512 * 1024;
  const VALID_TYPES = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

  const handleFiles = (files, field) => {
    Array.from(files).forEach((file) => {
      if (!VALID_TYPES.includes(file.type)) {
        showToastOnce("❌ فرمت فایل مجاز نیست", "error", TOAST_IDS.ERROR);
        return;
      }

      if (file.size > MAX_SIZE) {
        showToastOnce(
          "⚠️ حجم تصویر نباید بیشتر از ۵۰۰ کیلوبایت باشد",
          "warning",
          TOAST_IDS.ERROR
        );
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const img = reader.result;
        if (field === "motor") {
          setMotorPhotos((prev) => [...prev, img]);
        } else {
          setMethodPhotos((prev) => [...prev, img]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const startCamera = (field) => {
    setCurrentField(field);
    setCapturing(true);
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      })
      .catch(() => {
        showToastOnce("❌ خطا در دسترسی به دوربین", "error", TOAST_IDS.ERROR);
        setCapturing(false);
      });
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
    }
    setCapturing(false);
  };

  const capturePhoto = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, 300, 225);
    const dataUrl = canvasRef.current.toDataURL("image/jpeg");
    if (currentField === "motor") {
      setMotorPhotos((prev) => [...prev, dataUrl]);
    } else {
      setMethodPhotos((prev) => [...prev, dataUrl]);
    }
    stopCamera();
  };

  const handleRemove = (field, index) => {
    if (field === "motor") {
      setMotorPhotos((prev) => prev.filter((_, i) => i !== index));
    } else {
      setMethodPhotos((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async () => {
    if (!motorPhotos.length || !methodPhotos.length) {
      showToastOnce(
        "📛 لطفاً حداقل یک تصویر برای هر بخش انتخاب کنید",
        "error",
        TOAST_IDS.ERROR
      );
      return;
    }

    const payload = {
      ItemDetailId: installationId,
      MotorPhotoBase64: motorPhotos[0],
      InstallationPhotoBase64: methodPhotos[0],
    };

    console.log("📤 ارسال به سرور:", payload);

    setLoading(true);
    try {
      await dispatch(uploadInstallationPhotos(payload)).unwrap();
      showToastOnce(
        "✅ تصاویر با موفقیت آپلود شدند",
        "success",
        TOAST_IDS.SUCCESS
      );
      onSuccess?.();
      onClose();
    } catch (err) {
      const errorMsg =
        typeof err === "string"
          ? err
          : err?.response?.data ||
            err?.Message ||
            err?.message ||
            "❌ خطا در ارسال تصاویر";
      showToastOnce(errorMsg, "error", TOAST_IDS.ERROR);
    } finally {
      setLoading(false);
    }
  };

  const renderImageGrid = (images, field) => (
    <div className="grid grid-cols-3 gap-3 mt-3">
      {images.map((img, i) => (
        <div
          key={i}
          className="relative group rounded overflow-hidden border shadow"
        >
          <img
            src={img}
            alt="uploaded"
            className="w-full h-24 object-cover"
          />
          <button
            onClick={() => handleRemove(field, i)}
            className="absolute top-1 right-1 bg-white bg-opacity-70 text-red-600 p-1 rounded-full shadow hidden group-hover:block"
            title="حذف"
          >
            <MdDelete />
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <Popup
      visible
      onHiding={() => {
        stopCamera();
        onClose();
      }}
      dragEnabled
      closeOnOutsideClick
      showTitle
      title="📷 بارگذاری تصاویر نصب"
      width={Math.min(600, window.innerWidth - 40)}
      height="auto"
      showCloseButton
    >
      <div className="p-4 space-y-6 text-sm font-vazir text-gray-700 max-h-[80vh] overflow-y-auto">
        {/* موتور */}
        <div>
          <label className="block font-bold">تصاویر موتور</label>
          <div className="flex flex-wrap gap-2 mt-2">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFiles(e.target.files, "motor")}
              className="hidden"
              id="motor-upload"
            />
            <label
              htmlFor="motor-upload"
              className="cursor-pointer bg-white border px-4 py-1 rounded shadow-sm flex items-center gap-2"
            >
              <FiUpload /> از گالری
            </label>
            <button
              onClick={() => startCamera("motor")}
              className="bg-blue-500 text-white px-4 py-1 rounded shadow flex items-center gap-2"
            >
              <MdCameraAlt /> دوربین
            </button>
          </div>
          {renderImageGrid(motorPhotos, "motor")}
        </div>

        {/* روش نصب */}
        <div>
          <label className="block font-bold">تصاویر روش نصب</label>
          <div className="flex flex-wrap gap-2 mt-2">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFiles(e.target.files, "method")}
              className="hidden"
              id="method-upload"
            />
            <label
              htmlFor="method-upload"
              className="cursor-pointer bg-white border px-4 py-1 rounded shadow-sm flex items-center gap-2"
            >
              <FiUpload /> از گالری
            </label>
            <button
              onClick={() => startCamera("method")}
              className="bg-blue-500 text-white px-4 py-1 rounded shadow flex items-center gap-2"
            >
              <MdCameraAlt /> دوربین
            </button>
          </div>
          {renderImageGrid(methodPhotos, "method")}
        </div>

        {/* دوربین */}
        {capturing && (
          <div className="mt-6">
            <video ref={videoRef} width="100%" className="rounded border" />
            <canvas
              ref={canvasRef}
              width="300"
              height="225"
              className="hidden"
            />
            <div className="flex justify-between mt-3">
              <button
                onClick={capturePhoto}
                className="bg-green-600 text-white px-4 py-1 rounded shadow"
              >
                📸 گرفتن عکس
              </button>
              <button
                onClick={stopCamera}
                className="bg-red-500 text-white px-4 py-1 rounded shadow"
              >
                ❌ بستن دوربین
              </button>
            </div>
          </div>
        )}

        {/* دکمه ارسال */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded shadow-md transition-all disabled:opacity-50 flex justify-center items-center gap-2"
        >
          {loading ? (
            "⏳ در حال ارسال..."
          ) : (
            <>
              <FaPaperPlane className="text-lg" />
              ارسال تصاویر
            </>
          )}
        </button>
      </div>
    </Popup>
  );
};

export default UploadImagesModal;
