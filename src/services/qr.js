// src/services/qr.js
import { Capacitor } from "@capacitor/core";
import { Camera, CameraResultType } from "@capacitor/camera";

// اگر موبایل باشه از Camera API استفاده میکنیم
// اگر وب باشه از react-qr-scanner (توی کامپوننت) استفاده میکنیم
export const qrService = {
  async scanWithCamera() {
    if (Capacitor.isNativePlatform()) {
      const photo = await Camera.getPhoto({
        quality: 80,
        resultType: CameraResultType.Base64,
      });
      return photo.base64String; // باید بفرستی سمت سرور برای decode QR
    } else {
      throw new Error("useWebScanner"); // یعنی بگو برو سراغ وب کامپوننت
    }
  },
};
