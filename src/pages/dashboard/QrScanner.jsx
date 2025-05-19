import React, { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";

const QrScanner = ({ onScanSuccess, onScanError }) => {
  const scanner = useRef(null);

  useEffect(() => {
    let isMounted = true;
    const containerId = "qr-reader";

    const waitForContainerReady = () => {
      return new Promise((resolve) => {
        const interval = setInterval(() => {
          const container = document.getElementById(containerId);
          if (container && container.offsetWidth > 0 && container.offsetHeight > 0) {
            clearInterval(interval);
            resolve();
          }
        }, 100);
      });
    };

    const startScanner = async () => {
      try {
        await waitForContainerReady();

        if (!isMounted) return;

        scanner.current = new Html5Qrcode(containerId);
        const config = { fps: 10, qrbox: { width: 250, height: 250 } };

        await scanner.current.start(
          { facingMode: "environment" },
          config,
          async (decodedText) => {
            onScanSuccess(decodedText);
            try {
              await scanner.current.stop();
              await scanner.current.clear();
            } catch (cleanupError) {
              console.warn("❗ Error while stopping scanner after success:", cleanupError);
            }
          },
          (err) => {
            if (onScanError) onScanError(err);
          }
        );
      } catch (err) {
        console.error("❌ Error starting QR scanner:", err);
        if (onScanError) onScanError(err.message || "خطا در شروع اسکن");
      }
    };

    startScanner();

    return () => {
      isMounted = false;
      if (scanner.current) {
        scanner.current
          .stop()
          .then(() => scanner.current.clear())
          .catch((err) => {
            console.warn("⚠️ Error cleaning up scanner on unmount:", err);
          });
      }
    };
  }, [onScanSuccess, onScanError]);

  return <div id="qr-reader" style={{ width: "100%", minHeight: 300 }} />;
};

export default QrScanner;
