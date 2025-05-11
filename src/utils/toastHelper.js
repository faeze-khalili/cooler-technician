// utils/toastHelper.js
import { toast } from "react-toastify";

// نگه‌داری toast‌های فعال
const activeToasts = {};

/**
 * نمایش toast با جلوگیری از تکرار
 * @param {string} message - متن پیغام
 * @param {"default"|"success"|"error"|"info"|"warn"} type - نوع toast
 * @param {string} id - شناسه یکتا برای جلوگیری از تکرار (اختیاری)
 * @param {object} options - تنظیمات دلخواه react-toastify
 */
const showToast = (message, type = "default", id = null, options = {}) => {
  const toastId = id || message;

  if (activeToasts[toastId]) return;

  activeToasts[toastId] = true;

  toast[type](message, {
    toastId,
    onClose: () => {
      delete activeToasts[toastId];
    },
    position: "top-center",
    autoClose: 3000,
    ...options,
  });
};

// توابع آماده
export const notifySuccess = (msg, id) => showToast(msg, "success", id);
export const notifyError = (msg, id) => showToast(msg, "error", id);
export const notifyWarn = (msg, id) => showToast(msg, "warn", id);
export const notifyInfo = (msg, id) => showToast(msg, "info", id);
export const notifyDefault = (msg, id) => showToast(msg, "default", id);
