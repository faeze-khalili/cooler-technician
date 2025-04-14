import { useEffect, useRef } from "react";

const usePolling = (callback, delay, { immediate = true, enabled = true } = {}) => {
  const savedCallback = useRef();

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled || typeof callback !== "function") return;

    const runCallbackSafely = async () => {
      try {
        await savedCallback.current();
      } catch (err) {
        console.error("❌ خطا در اجرای polling:", err.message || err);
      }
    };

    if (immediate) runCallbackSafely(); // اجرای اولیه

    const interval = setInterval(runCallbackSafely, delay);

    return () => clearInterval(interval);
  }, [delay, enabled, immediate]);
};

export default usePolling;
