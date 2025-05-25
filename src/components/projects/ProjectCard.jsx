import React from "react";

const ProjectCard = ({ icon: Icon, title, description, color }) => {
  return (
    <div
      className="relative bg-[#0d0f1a] rounded-xl shadow-lg p-6 w-full max-w-xs text-center overflow-hidden transition-all"
    >
      {/* ✅ افکت نور بالای کارت */}
      <div className={`absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-12 ${color} blur-lg opacity-50`} />

      {/* ✅ آیکون */}
      <div className={`w-16 h-16 flex items-center justify-center mx-auto rounded-lg bg-opacity-20 ${color}`}>
        <Icon className="text-3xl text-white" />
      </div>

      {/* ✅ عنوان و توضیحات */}
      <h3 className="text-lg font-bold text-white mt-4">{title}</h3>
      <p className="text-gray-400 text-sm mt-2">{description}</p>
    </div>
  );
};

export default ProjectCard;
