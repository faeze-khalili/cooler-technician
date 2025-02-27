import React from "react";
import { AiOutlineRight } from "react-icons/ai"; // آیکن فلش

const Breadcrumbs = ({ items }) => {
  return (
    <nav className="text-white text-sm flex items-center">
      {items.map((item, index) => (
        <div key={item.id} className="flex items-center">
          <span className="hover:underline cursor-pointer flex items-center">
            {item.icon && <span className="mr-1 p-2 text-secondary">{item.icon}</span>}
            {item.text}
          </span>
          {index < items.length - 1 && (
            <AiOutlineRight className="mx-2 text-gray-400" />
          )}
        </div>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
