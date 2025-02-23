import React, { useEffect, useState } from "react";

const CircularProgress = ({ value, max, title, unit }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setProgress(value), 500);
    return () => clearTimeout(timeout);
  }, [value]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        {/* پس‌زمینه دایره */}
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.2)" strokeWidth="8" fill="none" />
        </svg>

        {/* انیمیشن پر شدن */}
        <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="none"
            strokeDasharray="282"
            strokeDashoffset={282 - (progress / max) * 282}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1s ease-in-out" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E3A8A" />
              <stop offset="100%" stopColor="#007BFF" />
            </linearGradient>
          </defs>
        </svg>

        {/* مقدار داخل دایره */}
        <div className="absolute inset-0 flex items-center justify-center text-blue-900 font-bold text-lg">
          {progress}
          {unit}
        </div>
      </div>
      <p className="mt-3 text-center text-blue-900 text-sm font-semibold">{title}</p>
    </div>
  );
};

export default CircularProgress;
