import React, { useState } from "react";
import { Accordion } from "devextreme-react/accordion";
import "devextreme/dist/css/dx.light.css";
import { FaChevronDown } from "react-icons/fa";

const Document = ({ documents }) => {
  const [expandedItems, setExpandedItems] = useState({});

  const handleToggle = (id) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id], // تغییر وضعیت باز/بسته شدن هر آیتم
    }));
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-6 bg-white border border-blue-200 shadow-lg rounded-xl">
      <Accordion
        dataSource={documents}
        animationDuration={300}
        collapsible={true}
        multiple={true} // امکان باز بودن چند بخش همزمان
        className="w-full"
        itemTitleRender={(data) => (
          <div
            className="flex justify-between items-center p-4 bg-blue-900 text-white border border-blue-800 rounded-xl shadow-md hover:bg-[#F96E2A] transition duration-300 cursor-pointer"
            onClick={() => handleToggle(data.id)}
          >
            <span className="font-medium tracking-wide">{data.title}</span>
            <div className="flex items-center space-x-4">
              {/* ✅ فلش در انتهای سطر */}
              <FaChevronDown
                className={`text-white transition-transform duration-300 ${
                  expandedItems[data.id] ? "rotate-180" : "rotate-0"
                }`}
              />
            </div>
          </div>
        )}
        itemRender={(data) => (
          <p className="p-4 text-gray-900 bg-white border-l-4 border-[#F96E2A] rounded-md shadow-sm leading-relaxed">
            {data.content ? data.content : "محتوای این بخش به زودی اضافه می‌شود..."}
          </p>
        )}
      />
      {/* 🔹 حذف پس‌زمینه نوک مدادی با CSS سفارشی */}
      <style>{`
        .dx-accordion .dx-item {
          background-color: #fff !important;
        }
        .dx-accordion .dx-item.dx-state-hover {
          background-color: #f8f9fa !important;
        }
      `}</style>
    </div>
  );
};

export default Document;
