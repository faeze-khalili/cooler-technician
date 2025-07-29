import React, { useState, useRef } from "react";
import Popup from "devextreme-react/popup";
import { useDispatch } from "react-redux";
import { uploadInstallationPhotos } from "../../redux/slices/technicianRequestSlice";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import { MdCameraAlt, MdDelete, MdCheckCircle } from "react-icons/md";
import { FiUpload, FiImage } from "react-icons/fi";
import { FaPaperPlane } from "react-icons/fa";

const UploadImagesModal = ({ installationId, onClose, onSuccess }) => {
  console.log("inastalationId", installationId)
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

  // تابع تبدیل Base64 - حذف prefix data URL
  const convertToBase64 = (dataUrl) => {
    if (!dataUrl) return null;
    const base64Index = dataUrl.indexOf(',');
    return base64Index !== -1 ? dataUrl.substring(base64Index + 1) : dataUrl;
  };

  // تابع فشرده‌سازی تصویر (بهبود یافته)
  const compressImage = (file, maxWidth = 800, quality = 0.7) => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        // محاسبه ابعاد جدید با حفظ نسبت
        const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
        const newWidth = img.width * ratio;
        const newHeight = img.height * ratio;
        
        canvas.width = newWidth;
        canvas.height = newHeight;
        
        // تنظیمات بهتر برای کیفیت
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        
        ctx.drawImage(img, 0, 0, newWidth, newHeight);
        
        // تولید base64 با کیفیت مشخص
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(compressedDataUrl);
      };
      
      img.src = URL.createObjectURL(file);
    });
  };

  // تابع کامپرس برای dataURL (برای عکس‌های دوربین)
  const compressDataUrl = (dataUrl, maxWidth = 800, quality = 0.7) => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
        const newWidth = img.width * ratio;
        const newHeight = img.height * ratio;
        
        canvas.width = newWidth;
        canvas.height = newHeight;
        
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        
        ctx.drawImage(img, 0, 0, newWidth, newHeight);
        
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(compressedDataUrl);
      };
      
      img.src = dataUrl;
    });
  };

  const handleFiles = async (files, field) => {
    const file = files[0];
    if (!file) return;

    // بررسی دقیق‌تر فرمت
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'];
    
    if (!VALID_TYPES.includes(file.type) || !allowedExtensions.includes(fileExtension)) {
      showToastOnce(
        "❌ فرمت مجاز: JPG, JPEG, PNG, WEBP",
        "error",
        TOAST_IDS.ERROR
      );
      return;
    }

    if (file.size > MAX_SIZE * 10) { // حد بالاتر برای فایل اصلی چون کامپرس می‌شه
      showToastOnce(
        "⚠️ حجم فایل خیلی زیاد است",
        "warning",
        TOAST_IDS.ERROR
      );
      return;
    }

    try {
      // کامپرس تصویر
      const compressedImg = await compressImage(file, 800, 0.7);
      
      // بررسی حجم بعد از کامپرس
      const base64String = convertToBase64(compressedImg);
      const sizeInBytes = (base64String.length * 3) / 4;
      
      if (sizeInBytes > MAX_SIZE) {
        // اگر هنوز زیاد بود، کیفیت کمتر
        const reCompressed = await compressImage(file, 600, 0.5);
        const reCompressedBase64 = convertToBase64(reCompressed);
        const reCompressedSize = (reCompressedBase64.length * 3) / 4;
        
        if (reCompressedSize > MAX_SIZE) {
          showToastOnce(
            "⚠️ حجم تصویر بعد از فشرده‌سازی هنوز زیاد است",
            "warning",
            TOAST_IDS.ERROR
          );
          return;
        }
        
        // استفاده از تصویر با کیفیت کمتر
        if (field === "motor") {
          setMotorPhoto(reCompressed);
        } else if (field === "method") {
          setMethodPhoto(reCompressed);
        } else if (field === "service") {
          setServicePhoto(reCompressed);
        }
      } else {
        // استفاده از تصویر کامپرس شده اصلی
        if (field === "motor") {
          setMotorPhoto(compressedImg);
        } else if (field === "method") {
          setMethodPhoto(compressedImg);
        } else if (field === "service") {
          setServicePhoto(compressedImg);
        }
      }
      
      showToastOnce(
        `✅ تصویر کامپرس شد (${Math.round(sizeInBytes / 1024)}KB)`,
        "success",
        TOAST_IDS.SUCCESS
      );
      
    } catch (error) {
      showToastOnce(
        "❌ خطا در پردازش تصویر",
        "error",
        TOAST_IDS.ERROR
      );
    }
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
    setCurrentField(null);
  };

  const capturePhoto = async () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, 300, 225);
    
    // تنظیم کیفیت تصویر
    const dataUrl = canvasRef.current.toDataURL("image/jpeg", 0.8);
    
    try {
      // کامپرس تصویر دوربین
      const compressedImg = await compressDataUrl(dataUrl, 600, 0.7);
      
      // بررسی حجم
      const base64String = convertToBase64(compressedImg);
      const sizeInBytes = (base64String.length * 3) / 4;
      
      if (sizeInBytes > MAX_SIZE) {
        // کامپرس بیشتر اگر نیاز باشه
        const reCompressed = await compressDataUrl(dataUrl, 400, 0.5);
        const reCompressedBase64 = convertToBase64(reCompressed);
        const reCompressedSize = (reCompressedBase64.length * 3) / 4;
        
        if (reCompressedSize > MAX_SIZE) {
          showToastOnce(
            "⚠️ حجم تصویر دوربین بیشتر از حد مجاز است",
            "warning",
            TOAST_IDS.ERROR
          );
          return;
        }
        
        // استفاده از تصویر فشرده شده بیشتر
        if (currentField === "motor") {
          setMotorPhoto(reCompressed);
        } else if (currentField === "method") {
          setMethodPhoto(reCompressed);
        } else if (currentField === "service") {
          setServicePhoto(reCompressed);
        }
      } else {
        // استفاده از تصویر کامپرس شده معمولی
        if (currentField === "motor") {
          setMotorPhoto(compressedImg);
        } else if (currentField === "method") {
          setMethodPhoto(compressedImg);
        } else if (currentField === "service") {
          setServicePhoto(compressedImg);
        }
      }
      
      showToastOnce(
        `✅ عکس گرفته شد و کامپرس شد (${Math.round(sizeInBytes / 1024)}KB)`,
        "success",
        TOAST_IDS.SUCCESS
      );
      
      stopCamera();
      
    } catch (error) {
      showToastOnce(
        "❌ خطا در پردازش عکس دوربین",
        "error",
        TOAST_IDS.ERROR
      );
    }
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
      // تبدیل به Base64 خالص (بدون prefix) - همه کامپرس شده هستند
      MotorPhotoBase64: convertToBase64(motorPhoto),
      InstallationPhotoBase64: convertToBase64(methodPhoto),
      ServicePhotoBase64: convertToBase64(servicePhoto),
    };

    console.log("📤 ارسال به سرور (کامپرس شده):", {
      ...payload,
      MotorPhotoBase64: `[Compressed Base64 - ${payload.MotorPhotoBase64?.length || 0} chars]`,
      InstallationPhotoBase64: `[Compressed Base64 - ${payload.InstallationPhotoBase64?.length || 0} chars]`,
      ServicePhotoBase64: `[Compressed Base64 - ${payload.ServicePhotoBase64?.length || 0} chars]`,
    });

    setLoading(true);
    try {
    const response = await dispatch(uploadInstallationPhotos(payload)).unwrap();

      console.log("response", response);
       const {message , success} = response;

      showToastOnce(
       message || "✅ تصاویر کامپرس شده با موفقیت آپلود شدند",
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
    <div className={`bg-white border-2 rounded-xl p-4 transition-all duration-300 hover:shadow-md ${
      image 
        ? `border-${color}-400 shadow-sm` 
        : `border-dashed border-${color}-300 hover:border-${color}-400`
    }`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <h3 className={`font-semibold text-sm text-${color}-800`}>{title}</h3>
        </div>
        {image && (
          <MdCheckCircle className={`text-${color}-600 text-lg`} />
        )}
      </div>
      
      {image ? (
        <div className="relative group">
          <img
            src={image}
            alt={title}
            className="w-full h-36 object-cover rounded-lg shadow-sm"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-200 rounded-lg flex items-center justify-center">
            <button
              onClick={() => handleRemove(field)}
              className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              title="حذف تصویر"
            >
              <MdDelete size={16} />
            </button>
          </div>
        </div>
      ) : (
        <div className={`border-2 border-dashed border-${color}-300 rounded-lg p-6 text-center`}>
          <FiImage className={`mx-auto text-2xl text-${color}-400 mb-2`} />
          <p className={`text-${color}-600 mb-3 text-sm`}>تصویر {title}</p>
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
              className={`cursor-pointer bg-white border border-${color}-300 text-${color}-700 px-4 py-2 rounded-md text-sm flex items-center justify-center gap-2 hover:bg-${color}-50 hover:border-${color}-400 transition-colors`}
            >
              <FiUpload size={16} />
              انتخاب
            </label>
            <button
              onClick={() => startCamera(field)}
              className={`bg-${color}-500 hover:bg-${color}-600 text-white px-4 py-2 rounded-md text-sm flex items-center justify-center gap-2 transition-colors`}
            >
              <MdCameraAlt size={16} />
              عکس
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const completedImages = (motorPhoto ? 1 : 0) + (methodPhoto ? 1 : 0) + (servicePhoto ? 1 : 0);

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
      title="📷 بارگذاری تصاویر نصب (با کامپرس)"
      width={Math.min(900, window.innerWidth - 20)}
      height="auto"
      showCloseButton
    >
      <div className="p-6 space-y-5 text-sm font-vazir text-gray-700 max-h-[80vh] overflow-y-auto">
        <h3>{installationId}</h3>
        {/* Progress Section */}
        <div className="bg-gray-50 rounded-lg p-3 border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-600">پیشرفت</span>
            <span className="text-xs font-semibold text-gray-800">{completedImages}/3</span>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div 
              className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${completedImages * 33.33}%` }}
            ></div>
          </div>
        </div>

        {/* Camera Section - نمایش در بالا */}
        {capturing && (
          <div className="bg-gray-900 rounded-xl p-4 border-2 border-gray-700">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-white text-sm">📸 دوربین - {currentField === "motor" ? "موتور" : currentField === "method" ? "روش نصب" : "سرویس"}</h3>
              <button
                onClick={stopCamera}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-xs transition-colors"
              >
                ❌ بستن
              </button>
            </div>
            
            <div className="relative bg-black rounded-lg overflow-hidden">
              <video 
                ref={videoRef} 
                className="w-full max-w-sm mx-auto block rounded-lg" 
                style={{ maxHeight: '300px' }}
              />
            </div>
            
            <canvas
              ref={canvasRef}
              width="300"
              height="225"
              className="hidden"
            />
            
            <div className="flex justify-center mt-3">
              <button
                onClick={capturePhoto}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow-md flex items-center gap-2 transition-colors"
              >
                📸 گرفتن عکس
              </button>
            </div>
          </div>
        )}

        {/* Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {renderImageCard(motorPhoto, "motor", "موتور", "blue", "🔧")}
          {renderImageCard(methodPhoto, "method", "روش نصب", "green", "🔨")}
          {renderImageCard(servicePhoto, "service", "سرویس", "orange", "🛠️")}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            onClick={handleSubmit}
            disabled={loading || completedImages < 3}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg shadow-lg font-bold text-sm transition-all duration-300 flex justify-center items-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                در حال ارسال...
              </>
            ) : (
              <>
                <FaPaperPlane className="text-sm" />
                ارسال تصاویر کامپرس شده ({completedImages}/3)
              </>
            )}
          </button>
          
          {/* Help Text */}
          <p className="text-center text-gray-500 text-xs mt-2">
            {completedImages < 3 ? `${3 - completedImages} تصویر باقی مانده` : "آماده ارسال - همه تصاویر کامپرس شده‌اند"}
          </p>
        </div>
      </div>
    </Popup>
  );
};

export default UploadImagesModal;