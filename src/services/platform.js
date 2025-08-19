// src/services/platform.js
import { Capacitor } from "@capacitor/core";
import { Camera, CameraResultType } from "@capacitor/camera";
import { Geolocation } from "@capacitor/geolocation";
import { Storage } from "@capacitor/storage";
import { PushNotifications } from "@capacitor/push-notifications";

const isNative = Capacitor.isNativePlatform();

export const platform = {
  // 📷 Camera
  async takePhoto() {
    if (isNative) {
      const photo = await Camera.getPhoto({
        quality: 90,
        resultType: CameraResultType.Base64,
      });
      return `data:image/jpeg;base64,${photo.base64String}`;
    } else {
      return new Promise((resolve, reject) => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        input.onchange = (e) => {
          const file = e.target.files[0];
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        };
        input.click();
      });
    }
  },

  // 📍 GPS Location
  async getLocation() {
    if (isNative) {
      const pos = await Geolocation.getCurrentPosition();
      return pos.coords;
    } else {
      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve(pos.coords),
          reject
        );
      });
    }
  },

  // 🔔 Notification
  async notify(message) {
    if (isNative) {
      await PushNotifications.register();
      // ⚠️ برای موبایل باید server-side push setup کنی
      console.log("Native push notification registered (نیاز به backend داره)");
    } else {
      if (Notification.permission === "granted") {
        new Notification("📢 اعلان", { body: message });
      } else if (Notification.permission !== "denied") {
        await Notification.requestPermission();
        new Notification("📢 اعلان", { body: message });
      }
    }
  },

  // 💾 Storage
  storage: {
    async set(key, value) {
      if (isNative) {
        await Storage.set({ key, value: JSON.stringify(value) });
      } else {
        localStorage.setItem(key, JSON.stringify(value));
      }
    },
    async get(key) {
      if (isNative) {
        const res = await Storage.get({ key });
        return res.value ? JSON.parse(res.value) : null;
      } else {
        const val = localStorage.getItem(key);
        return val ? JSON.parse(val) : null;
      }
    },
    async remove(key) {
      if (isNative) {
        await Storage.remove({ key });
      } else {
        localStorage.removeItem(key);
      }
    },
  },
};
