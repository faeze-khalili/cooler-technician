
import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { NavLink } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import Container from "../container/Container";
import logo from "../../assets/img/logo.png"

// import { Container } from "postcss";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  return (
    <header className=" text-white shadow-lg">
      <Container>

        <div className="container mx-auto flex justify-between items-center p-1 flex-row-reverse">
          {/* لوگو */}
          <div className="text-2xl font-bold">
            <NavLink to="/" className="hover:opacity-80 transition-opacity">
            <img
                src={logo}
                alt="Logo"
                className="h-10 w-auto sm:h-14 md:h-16 lg:h-20 object-contain"
              />          
              
            </NavLink>
          </div>

          {/* دکمه ورود/ثبت نام */}
          <nav>
        {user ? (
          <div className="flex items-center gap-4">
            <span>سلام، {user.name}</span>
            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-700"
            >
              خروج
            </button>
          </div>
        ) : (
          <NavLink
            to="/dashboard"
            className="flex items-center gap-2 px-4 py-2 border border-secondary rounded-lg text-blue-900 hover:border-blue-900 hover:shadow-blue-900 transition duration-300 ease-in-out text-sm md:text-base md:px-6 md:py-3"
          >
            <FaUser className="text-base md:text-lg font-custom flex items-center hover:text-secondary" />
            <span>ورود / ثبت نام سرویس کاران</span>
          </NavLink>
        )}
      </nav>
          
        </div>
      </Container>
    </header>
  );
};

export default Navbar;

