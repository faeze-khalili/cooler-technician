import React from "react";
import { MdNotifications, MdArrowBack } from "react-icons/md";
import { useNavigate, useLocation } from "react-router-dom";

export function Header({ title, showBack = false }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-white shadow">
      {/* دکمه برگشت */}
      <div className="w-10">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-gray-100 active:scale-95 transition"
          >
            <MdArrowBack className="w-6 h-6 text-gray-700" />
          </button>
        )}
      </div>

      {/* عنوان */}
      <h1 className="text-lg font-semibold text-gray-800">{title}</h1>

      {/* نوتیفیکیشن */}
      <div className="w-10 flex justify-end">
        <button
          onClick={() => navigate("/notifications")}
          className="p-2 rounded-full hover:bg-gray-100 active:scale-95 transition"
        >
          <MdNotifications className="w-6 h-6 text-gray-700" />
        </button>
      </div>
    </header>
  );
}
