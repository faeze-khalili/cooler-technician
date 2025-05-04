import React from 'react';
import { Link } from 'react-router-dom';

const ForbiddenPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white dark:bg-gray-900 rounded-xl shadow-xl p-8 md:p-12 text-center transition-all duration-300">
        <div className="flex justify-center mb-6">
          <svg
            className="w-24 h-24 text-red-500 dark:text-red-400 animate-pulse"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"
            />
          </svg>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
          403 - دسترسی غیرمجاز
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          متأسفانه شما اجازهٔ دسترسی به این صفحه را ندارید.
        </p>
        <Link
          to="/"
          className="inline-block bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-md transition duration-300"
        >
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </div>
  );
};

export default ForbiddenPage;

