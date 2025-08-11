import React from "react";
import { FaEnvelope, FaUserCircle, FaSearch, FaBars } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

const Header = ({ toggleSidebar, setSearchTerm }) => {
  const navigate = useNavigate();
  const location = useLocation(); // Access current route

  const handleMessageClick = () => {
    if (location.pathname === "/messaging") {
      navigate("/"); // Go back to dashboard
    } else {
      navigate("/messaging");
    }
  };

  const handleProfileClick = () => {
    if (location.pathname === "/profile") {
      navigate("/"); // Go back to dashboard
    } else {
      navigate("/profile");
    }
  };

  return (
    <header className="flex justify-between items-center p-4 border-b bg-white">
      {/* Hamburger Menu */}
      <div className="md:hidden">
        <FaBars
          className="text-2xl text-gray-800 cursor-pointer"
          onClick={toggleSidebar}
        />
      </div>

      {/* Search Bar */}
      <div className="flex items-center border rounded-md px-3 py-2 bg-white shadow-sm flex-grow max-w-md mx-4">
        <FaSearch className="text-gray-800 text-lg mr-2" />
        <input
          type="text"
          placeholder="Search..."
          className="outline-none w-full bg-transparent"
          onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
        />
      </div>

      {/* Icons */}
      <div className="flex gap-4 items-center">
        <FaEnvelope
          className="text-3xl text-gray-500 hover:text-blue-600 transition cursor-pointer" 
          onClick={handleMessageClick}
        />
        <FaUserCircle
         className="text-3xl text-gray-500 hover:text-blue-600 transition cursor-pointer" 
          onClick={handleProfileClick}
        />
      </div>
    </header>
  );
};

export default Header;
