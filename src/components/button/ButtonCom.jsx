import React from "react";
import PropTypes from "prop-types";

const Button = ({ type, onClick, className, children }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`flex gap-2 items-center justify-center font-custom font-semibold px-6 py-3 border-2 border-secondary rounded-lg text-secondary hover:border-blue-500 hover:border-2 hover:shadow-2xl duration-300 ease-in-out text-sm md:text-base md:px-6 md:py-3 transition ${className}`}
    >
     {children}
    </button>
  );
};

Button.propTypes = {
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  onClick: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

Button.defaultProps = {
  type: "button",
  className: "",
};

export default Button;
