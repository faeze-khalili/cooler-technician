// src/services/toastService.js
import { toast } from "react-toastify";

const TOAST_IDS = {
  GENERAL: "toast-general",
  ERROR: "toast-error",
  INFO: "toast-info",
  SUCCESS: "toast-success",
};

const showToastOnce = (msg, type = "default", id = TOAST_IDS.GENERAL, options = {}) => {
  if (!toast.isActive(id)) {
    switch (type) {
      case "success":
        toast.success(msg, { toastId: id, ...options });
        break;
      case "error":
        toast.error(msg, { toastId: id, ...options });
        break;
      case "info":
        toast.info(msg, { toastId: id, ...options });
        break;
      case "warn":
        toast.warn(msg, { toastId: id, ...options });
        break;
      default:
        toast(msg, { toastId: id, ...options });
        break;
    }
  }
};

export { showToastOnce, TOAST_IDS };
