import React, { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { uploadInstallationPhotos } from "../../redux/slices/technicianRequestSlice";
import { showToastOnce, TOAST_IDS } from "../../services/toastService";
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { Capacitor } from "@capacitor/core";
import { FaTools, FaWrench, FaCogs } from "react-icons/fa";


const UploadImagesModal = ({ installationId, onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const [motorPhoto, setMotorPhoto] = useState(null);
  const [methodPhoto, setMethodPhoto] = useState(null);
  const [servicePhoto, setServicePhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isNativeApp, setIsNativeApp] = useState(false);
  
  // state های جدید برای دوربین
  const [showCamera, setShowCamera] = useState(false);
  const [currentCameraField, setCurrentCameraField] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const MAX_SIZE = 512 * 1024;
  const VALID_TYPES = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

  // تابع تبدیل Base64 - حذف prefix data URL
  const convertToBase64 = (dataUrl) => {
    if (!dataUrl) return null;
    const base64Index = dataUrl.indexOf(",");
    return base64Index !== -1 ? dataUrl.substring(base64Index + 1) : dataUrl;
  };

  // تابع فشرده‌سازی تصویر (بهبود یافته)
  const compressImage = (file, maxWidth = 800, quality = 0.7) => {
    return new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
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
        ctx.imageSmoothingQuality = "high";

        ctx.drawImage(img, 0, 0, newWidth, newHeight);

        // تولید base64 با کیفیت مشخص
        const compressedDataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(compressedDataUrl);
      };

      img.src = URL.createObjectURL(file);
    });
  };

  // تابع کامپرس برای dataURL (برای عکس‌های دوربین)
  const compressDataUrl = (dataUrl, maxWidth = 800, quality = 0.7) => {
    return new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();

      img.onload = () => {
        const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
        const newWidth = img.width * ratio;
        const newHeight = img.height * ratio;

        canvas.width = newWidth;
        canvas.height = newHeight;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        ctx.drawImage(img, 0, 0, newWidth, newHeight);

        const compressedDataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(compressedDataUrl);
      };

      img.src = dataUrl;
    });
  };

  const handleFiles = async (files, field) => {
    const file = files[0];
    if (!file) return;

    // بررسی دقیق‌تر فرمت
    const fileExtension = file.name.split(".").pop()?.toLowerCase();
    const allowedExtensions = ["jpg", "jpeg", "png", "webp"];

    if (
      !VALID_TYPES.includes(file.type) ||
      !allowedExtensions.includes(fileExtension)
    ) {
      showToastOnce(
        "❌ فرمت مجاز: JPG, JPEG, PNG, WEBP",
        "error",
        TOAST_IDS.ERROR
      );
      return;
    }

    if (file.size > MAX_SIZE * 10) {
      // حد بالاتر برای فایل اصلی چون کامپرس می‌شه
      showToastOnce("⚠️ حجم فایل خیلی زیاد است", "warning", TOAST_IDS.ERROR);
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
      showToastOnce("❌ خطا در پردازش تصویر", "error", TOAST_IDS.ERROR);
    }
  };

  // بررسی اینکه آیا در اپلیکیشن native هستیم یا وب
  React.useEffect(() => {
    setIsNativeApp(Capacitor.isNativePlatform());
  }, []);

  // تابع عکس‌گیری با Capacitor Camera
  const takePhotoWithCapacitor = async (field) => {
    try {
      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
        direction: "rear",
      });

      const imageDataUrl = image.dataUrl;

      if (imageDataUrl) {
        // کامپرس تصویر
        const compressedImg = await compressDataUrl(imageDataUrl, 800, 0.7);

        // بررسی حجم
        const base64String = convertToBase64(compressedImg);
        const sizeInBytes = (base64String.length * 3) / 4;

        if (sizeInBytes > MAX_SIZE) {
          // کامپرس بیشتر اگر نیاز باشه
          const reCompressed = await compressDataUrl(imageDataUrl, 600, 0.5);
          const reCompressedBase64 = convertToBase64(reCompressed);
          const reCompressedSize = (reCompressedBase64.length * 3) / 4;

          if (reCompressedSize > MAX_SIZE) {
            showToastOnce(
              "⚠️ حجم تصویر بیشتر از حد مجاز است",
              "warning",
              TOAST_IDS.ERROR
            );
            return;
          }

          // استفاده از تصویر فشرده شده بیشتر
          setImageByField(field, reCompressed);
        } else {
          setImageByField(field, compressedImg);
        }

        showToastOnce(
          `✅ عکس گرفته شد و کامپرس شد (${Math.round(sizeInBytes / 1024)}KB)`,
          "success",
          TOAST_IDS.SUCCESS
        );
      }
    } catch (error) {
      console.error("Error taking photo:", error);
      showToastOnce("❌ خطا در عکس‌گیری", "error", TOAST_IDS.ERROR);
    }
  };

  // تابع کمکی برای set کردن عکس بر اساس field
  const setImageByField = (field, image) => {
    if (field === "motor") {
      setMotorPhoto(image);
    } else if (field === "method") {
      setMethodPhoto(image);
    } else if (field === "service") {
      setServicePhoto(image);
    }
  };

  // تابع عکس‌گیری وب بهبود یافته
  const takePhotoWithWebCamera = async (field) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment", // دوربین عقب
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      });

      // نمایش modal دوربین
      setCurrentCameraField(field);
      setShowCamera(true);

      // تنظیم stream برای video element
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

    } catch (error) {
      console.error("Error accessing camera:", error);
      showToastOnce("❌ خطا در دسترسی به دوربین", "error", TOAST_IDS.ERROR);
    }
  };

  // تابع گرفتن عکس از دوربین
  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // تنظیم اندازه canvas
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // رسم تصویر ویدئو روی canvas
    ctx.drawImage(video, 0, 0);

    // تبدیل به data URL
    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);

    // پردازش و کامپرس تصویر
    compressDataUrl(dataUrl, 800, 0.7).then((compressedImg) => {
      const base64String = convertToBase64(compressedImg);
      const sizeInBytes = (base64String.length * 3) / 4;

      if (sizeInBytes > MAX_SIZE) {
        // کامRپرس بیشتر اگر نیاز باشه
        compressDataUrl(dataUrl, 600, 0.5).then((reCompressed) => {
          const reCompressedBase64 = convertToBase64(reCompressed);
          const reCompressedSize = (reCompressedBase64.length * 3) / 4;

          if (reCompressedSize > MAX_SIZE) {
            showToastOnce(
              "⚠️ حجم تصویر بیشتر از حد مجاز است",
              "warning",
              TOAST_IDS.ERROR
            );
            return;
          }
          
          setImageByField(currentCameraField, reCompressed);
          showToastOnce(
            `✅ عکس گرفته شد (${Math.round(reCompressedSize / 1024)}KB)`,
            "success",
            TOAST_IDS.SUCCESS
          );
          closeCameraModal();
        });
      } else {
        setImageByField(currentCameraField, compressedImg);
        showToastOnce(
          `✅ عکس گرفته شد (${Math.round(sizeInBytes / 1024)}KB)`,
          "success",
          TOAST_IDS.SUCCESS
        );
        closeCameraModal();
      }
    });
  };

  // تابع بستن modal دوربین
  const closeCameraModal = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setShowCamera(false);
    setCurrentCameraField(null);
  };

  // تابع اصلی عکس‌گیری
