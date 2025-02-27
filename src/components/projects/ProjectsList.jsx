import React from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "کاهش مصرف برق", value: "30%", color: "text-green-500" },
  { label: "کاهش مصرف آب", value: "20%", color: "text-blue-500" },
  { label: "کاهش هزینه خانوار", value: "40%", color: "text-orange-500" },
];

const ProjectList = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-white shadow-lg rounded-lg p-6 text-center"
        >
          <span className={`text-4xl font-bold ${stat.color}`}>{stat.value}</span>
          <p className="text-gray-700 mt-2">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default ProjectList;
