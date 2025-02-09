import React from "react";

const Sidebar = ({ items }) => {
  return (
    <div className="hidden md:block w-1/4 bg-white/20 backdrop-blur-lg p-4 rounded-lg shadow-lg">
      <h3 className="font-semibold text-lg text-white">فهرست مطالب</h3>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="p-2 bg-white/10 rounded-md hover:bg-white/20 transition text-blue-900 cursor-pointer"
          >
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
