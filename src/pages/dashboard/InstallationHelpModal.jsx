import React from "react";

const InstallationHelpModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-lg font-bold"
        >
          ✖
        </button>
        <h2 className="text-xl font-semibold text-blue-700 mb-4">راهنمای نصب برای نصاب</h2>
        <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
          <p>✔️ ابتدا روی دکمه شروع فرآیند نصب بزنید.</p>
          <p>✔️ ابتدا روی دکمه شروع فرآیند نصب بزنید.</p>
          <p>✔️ ابتدا روی دکمه شروع فرآیند نصب بزنید.</p>
          <p>✔️ ابتدا روی دکمه شروع فرآیند نصب بزنید.</p>
          <p>✔️ ابتدا روی دکمه شروع فرآیند نصب بزنید.</p>
          <p className="text-blue-600 font-semibold">در صورت هرگونه مشکل، با پشتیبانی تماس بگیرید.</p>
        </div>
      </div>
    </div>
  );
};

export default InstallationHelpModal;
