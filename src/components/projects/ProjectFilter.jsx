import React, { useState } from "react";

const filters = ["همه", "در حال اجرا", "تکمیل شده", "فعال"];

const ProjectFilter = ({ selectedFilter, setSelectedFilter }) => {
  return (
    <div className="flex space-x-4 justify-center mb-8">
      {filters.map((filter, index) => (
        <button
          key={index}
          onClick={() => setSelectedFilter(filter)}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            selectedFilter === filter
              ? "bg-blue-900 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-blue-800 hover:text-white"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default ProjectFilter;
