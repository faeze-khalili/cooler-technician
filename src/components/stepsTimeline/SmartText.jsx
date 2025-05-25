import React, { useState } from "react";

const SmartText = ({ text, threshold = 160, clampLines = 3, maxHeight = 130 }) => {
  const [expanded, setExpanded] = useState(false);
  const isLongText = text.length > threshold;

  return (
    <div className="text-right">
      <p
        className={`
          text-sm text-gray-600 transition-all duration-300 ease-in-out
          ${isLongText ? (expanded ? `overflow-y-auto pr-1 max-h-[${maxHeight}px] scroll-smooth scrollbar-thin scrollbar-thumb-blue-300 hover:scrollbar-thumb-blue-500` : `line-clamp-${clampLines}`) : ""}
        `}
        style={expanded && isLongText ? { maxHeight: `${maxHeight}px` } : {}}
      >
        {text}
      </p>

      {isLongText && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 text-blue-600 text-xs hover:underline transition-all"
        >
          {expanded ? "بستن" : "مطالعه بیشتر..."}
        </button>
      )}
    </div>
  );
};

export default SmartText;
