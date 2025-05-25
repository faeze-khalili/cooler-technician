import React from "react";
import { TbClipboardText } from "react-icons/tb";
import { useNavigate } from "react-router-dom";

const GlobalFloatingActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      icon: <TbClipboardText className="text-2xl w-10 h-10 text-blue-900" />,
      label: "ثبت سفارش",
      color: "bg-blue-900 hover:bg-secondary",
      onClick: () => navigate("/repair"),
    },
    // می‌تونی دکمه‌های دیگه هم به این لیست اضافه کنی
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-center gap-5">
      {actions.map((action, index) => (
        <div key={index} className="relative flex flex-col items-center group">
          {/* Tooltip */}
          <div className="absolute bottom-full mb-3 flex flex-col items-center z-10 opacity-0 group-hover:opacity-100 transition">
            <div className="max-w-max whitespace-nowrap px-3 py-1 rounded-md text-sm text-blue-900 bg-white/80 shadow-lg border border-white/50 backdrop-blur font-semibold">
              {action.label}
            </div>
            <div className="w-2 h-2 bg-white/80 rotate-45 mt-[-4px] border border-white/50" />
          </div>

          <button
            onClick={action.onClick}
            className="relative bg-[#fce420] text-white p-6 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl flex items-center justify-center"
          >
            <span className="absolute inline-flex h-full w-full rounded-full bg-rose-300 opacity-30 animate-ping"></span>
            {action.icon}
          </button>
        </div>
      ))}
    </div>
  );
};

export default GlobalFloatingActions;
