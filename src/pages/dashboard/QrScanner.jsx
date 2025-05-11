import React, { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";

const QrScanner = ({ onScanSuccess, onScanError }) => {
  const scanner = useRef(null);

  useEffect(() => {
    let isMounted = true;

    const waitForContainerReady = () => {
      return new Promise((resolve) => {
        const interval = setInterval(() => {
          const container = document.getElementById("qr-reader");
          if (
            container &&
            container.offsetWidth > 0 &&
            container.offsetHeight > 0
          ) {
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

        scanner.current = new Html5Qrcode("qr-reader");
        const config = { fps: 10, qrbox: { width: 250, height: 250 } };

        await scanner.current.start(
          { facingMode: "environment" },
          config,
          (decodedText) => {
            onScanSuccess(decodedText);
            scanner.current.stop().then(() => scanner.current.clear());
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
        scanner.current.stop().then(() => {
          scanner.current.clear();
        });
      }
    };
  }, [onScanSuccess, onScanError]);

  return <div id="qr-reader" style={{ width: "100%", minHeight: 300 }} />;
};

export default QrScanner;
