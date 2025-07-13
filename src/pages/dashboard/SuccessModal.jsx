import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { completeRequest, resetCompleteStatus } from '../../redux/slices/technicianRequestSlice';
import { 
  FaCheckCircle, 
  FaSpinner, 
  FaTimes,
  FaCamera,
  FaQrcode,
  FaFileInvoice,
  FaEdit,
  FaBolt,
  FaShieldAlt
} from 'react-icons/fa';

const SuccessModal = ({ requestId, onClose }) => {
  const dispatch = useDispatch();
  const { loading, error, success } = useSelector(state => state.technicianRequests.complete);

  const [formData, setFormData] = useState({
    confirmationCode: "",
    notes: "",
    meterNumber: "",
    billNumber: "",
    qrCode: ""
  });

  const [errors, setErrors] = useState({});
  const [showQrScanner, setShowQrScanner] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const videoRef = useRef(null);
  const [isScanning, setIsScanning] = useState(false);

  // Validation functions
  const validateCode = (code) => {
    if (!code) return "کد تایید الزامی است";
    if (!/^\d{5}$/.test(code)) return "کد باید دقیقاً ۵ رقم باشد";
    return "";
  };

  const validateMeterNumber = (number) => {
    if (!number) return "شماره کنتور الزامی است";
    if (!/^\d{8,12}$/.test(number)) return "شماره کنتور باید ۸-۱۲ رقم باشد";
    return "";
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsScanning(true);
    } catch (err) {
      console.error('Camera access denied:', err);
      alert('دسترسی به دوربین امکان‌پذیر نیست');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsScanning(false);
  };

  const simulateQRScan = () => {
    const mockQR = `QR${Date.now().toString().slice(-6)}`;
    setFormData(prev => ({ ...prev, qrCode: mockQR }));
    setShowQrScanner(false);
    stopCamera();
  };

  const handleSubmit = async () => {
    const newErrors = {};
    
    const codeErr = validateCode(formData.confirmationCode);
    const meterErr = validateMeterNumber(formData.meterNumber);
    
    if (codeErr) newErrors.confirmationCode = codeErr;
    if (meterErr) newErrors.meterNumber = meterErr;
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length > 0) return;

    const requestData = {
      ItemDetailId: requestId,
      Notes: formData.notes || "",
      TechnicianConfirmationCode: formData.confirmationCode,
      ElectricMeterNumber: formData.meterNumber,
      BillNumber: formData.billNumber || "",
      QRCode: formData.qrCode || ""
    };

    dispatch(completeRequest(requestData));
  };

  useEffect(() => {
    if (success) {
      setTimeout(() => {
        dispatch(resetCompleteStatus());
        onClose();
      }, 1500);
    }
  }, [success, dispatch, onClose]);

  useEffect(() => {
    return () => {
      if (showQrScanner) {
        stopCamera();
      }
    };
  }, [showQrScanner]);

  // QR Scanner Modal
  if (showQrScanner) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <FaQrcode className="text-sm" />
                اسکن QR کد
              </h3>
              <button
                onClick={() => {
                  setShowQrScanner(false);
                  stopCamera();
                }}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="relative bg-gray-900 rounded-2xl overflow-hidden aspect-square mb-6">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                autoPlay
                muted
                playsInline
              />
              
              {!isScanning && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
                  <button
                    onClick={startCamera}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition-colors"
                  >
                    <FaCamera />
                    شروع دوربین
                  </button>
                </div>
              )}

              {isScanning && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-48 h-48 border-4 border-purple-500 rounded-2xl bg-transparent shadow-lg">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-lg"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-lg"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-lg"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-lg"></div>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <p className="text-gray-600 text-center">
                QR کد را در مرکز قاب قرار دهید
              </p>
              
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setShowQrScanner(false);
                    stopCamera();
                  }}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-xl transition-colors font-medium"
                >
                  انصراف
                </button>
                <button
                  onClick={simulateQRScan}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-xl transition-colors font-medium"
                >
                  شبیه‌سازی اسکن
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[95vh] shadow-2xl overflow-hidden animate-in fade-in-0 zoom-in-95 duration-300 flex flex-col">
        
        {/* Header */}
        <div className="bg-blue-900 p-2 text-white relative overflow-hidden flex-shrink-0">
          <div className="absolute inset-0 bg-white bg-opacity-10 backdrop-blur-sm"></div>
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white bg-opacity-20 p-2 rounded-2xl">
                <FaCheckCircle className="text-sm" />
              </div>
              <div>
                <h2 className="text-sm font-bold">تکمیل نصب سفارش</h2>
                <p className="text-green-100 mt-1">شماره سفارش: {requestId}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors p-2 rounded-full hover:bg-white hover:bg-opacity-20"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left Column - Required Fields */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-blue-500 p-2 rounded-xl">
                    <FaBolt className="text-white text-sm" />
                  </div>
                  <div>
                    <label className="font-bold text-gray-800 text-sm">شماره کنتور برق *</label>       
                  </div>
                </div>
                <input
                  type="text"
                  value={formData.meterNumber}
                  onChange={(e) => handleInputChange('meterNumber', e.target.value)}
                  className={`w-full p-2 rounded-xl border-2 text-sm font-mono transition-all ${
                    errors.meterNumber 
                      ? "border-red-300 bg-red-50 focus:border-red-500" 
                      : "border-blue-200 bg-white focus:border-blue-500"
                  } focus:outline-none focus:shadow-lg`}
                  placeholder="مثال: 123456789"
                />
                {errors.meterNumber && (
                  <div className="mt-3 p-2 bg-red-100 border border-red-200 rounded-xl">
                    <p className="text-red-600 font-medium">{errors.meterNumber}</p>
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border border-orange-100">
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-orange-500 p-2 rounded-xl">
                    <FaShieldAlt className="text-white text-sm" />
                  </div>
                  <div>
                    <label className="font-bold text-gray-800 text-sm">کد تایید نصب *</label>
                    
                  </div>
                </div>
                <input
                  type="text"
                  value={formData.confirmationCode}
                  onChange={(e) => handleInputChange('confirmationCode', e.target.value)}
                  className={`w-full p-2 rounded-xl border-2 text-sm font-mono transition-all ${
                    errors.confirmationCode 
                      ? "border-red-300 bg-red-50 focus:border-red-500" 
                      : "border-orange-200 bg-white focus:border-orange-500"
                  } focus:outline-none focus:shadow-lg`}
                  placeholder="مثال: 12345"
                />
                {errors.confirmationCode && (
                  <div className="mt-3 p-2 bg-red-100 border border-red-200 rounded-xl">
                    <p className="text-red-600 font-medium">{errors.confirmationCode}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Optional Fields */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-green-500 p-2 rounded-xl">
                    <FaFileInvoice className="text-white text-sm" />
                  </div>
                  <div>
                    <label className="font-bold text-gray-800 text-sm">شماره قبض</label>
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium ml-2">اختیاری</span>
                  </div>
                </div>
                <input
                  type="text"
                  value={formData.billNumber}
                  onChange={(e) => handleInputChange('billNumber', e.target.value)}
                  className="w-full p-2 rounded-xl border-2 border-green-200 bg-white focus:border-green-500 focus:outline-none focus:shadow-lg transition-all text-sm"
                  placeholder="شماره قبض..."
                />
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-2xl border border-purple-100">
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-purple-500 p-2 rounded-xl">
                    <FaQrcode className="text-white text-sm" />
                  </div>
                  <div>
                    <label className="font-bold text-gray-800 text-sm">QR کد</label>
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium ml-2">اختیاری</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.qrCode}
                    onChange={(e) => handleInputChange('qrCode', e.target.value)}
                    className="flex-1 p-2 rounded-xl border-2 border-purple-200 bg-white focus:border-purple-500 focus:outline-none focus:shadow-lg transition-all text-sm"
                    placeholder="QR کد..."
                  />
                  <button
                    onClick={() => setShowQrScanner(true)}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white p-2 rounded-xl flex items-center gap-2 transition-all font-medium shadow-lg hover:shadow-xl"
                  >
                    <FaCamera className="text-sm" />
                    اسکن
                  </button>
                </div>
                {formData.qrCode && (
                  <div className="mt-4 p-4 bg-white rounded-xl border border-purple-200">
                    <p className="text-sm text-gray-600">
                      QR کد: <span className="font-mono text-purple-600 font-medium">{formData.qrCode}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <div className="mt-6 bg-gradient-to-br from-gray-50 to-slate-50 p-6 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gray-500 p-2 rounded-xl">
                <FaEdit className="text-white text-sm" />
              </div>
              <label className="font-bold text-gray-800 text-sm">یادداشت</label>
            </div>
            <textarea
              rows={4}
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              className="w-full p2 rounded-xl border-2 border-gray-200 bg-white focus:border-gray-500 focus:outline-none focus:shadow-lg transition-all resize-none text-sm"
              placeholder="یادداشت اضافی..."
            />
          </div>
        </div>

        {/* Footer - Fixed */}
        <div className="bg-gray-50 p-2 border-t border-gray-100 flex-shrink-0">
          {error && (
            <div className="mb-4 p-4 bg-red-100 border border-red-200 rounded-xl">
              <p className="text-red-600 font-medium">
                {typeof error === 'string' ? error : 'خطا در ثبت اطلاعات'}
              </p>
            </div>
          )}

          {success && (
            <div className="mb-4 p-4 bg-green-100 border border-green-200 rounded-xl">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-green-600 text-xl" />
                <p className="text-green-600 font-medium text-sm">نصب با موفقیت ثبت شد!</p>
              </div>
            </div>
          )}
          
          <div className="flex gap-4">
            <button
              onClick={handleSubmit}
              disabled={loading || success}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-900 text-white px-8 py-4 rounded-2xl disabled:opacity-50 transition-all font-bold text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin text-xl" />
                  در حال ثبت...
                </>
              ) : success ? (
                <>
                  <FaCheckCircle className="text-xl" />
                  ثبت شد!
                </>
              ) : (
                <>
                  <FaCheckCircle className="text-xl" />
                  ثبت نصب موفق
                </>
              )}
            </button>
            
            <button
              onClick={onClose}
              disabled={loading}
              className="px-8 py-4 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-2xl transition-all font-bold text-sm disabled:opacity-50"
            >
              انصراف
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;