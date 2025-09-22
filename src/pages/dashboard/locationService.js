import { Capacitor } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";

export async function getCurrentLocation() {
  try {
    if (Capacitor.isNativePlatform()) {
      // 📱 اپ موبایل (اندروید / iOS)
      const perm = await Geolocation.requestPermissions();
      if (perm.location !== "granted") {
        throw new Error("اجازه دسترسی به GPS داده نشد");
      }

      const pos = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000,
      });

      return {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        source: "native",
      };
    } else {
      // 🌐 مرورگر (وب)
      return await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (pos) =>
            resolve({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              source: "browser",
            }),
          reject,
          { timeout: 10000 }
        );
      });
    }
  } catch (err) {
    console.error("❌ خطا در دریافت موقعیت:", err);
    throw err;
  }
}