const startCamera = async (field) => {
  await takePhotoWithCapacitor(field);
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

    setLoading(true);
    try {
      const response = await dispatch(
        uploadInstallationPhotos(payload)
      ).unwrap();

      const { message, success } = response;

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

  const imageCards = [
  {
    field: "motor",
    title: "تصویر موتور",
    image: motorPhoto,
    icon: <FaCogs className="w-6 h-6" />,   // جایگزین ایموجی
    color: "blue",
    description: "عکس واضح از موتور نصب شده",
  },
  {
    field: "method",
    title: "روش نصب",
    image: methodPhoto,
    icon: <FaWrench className="w-6 h-6" />,
    color: "emerald",
    description: "نحوه نصب و اتصالات",
  },
  {
    field: "service",
    title: "سرویس کامل",
    image: servicePhoto,
    icon: <FaTools className="w-6 h-6" />,
    color: "orange",
    description: "تصویر کلی از سرویس انجام شده",
  },
];


  const completedImages =
    (motorPhoto ? 1 : 0) + (methodPhoto ? 1 : 0) + (servicePhoto ? 1 : 0);
  const progressPercentage = (completedImages / 3) * 100;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0"
        onClick={onClose}
        style={{
    paddingBottom: `calc(var(--bottom-nav-height, 64px) + env(safe-area-inset-bottom))`
  }}
      >
        <div
          className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col animate-slide-up"
          onClick={(e) => e.stopPropagation()}
           style={{
      maxHeight: `calc(100vh - (var(--bottom-nav-height, 64px) + env(safe-area-inset-bottom)))`
    }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 relative rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">
                  آپلود تصاویر نصب
                </h2>
                <p className="text-blue-100 text-sm">ID: {installationId}</p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-3 max-h-[calc(90vh-140px)] overflow-y-auto">
            {/* Images Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {imageCards.map((card, index) => (
                <div
                  key={card.field}
                  className={`group relative bg-gradient-to-br from-white to-slate-50 rounded-3xl border-2 p-6 transition-all duration-300 hover:shadow-xl ${
                    card.image
                      ? `border-${card.color}-300 shadow-lg`
                      : `border-dashed border-slate-300 hover:border-${card.color}-400`
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 bg-gradient-to-br from-${card.color}-500 to-${card.color}-600 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg`}
                      >
                        {card.icon}
                      </div>
                      <div>
                        <h3 className={`font-bold text-slate-800 text-lg`}>
                          {card.title}
                        </h3>
                        <p className="text-slate-500 text-sm">
                          {card.description}
                        </p>
                      </div>
                    </div>
                    {card.image && (
                      <div
                        className={`w-8 h-8 bg-${card.color}-100 rounded-full flex items-center justify-center`}
                      >
                        <svg
                          className={`w-5 h-5 text-${card.color}-600`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          ></path>
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Image Preview or Upload Area */}
                  {card.image ? (
                    <div className="relative group">
                      <div className="relative overflow-hidden rounded-2xl">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                          <button
                            onClick={() => handleRemove(card.field)}
                            className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              ></path>
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`border-2 border-dashed border-${card.color}-300 rounded-2xl p-8 text-center bg-gradient-to-br from-${card.color}-50 to-transparent`}
                    >
                      <div
                        className={`w-16 h-16 bg-${card.color}-100 rounded-2xl flex items-center justify-center mx-auto mb-4`}
                      >
                        <svg
                          className={`w-8 h-8 text-${card.color}-500`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          ></path>
                        </svg>
                      </div>

                      <div className="space-y-3 flex gap-2 justify-center">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleFiles(e.target.files, card.field)
                          }
                          className="hidden"
                          id={`${card.field}-upload`}
                        />
                        <label
                          htmlFor={`${card.field}-upload`}
                          className={`cursor-pointer inline-flex items-center gap-2 bg-white hover:bg-${card.color}-50 text-${card.color}-700 px-4 py-2 rounded-xl border-2 border-${card.color}-200 hover:border-${card.color}-300 transition-all duration-200 hover:scale-105 active:scale-95`}
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                            ></path>
                          </svg>
                          انتخاب فایل
                        </label>
                        <button
                          onClick={() => startCamera(card.field)}
                          className={`inline-flex items-center gap-2 bg-gradient-to-r from-${card.color}-500 to-${card.color}-600 hover:from-${card.color}-600 hover:to-${card.color}-700 text-white px-4 py-2 rounded-xl shadow-md transition-all duration-200 hover:scale-105 active:scale-95`}
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                            ></path>
                          </svg>
                          دوربین
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-600">
                {completedImages < 3 ? (
                  <span className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                    {3 - completedImages} تصویر باقی مانده
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-emerald-600">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    همه تصاویر آماده‌اند
                  </span>
                )}
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading || completedImages < 3}
                className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed text-white px-8 py-3 rounded-2xl shadow-lg font-semibold transition-all duration-300 hover:scale-105 active:scale-95 disabled:hover:scale-100 flex items-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    در حال ارسال...
                  </>
                ) : (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      ></path>
                    </svg>
                    ارسال تصاویر ({completedImages}/3)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Camera Modal */}
      {showCamera && (
        <div className="fixed inset-0 bg-black z-[60] flex flex-col">
          {/* Header دوربین */}
          <div className="bg-black/50 p-4 flex items-center justify-between">
            <button
              onClick={closeCameraModal}
              className="text-white bg-white/20 hover:bg-white/30 rounded-full p-2 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            <h3 className="text-white text-lg font-semibold">
              عکس‌گیری برای {
                currentCameraField === 'motor' ? 'موتور' :
                currentCameraField === 'method' ? 'روش نصب' : 'سرویس کامل'
              }
            </h3>
            <div className="w-10 h-10"></div> {/* spacer */}
          </div>

          {/* نمایش دوربین */}
          <div className="flex-1 relative overflow-hidden">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              playsInline
              muted
            />
            
            {/* خطوط راهنما */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="w-full h-full border-2 border-white/30 border-dashed m-8"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-4 h-4 border-2 border-white rounded-full"></div>
              </div>
            </div>

            {/* راهنمای متنی */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
                آماده‌سازی عکس - دکمه سفید را فشار دهید
              </div>
            </div>
          </div>

          {/* دکمه‌های کنترل */}
          <div className="bg-black/50 p-6 flex items-center justify-center">
            <div className="flex items-center gap-8">
              {/* دکمه انصراف */}
              <button
                onClick={closeCameraModal}
                className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded-full flex items-center justify-center text-white transition-all active:scale-95"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>

              {/* دکمه اصلی عکس‌گیری */}
              <button
                onClick={capturePhoto}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-all active:scale-95 shadow-xl"
              >
                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                  </svg>
                </div>
              </button>

              {/* دکمه تعویض دوربین (اختیاری) */}
              <button
                onClick={() => {
                  // می‌توانید عملکرد تعویض دوربین جلو/عقب را اینجا اضافه کنید
                }}
                className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded-full flex items-center justify-center text-white transition-all active:scale-95"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
              </button>
            </div>
          </div>

          {/* Canvas مخفی برای capture */}
          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}

    </>
  );
};

export default UploadImagesModal;