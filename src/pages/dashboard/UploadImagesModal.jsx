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
  
  const [showCamera, setShowCamera] = useState(false);
  const [currentCameraField, setCurrentCameraField] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const MAX_SIZE = 512 * 1024;
  const VALID_TYPES = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

  const convertToBase64 = (dataUrl) => {
    if (!dataUrl) return null;
    const base64Index = dataUrl.indexOf(",");
    return base64Index !== -1 ? dataUrl.substring(base64Index + 1) : dataUrl;
  };

  const compressImage = (file, maxWidth = 800, quality = 0.7) => {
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

      img.src = URL.createObjectURL(file);
    });
  };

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
      showToastOnce("⚠️ حجم فایل خیلی زیاد است", "warning", TOAST_IDS.ERROR);
      return;
    }

    try {
      const compressedImg = await compressImage(file, 800, 0.7);

      const base64String = convertToBase64(compressedImg);
      const sizeInBytes = (base64String.length * 3) / 4;

      if (sizeInBytes > MAX_SIZE) {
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

        if (field === "motor") {
          setMotorPhoto(reCompressed);
        } else if (field === "method") {
          setMethodPhoto(reCompressed);
        } else if (field === "service") {
          setServicePhoto(reCompressed);
        }
      } else {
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

  React.useEffect(() => {
    setIsNativeApp(Capacitor.isNativePlatform());
  }, []);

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
        const compressedImg = await compressDataUrl(imageDataUrl, 800, 0.7);

        const base64String = convertToBase64(compressedImg);
        const sizeInBytes = (base64String.length * 3) / 4;

        if (sizeInBytes > MAX_SIZE) {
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

  const setImageByField = (field, image) => {
    if (field === "motor") {
      setMotorPhoto(image);
    } else if (field === "method") {
      setMethodPhoto(image);
    } else if (field === "service") {
      setServicePhoto(image);
    }
  };

  const takePhotoWithWebCamera = async (field) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      });

      setCurrentCameraField(field);
      setShowCamera(true);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

    } catch (error) {
      console.error("Error accessing camera:", error);
      showToastOnce("❌ خطا در دسترسی به دوربین", "error", TOAST_IDS.ERROR);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.drawImage(video, 0, 0);

    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);

    compressDataUrl(dataUrl, 800, 0.7).then((compressedImg) => {
      const base64String = convertToBase64(compressedImg);
      const sizeInBytes = (base64String.length * 3) / 4;

      if (sizeInBytes > MAX_SIZE) {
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
      title: "موتور",
      image: motorPhoto,
      icon: <FaCogs className="w-5 h-5" />,
      color: "from-blue-500 to-blue-600",
    },
    {
      field: "method",
      title: "نصب",
      image: methodPhoto,
      icon: <FaWrench className="w-5 h-5" />,
      color: "from-emerald-500 to-emerald-600",
    },
    {
      field: "service",
      title: "سرویس",
      image: servicePhoto,
      icon: <FaTools className="w-5 h-5" />,
      color: "from-orange-500 to-orange-600",
    },
  ];

  const completedImages =
    (motorPhoto ? 1 : 0) + (methodPhoto ? 1 : 0) + (servicePhoto ? 1 : 0);

  return (
    <>
       <div
        className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center p-0 "
        onClick={onClose}
        style={{
          paddingBottom: `calc(var(--bottom-nav-height))`,
        }}
      >
        <div
          className="bg-white w-full max-w-2xl rounded-t-3xl shadow-2xl max-h-[90vh] flex flex-col animate-slide-up"
          onClick={(e) => e.stopPropagation()}
          style={{
            maxHeight: `calc(100vh - (var(--bottom-nav-height) + env(safe-area-inset-bottom)))`,
          }}
        >
          {/* Header مینیمال */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center rounded-full active:bg-gray-100"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            
            <div className="text-center">
              <h2 className="text-base font-semibold text-gray-900">آپلود تصاویر</h2>
              <p className="text-xs text-gray-500">#{installationId}</p>
            </div>

            <div className="w-9 h-9"></div>
          </div>

          {/* Body - کارت‌های عمودی */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {imageCards.map((card) => (
              <div
                key={card.field}
                className={`relative rounded-2xl overflow-hidden ${
                  card.image ? 'bg-gray-50' : 'bg-white border-2 border-dashed border-gray-200'
                }`}
              >
                {card.image ? (
                  // حالت تصویر انتخاب شده
                  <div className="relative">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-48 object-cover"
                    />
                    
                    {/* اورلی با دکمه حذف */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <div className={`flex items-center gap-2 bg-gradient-to-r ${card.color} text-white px-3 py-1.5 rounded-full text-sm font-medium`}>
                          {card.icon}
                          {card.title}
                        </div>
                        
                        <button
                          onClick={() => handleRemove(card.field)}
                          className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center active:scale-95 transition-transform"
                        >
                          <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* تیک سبز */}
                    <div className="absolute top-3 right-3 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                  </div>
                ) : (
                  // حالت خالی
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center text-white shrink-0`}>
                        {card.icon}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-800">{card.title}</h3>
                        <p className="text-xs text-gray-500">عکس {card.title} را اضافه کنید</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFiles(e.target.files, card.field)}
                        className="hidden"
                        id={`${card.field}-upload`}
                      />
                      
                      <label
                        htmlFor={`${card.field}-upload`}
                        className="flex-1 h-11 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center gap-2 text-sm font-medium text-gray-700 active:bg-gray-100 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                        گالری
                      </label>

                      <button
                        onClick={() => startCamera(card.field)}
                        className={`flex-1 h-11 bg-gradient-to-r ${card.color} rounded-xl flex items-center justify-center gap-2 text-sm font-medium text-white active:opacity-90 transition-opacity`}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                        </svg>
                        دوربین
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer - دکمه ارسال */}
          <div className="p-4 border-t border-gray-100">
            <button
              onClick={handleSubmit}
              disabled={loading || completedImages < 3}
              className="w-full h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 disabled:from-gray-300 disabled:to-gray-400 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] disabled:active:scale-100 transition-transform disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  در حال ارسال...
                </>
              ) : completedImages < 3 ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  انتخاب {3 - completedImages} عکس دیگر
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  ارسال تصاویر
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Camera Modal */}
      {showCamera && (
        <div className="fixed inset-0 bg-black z-[60] flex flex-col">
          <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/60 to-transparent p-4 flex items-center justify-between">
            <button
              onClick={closeCameraModal}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white active:bg-white/30"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            
            <h3 className="text-white text-sm font-medium">
              {currentCameraField === 'motor' ? 'موتور' :
               currentCameraField === 'method' ? 'نصب' : 'سرویس'}
            </h3>
            
            <div className="w-10"></div>
          </div>

          <div className="flex-1 relative">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              playsInline
              muted
            />
          </div>

          <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/80 to-transparent p-6">
            <div className="flex items-center justify-center gap-6">
              <button
                onClick={closeCameraModal}
                className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white active:bg-white/30"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>

              <button
                onClick={capturePhoto}
                className="w-16 h-16 bg-white rounded-full p-2 active:scale-95 transition-transform"
              >
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 rounded-full"></div>
              </button>

              <button
                className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white active:bg-white/30"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
              </button>
            </div>
          </div>

          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}
    </>
  );
};

export default UploadImagesModal;