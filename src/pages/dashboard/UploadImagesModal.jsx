import React, { useState, useRef } from "react";
import Popup from "devextreme-react/popup";
import { useDispatch } from "react-redux";
import { uploadInstallationPhotos } from "../../redux/slices/technicianRequestSlice";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import { MdCameraAlt, MdDelete, MdCheckCircle } from "react-icons/md";
import { FiUpload, FiImage } from "react-icons/fi";
import { FaPaperPlane } from "react-icons/fa";

const UploadImagesModal = ({ installationId, onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const [motorPhoto, setMotorPhoto] = useState(null);
  const [methodPhoto, setMethodPhoto] = useState(null);
  const [servicePhoto, setServicePhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [currentField, setCurrentField] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const MAX_SIZE = 512 * 1024;
  const VALID_TYPES = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

  const handleFiles = (files, field) => {
    const file = files[0];
    if (!file) return;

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
        setMotorPhoto(img);
      } else if (field === "method") {
        setMethodPhoto(img);
      } else if (field === "service") {
        setServicePhoto(img);
      }
    };
    reader.readAsDataURL(file);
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
      setMotorPhoto(dataUrl);
    } else if (currentField === "method") {
      setMethodPhoto(dataUrl);
    } else if (currentField === "service") {
      setServicePhoto(dataUrl);
    }
    stopCamera();
  };

  const handleRemove = (field) => {
    if (field === "motor") {
      setMotorPhoto(null);
    } else if (field === "method") {
      setMethodPhoto(null);
    } else if (field === "service") {
      setServicePhoto(null);
    }
  };

  const handleSubmit = async () => {
    if (!motorPhoto || !methodPhoto || !servicePhoto) {
      showToastOnce(
        "📛 لطفاً تصویر هر سه بخش را انتخاب کنید",
        "error",
        TOAST_IDS.ERROR
      );
      return;
    }

    const payload = {
      ItemDetailId: installationId,
      MotorPhotoBase64: motorPhoto,
      InstallationPhotoBase64: methodPhoto,
      ServicePhotoBase64: servicePhoto,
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

  const renderImageCard = (image, field, title, color, icon) => (
    <div className={`bg-${color}-50 border-2 border-${color}-200 rounded-xl p-4 transition-all duration-300 ${image ? `border-${color}-400 shadow-lg` : 'border-dashed'}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <h3 className={`font-bold text-${color}-800`}>{title}</h3>
        </div>
        {image && (
          <MdCheckCircle className={`text-${color}-600 text-xl`} />
        )}
      </div>
      
      {image ? (
        <div className="relative group">
          <img
            src={image}
            alt={title}
            className="w-full h-40 object-cover rounded-lg shadow-md"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-200 rounded-lg flex items-center justify-center">
            <button
              onClick={() => handleRemove(field)}
              className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              title="حذف تصویر"
            >
              <MdDelete size={20} />
            </button>
          </div>
        </div>
      ) : (
        <div className={`border-2 border-dashed border-${color}-300 rounded-lg p-8 text-center`}>
          <FiImage className={`mx-auto text-4xl text-${color}-400 mb-3`} />
          <p className={`text-${color}-600 mb-4`}>تصویر {title} را انتخاب کنید</p>
          <div className="flex flex-col gap-2">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFiles(e.target.files, field)}
              className="hidden"
              id={`${field}-upload`}
            />
            <label
              htmlFor={`${field}-upload`}
              className={`cursor-pointer bg-white border-2 border-${color}-300 text-${color}-700 px-4 py-2 rounded-lg shadow-sm flex items-center justify-center gap-2 hover:bg-${color}-50 hover:border-${color}-400 transition-colors`}
            >
              <FiUpload size={18} />
              انتخاب از گالری
            </label>
            <button
              onClick={() => startCamera(field)}
              className={`bg-${color}-500 hover:bg-${color}-600 text-white px-4 py-2 rounded-lg shadow flex items-center justify-center gap-2 transition-colors`}
            >
              <MdCameraAlt size={18} />
              گرفتن عکس
            </button>
          </div>
        </div>
      )}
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
      width={Math.min(800, window.innerWidth - 40)}
      height="auto"
      showCloseButton
    >
      <div className="p-6 space-y-6 text-sm font-vazir text-gray-700 max-h-[85vh] overflow-y-auto">
        
        {/* Progress Bar */}
        <div className="bg-gray-200 rounded-full h-2 mb-6">
          <div 
            className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((motorPhoto ? 1 : 0) + (methodPhoto ? 1 : 0) + (servicePhoto ? 1 : 0)) * 33.33}%` }}
          ></div>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {renderImageCard(motorPhoto, "motor", "موتور", "blue", "🔧")}
          {renderImageCard(methodPhoto, "method", "روش نصب", "green", "🔨")}
          {renderImageCard(servicePhoto, "service", "سرویس", "purple", "🛠️")}
        </div>

        {/* Camera Section */}
        {capturing && (
          <div className="bg-gray-100 rounded-xl p-6 border-2 border-gray-300">
            <h3 className="font-bold text-gray-800 mb-3 text-center">📸 دوربین</h3>
            <video ref={videoRef} className="w-full max-w-md mx-auto rounded-lg shadow-md" />
            <canvas
              ref={canvasRef}
              width="300"
              height="225"
              className="hidden"
            />
            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={capturePhoto}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-md flex items-center gap-2 transition-colors"
              >
                📸 گرفتن عکس
              </button>
              <button
                onClick={stopCamera}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg shadow-md flex items-center gap-2 transition-colors"
              >
                ❌ بستن
              </button>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-4">
          <button
            onClick={handleSubmit}
            disabled={loading || !motorPhoto || !methodPhoto || !servicePhoto}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-4 rounded-xl shadow-lg font-bold text-lg transition-all duration-300 flex justify-center items-center gap-3"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                در حال ارسال...
              </>
            ) : (
              <>
                <FaPaperPlane className="text-xl" />
                ارسال تصاویر ({(motorPhoto ? 1 : 0) + (methodPhoto ? 1 : 0) + (servicePhoto ? 1 : 0)}/3)
              </>
            )}
          </button>
          
          {/* Help Text */}
          <p className="text-center text-gray-500 text-xs mt-2">
            تمام تصاویر باید انتخاب شوند تا امکان ارسال فراهم شود
          </p>
        </div>
      </div>
    </Popup>
  );
};

export default UploadImagesModal;