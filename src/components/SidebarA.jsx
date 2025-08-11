import React, { useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  FaHome,
  FaCalendarCheck,
  FaTasks,
  FaCog,
  FaTools,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";

const SidebarA = ({ isOpen, toggleSidebar, searchTerm }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { label: "dashboard", icon: <FaHome />, path: "/" },
    { label: "attendance", icon: <FaCalendarCheck />, path: "/attendance" },
    { label: "task", icon: <FaTasks />, path: "/task" },
    { label: "admin tools", icon: <FaTools />, path: "/admintools" },
    { label: "settings", icon: <FaCog />, path: "/settings" },
  ];

  useEffect(() => {
    if (searchTerm) {
      const matchedItem = items.find((item) =>
        item.label.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (matchedItem) {
        navigate(matchedItem.path);
      }
    }
  }, [searchTerm, items, navigate]);

  const activeClass =
    "bg-gradient-to-r from-blue-700 to-purple-700 text-white scale-105 font-semibold";
  const baseClass =
    "flex items-center gap-3 p-2 rounded ease-in-out hover:bg-gradient-to-r hover:from-blue-700 hover:to-purple-700 hover:text-white hover:scale-105";

  const handleProfileClick = () => {
    if (location.pathname === "/profile") {
      navigate("/");
    } else {
      navigate("/profile");
    }
    if (isOpen) toggleSidebar();
  };

  const handleLogout = () => {
    
    navigate("/login"); 
    if (isOpen) toggleSidebar();
  };

  return (
    <div
      className={`bg-[#0A1437] text-white flex flex-col justify-between p-4 w-64 min-h-screen z-40
        fixed top-0 left-0 transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static md:block`}
    >
      <div>
        
        <div className="flex justify-end md:hidden">
          <FaTimes
            className="text-white text-2xl cursor-pointer mb-4"
            onClick={toggleSidebar}
          />
        </div>

        
        <div className="mb-10 cursor-pointer" onClick={handleProfileClick}>
          <div className="bg-purple-400 w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold">
            AD
          </div>
          <h2 className="mt-2 font-semibold">Manager</h2>
          <p className="text-sm">CEO Of Company</p>
        </div>

        
        <nav className="flex flex-col gap-4 text-lg">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => isOpen && toggleSidebar()}
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : ""}`
              }
            >
              {item.icon}{" "}
              {item.label.charAt(0).toUpperCase() + item.label.slice(1)}
            </NavLink>
          ))}
        </nav>
      </div>

      
       <button
            onClick={handleLogout}
            className="mt-4 flex items-center gap-3 p-1 rounded hover:bg-gradient-to-r hover:from-red-600 hover:to-red-800 text-white w-full text-lg cursor-pointer"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
    </div>
  );
};

export default SidebarA;
